// 실시간 연결: 맵에 보이는 친구, 채팅, 소식, 같은 아이디의 기기 전환
const { WebSocketServer } = require('ws');
const MAXC = 150, MAXU = 4;
// 욕설 가리기, 연락처와 링크 막기
const BADW = /씨\s*발|시\s*발|ㅅ\s*ㅂ|병\s*신|ㅂ\s*ㅅ|개\s*새\s*끼|새\s*끼|좆|지\s*랄|ㅈ\s*ㄹ|닥\s*쳐|꺼\s*져|미친\s*(놈|년)|죽\s*어\s*라|f+u+c+k+|s+h+i+t+|b+i+t+c+h+/gi;
const LEAK = /https?:|www\.|\b[\w-]+\.(com|net|kr|co|gg|io|me|org)\b|[\w.]+@[\w-]+\.|01\d[\s.\-]*\d{3,4}[\s.\-]*\d{4}/i;
const NEWS = { boss: v => /^[a-z]{2,14}\d?$/.test(v), reg: v => Number.isInteger(v) && v >= 0 && v < 40, raid: v => Number.isInteger(v) && v > 0 && v < 1000, tower: v => Number.isInteger(v) && v > 0 && v < 10000, era: v => Number.isInteger(v) && v > 0 && v < 10000 };
const int = (v, a, b) => Number.isFinite(v) ? Math.max(a, Math.min(b, Math.round(v))) : a;

module.exports = function live(server, { origins, auth }) {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 2048, perMessageDeflate: false }), conns = new Set(), active = new Map(), chat = [], talk = new Map();
  const send = (c, o) => { if (c.readyState === 1 && c.bufferedAmount < 1e6) c.send(JSON.stringify(o)); };
  const mine = u => [...conns].filter(c => c.u === u), all = o => { const s = JSON.stringify(o); for (const c of conns) if (c.u && c.readyState === 1) c.send(s); };
  const pub = c => ({ id: c.id, ...c.p }), shown = () => [...active.values()].filter(c => c.p), count = () => new Set([...conns].filter(c => c.u).map(c => c.u)).size;
  const devs = u => { const l = mine(u); for (const c of l) send(c, { t: 'dev', n: l.length }); }, online = () => all({ t: 'on', n: count() });

  server.on('upgrade', (req, sock, head) => {
    if (req.url.split('?')[0] !== '/ws' || !origins.includes(req.headers.origin) || conns.size >= MAXC) { sock.end('HTTP/1.1 403 Forbidden\r\n\r\n'); return; }
    wss.handleUpgrade(req, sock, head, ws => wss.emit('connection', ws));
  });
  wss.on('connection', ws => {
    conns.add(ws); ws.alive = true; ws.win = 0; ws.cnt = 0;
    const late = setTimeout(() => { if (!ws.u) ws.close(); }, 10000);
    ws.on('pong', () => ws.alive = true); ws.on('error', () => {});
    ws.on('message', async raw => {
      const n = Date.now(); if (n - ws.win > 1000) { ws.win = n; ws.cnt = 0; } if (++ws.cnt > 45) return ws.close();
      let m; try { m = JSON.parse(raw); } catch (e) { return ws.close(); } if (!m || typeof m !== 'object') return;
      if (m.t === 'hi') {
        if (ws.u || ws.busy) return; ws.busy = true; let who = null; try { who = await auth(m.tok); } catch (e) {} ws.busy = false; if (ws.readyState !== 1) return;
        if (!who) { send(ws, { t: 'no' }); return ws.close(); } if (mine(who.u).length >= MAXU) { send(ws, { t: 'many' }); return ws.close(); }
        clearTimeout(late); ws.u = who.u; ws.id = who.id; ws.sid = String(m.dev || '').slice(0, 20); const cur = active.get(ws.u);
        const take = !cur || m.take === 1; send(ws, { t: 'hi', act: take ? 1 : 0, wait: take && cur ? 1 : 0, ps: shown().filter(c => c.u !== ws.u).map(pub), chat: chat.slice(-30), n: count() });
        if (take) grab(ws, cur); devs(ws.u); online(); return;
      }
      if (!ws.u) return;
      if (m.t === 'take') { const cur = active.get(ws.u); if (cur !== ws) { send(ws, { t: 'you', wait: cur ? 1 : 0 }); grab(ws, cur); } }
      else if (m.t === 'p') { if (active.get(ws.u) !== ws) return; ws.p = { x: int(m.x, 0, 9999), y: int(m.y, 0, 9999), vx: int(m.vx, -900, 900), vy: int(m.vy, -900, 900), d: int(m.d, 0, 2), f: m.f ? 1 : 0, pet: /^[a-z]{2,12}$/.test(m.pet) ? m.pet : '', a: /^(bow|axe|pick|rod|hoe)$/.test(m.a) ? m.a : '' }; ws.dirty = true; ws.g = Number.isFinite(m.g) ? m.g : 0; for (const c of mine(ws.u)) if (c !== ws) send(c, { t: 'me', ...ws.p, g: ws.g }); }
      else if (m.t === 'c') {
        if (typeof m.m !== 'string') return; const s = m.m.normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 80); if (!s) return;
        const k = talk.get(ws.u) || { a: [], last: '' }; k.a = k.a.filter(t => n - t < 10000); if (k.a.length >= 5) return send(ws, { t: 'err', m: '조금 천천히 말해 주세요.' });
        if (LEAK.test(s)) return send(ws, { t: 'err', m: '전화번호, 이메일, 링크는 보낼 수 없어요.' });
        k.a.push(n); talk.set(ws.u, k); const o = { t: 'c', id: ws.id, m: s.replace(BADW, w => '♥'.repeat(Math.min(4, w.length))), ts: n }; chat.push(o); if (chat.length > 50) chat.shift(); all(o);
      } else if (m.t === 'n') { if (!Object.hasOwn(NEWS, m.k) || !NEWS[m.k](m.v) || n - (ws.nw || 0) < 8000 || active.get(ws.u) !== ws) return; ws.nw = n; all({ t: 'n', id: ws.id, k: m.k, v: m.v }); }
    });
    ws.on('close', () => {
      clearTimeout(late); conns.delete(ws); if (!ws.u) return;
      if (active.get(ws.u) === ws) { active.delete(ws.u); all({ t: 'x', id: ws.id }); for (const c of mine(ws.u)) send(c, { t: 'free' }); } devs(ws.u); online();
    });
  });
  // 조작하는 기기를 바꿈: 이전 기기는 저장한 뒤 구경만 함
  function grab(ws, old) { active.set(ws.u, ws); if (old) { ws.p = old.p; old.p = null; send(old, { t: 'yield' }); } }
  setInterval(() => { const l = [...active.values()].filter(c => c.dirty && c.p); if (!l.length) return; for (const c of l) c.dirty = false; for (const c of conns) if (c.u) { const v = l.filter(q => q.u !== c.u); if (v.length) send(c, { t: 'p', l: v.map(pub) }); } }, 40).unref();
  setInterval(() => { for (const c of conns) { if (!c.alive) { c.terminate(); continue; } c.alive = false; try { c.ping(); } catch (e) {} } const n = Date.now(); for (const [u, k] of talk) if (!k.a.some(t => n - t < 10000)) talk.delete(u); }, 25000).unref();
  return {
    saved(u, sid, d) { for (const c of mine(u)) if (c.sid !== sid) send(c, { t: 'save', ...d }); },
    news(o) { all({ t: 'n', ...o }); },
    kick(u, sid) { for (const c of mine(u)) if (!sid || c.sid !== sid) { send(c, { t: 'no' }); c.close(); } }
  };
};
