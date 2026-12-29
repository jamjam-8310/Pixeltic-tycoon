// 픽셀틱 타이쿤 계정 · 저장 · 랭킹 서버 (Render + MongoDB Atlas)
const http = require('http'), crypto = require('crypto'), { promisify } = require('util');
const live = require('./live'), scrypt = promisify(crypto.scrypt), sha = s => crypto.createHash('sha256').update(s).digest('hex');
const ORIGINS = (process.env.ALLOW_ORIGIN || 'https://jamjam-8310.github.io').split(',').map(s => s.trim());
const DAY = 864e5, MAX = 200 * 1024, okId = s => typeof s === 'string' && /^[가-힣a-zA-Z0-9_]{2,12}$/.test(s);
const okPw = s => typeof s === 'string' && s.length >= 8 && s.length <= 64;
const num = v => Number.isFinite(v) && v >= 0 ? v : 0;
class Bad extends Error { constructor(code, msg, more) { super(msg); this.code = code; this.more = more; } }

// 짧은 시간에 너무 많이 시도하면 막음
const hits = new Map();
function limit(key, max, ms) { const n = Date.now(), h = hits.get(key); if (!h || h.end < n) hits.set(key, { c: 1, end: n + ms }); else if (++h.c > max) throw new Bad(429, '너무 많이 시도했어요. 잠시 뒤 다시 해 주세요.'); }
setInterval(() => { const n = Date.now(); for (const [k, h] of hits) if (h.end < n) hits.delete(k); }, 60000).unref();

function readBody(req) {
  return new Promise((ok, no) => {
    let size = 0; const a = [];
    req.on('data', d => { size += d.length; if (size > MAX) { no(new Bad(413, '저장이 너무 커요.')); req.destroy(); } else a.push(d); });
    req.on('error', no);
    req.on('end', () => { try { const o = JSON.parse(Buffer.concat(a).toString() || '{}'); if (!o || typeof o !== 'object' || Array.isArray(o)) throw 0; ok(o); } catch (e) { no(new Bad(400, '잘못된 요청이에요.')); } });
  });
}
const saveOf = b => { if (!b.save || typeof b.save !== 'object' || Array.isArray(b.save)) throw new Bad(400, '저장 내용이 없어요.'); return JSON.stringify(b.save); };
const hashPw = async (pw, salt = crypto.randomBytes(16).toString('hex')) => ({ salt, hash: (await scrypt(pw.normalize('NFC'), salt, 64)).toString('hex') });
const samePw = async (pw, u) => crypto.timingSafeEqual(Buffer.from((await hashPw(pw, u.salt)).hash, 'hex'), Buffer.from(u.hash, 'hex'));

function makeApp(users, sessions) {
  const token = async u => { const t = crypto.randomBytes(32).toString('hex'); await sessions.insertOne({ _id: sha(t), u, exp: new Date(Date.now() + 60 * DAY) }); return t; };
  const pack = u => ({ id: u.id, rev: u.rev, t: u.t, save: JSON.parse(u.save) });
  const who = async req => {
    const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.authorization || ''), s = m && await sessions.findOne({ _id: sha(m[1]) });
    if (!s || s.exp < new Date()) throw new Bad(401, '다시 로그인해 주세요.'); return s;
  };
  let rankCache = { t: 0 }, hub = null, top = null;
  // 현재 돈 1위가 바뀌면 모두에게 알림
  async function topCheck() { const [b] = await users.find({ rank: true }, { projection: { _id: 0, id: 1, m: 1, s: 1, t: 1 } }).sort({ m: -1 }).limit(1).toArray(); if (b && top && b.id !== top) hub.news({ k: 'top', id: b.id, v: 0 }); if (b) top = b.id; }
  const R = {
    'GET /ping': async () => ({ ok: true, live: 2 }),
    'POST /join': async (req, b, ip) => {
      if (!okId(b.id)) throw new Bad(400, '아이디는 한글, 영문, 숫자, 밑줄로 2~12자예요.');
      if (!okPw(b.pw)) throw new Bad(400, '비밀번호는 8~64자로 해 주세요.');
      limit('j' + ip, 10, 36e5); const _id = b.id.toLowerCase(), save = saveOf(b), p = await hashPw(b.pw);
      const u = { _id, id: b.id, ...p, save, rev: crypto.randomUUID(), t: Date.now(), m: num(b.m), s: num(b.s), rank: b.rank !== false };
      try { await users.insertOne(u); } catch (e) { if (e.code === 11000) throw new Bad(409, '이미 있는 아이디예요. 다른 아이디를 써 주세요.'); throw e; }
      return { id: u.id, rev: u.rev, t: u.t, token: await token(_id) };
    },
    'POST /login': async (req, b, ip) => {
      const no = new Bad(403, '아이디 또는 비밀번호가 달라요.'); if (!okId(b.id) || typeof b.pw !== 'string' || b.pw.length > 64) throw no;
      const _id = b.id.toLowerCase(); limit('l' + ip, 40, 6e5); limit('u' + _id, 20, 6e5);
      const u = await users.findOne({ _id }); if (!u) { await hashPw(b.pw); throw no; } if (!await samePw(b.pw, u)) throw no;
      hits.delete('u' + _id); return { ...pack(u), token: await token(_id) };
    },
    'GET /load': async req => { const s = await who(req), u = await users.findOne({ _id: s.u }); if (!u) throw new Bad(401, '다시 로그인해 주세요.'); return pack(u); },
    'POST /save': async (req, b) => {
      const s = await who(req); limit('s' + s.u, 60, 6e4); const save = saveOf(b), rev = crypto.randomUUID(), t = Date.now();
      const r = await users.updateOne({ _id: s.u, rev: String(b.rev) }, { $set: { save, rev, t, m: num(b.m), s: num(b.s), rank: b.rank !== false } });
      if (r.matchedCount) { hub.saved(s.u, String(b.dev || '').slice(0, 20), { rev, at: t, save: JSON.parse(save) }); topCheck().catch(() => {}); return { rev, t }; }
      const u = await users.findOne({ _id: s.u }); if (!u) throw new Bad(401, '다시 로그인해 주세요.'); throw new Bad(409, '다른 기기에서 저장했어요.', pack(u));
    },
    'POST /pw': async (req, b) => {
      const s = await who(req); limit('p' + s.u, 10, 6e5); if (!okPw(b.pw)) throw new Bad(400, '비밀번호는 8~64자로 해 주세요.');
      const u = await users.findOne({ _id: s.u }); if (!u || typeof b.old !== 'string' || b.old.length > 64 || !await samePw(b.old, u)) throw new Bad(403, '현재 비밀번호가 달라요.');
      await users.updateOne({ _id: s.u }, { $set: await hashPw(b.pw) }); await sessions.deleteMany({ u: s.u }); hub.kick(s.u, String(b.dev || '').slice(0, 20)); return { token: await token(s.u) };
    },
    'POST /logout': async req => { const s = await who(req); await sessions.deleteOne({ _id: s._id }); return { ok: true }; },
    'GET /rank': async () => {
      if (Date.now() - rankCache.t > 5000) {
        const top = f => users.find({ rank: true }, { projection: { _id: 0, id: 1, m: 1, s: 1, t: 1 } }).sort({ [f]: -1 }).limit(50).toArray();
        const [m, s] = await Promise.all([top('m'), top('s')]); rankCache = { t: Date.now(), m, s };
      }
      return { m: rankCache.m, s: rankCache.s };
    }
  };
  const server = http.createServer(async (req, res) => {
    const o = req.headers.origin, h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Origin', 'X-Content-Type-Options': 'nosniff' };
    if (ORIGINS.includes(o)) Object.assign(h, { 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Headers': 'content-type,authorization', 'Access-Control-Allow-Methods': 'GET,POST', 'Access-Control-Max-Age': '86400' });
    const send = (c, b) => { if (!res.headersSent) { res.writeHead(c, h); res.end(b ? JSON.stringify(b) : undefined); } };
    if (req.method === 'OPTIONS') return send(204);
    try {
      const path = req.url.split('?')[0], f = R[req.method + ' ' + (path === '/' ? '/ping' : path)]; if (!f) throw new Bad(404, '없는 주소예요.');
      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim();
      send(200, await f(req, req.method === 'POST' ? await readBody(req) : {}, ip));
    } catch (e) { if (e instanceof Bad) send(e.code, { error: e.message, ...(e.more || {}) }); else { console.error(e); send(500, { error: '서버에 문제가 생겼어요. 잠시 뒤 다시 해 주세요.' }); } }
  });
  hub = live(server, { origins: ORIGINS, auth: async t => { const s = typeof t === 'string' && /^[0-9a-f]{64}$/.test(t) && await sessions.findOne({ _id: sha(t) }); if (!s || s.exp < new Date()) return null; const u = await users.findOne({ _id: s.u }); return u && { u: u._id, id: u.id }; } });
  return server;
}
module.exports = { makeApp };

if (require.main === module) (async () => {
  if (!process.env.MONGODB_URI) { console.error('환경 변수 MONGODB_URI가 없어요. Render의 Environment에 넣어 주세요.'); process.exit(1); }
  const { MongoClient } = require('mongodb'), c = await new MongoClient(process.env.MONGODB_URI).connect(), db = c.db('pixeltic');
  const users = db.collection('users'), sessions = db.collection('sessions');
  await Promise.all([users.createIndex({ rank: 1, m: -1 }), users.createIndex({ rank: 1, s: -1 }), sessions.createIndex({ exp: 1 }, { expireAfterSeconds: 0 }), sessions.createIndex({ u: 1 })]);
  makeApp(users, sessions).listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('픽셀틱 서버 시작'));
})().catch(e => { console.error('시작하지 못했어요:', e.message); process.exit(1); });
