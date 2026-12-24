// ===== 아이디 · 비밀번호 로그인 =====
// 비밀번호는 어디에도 저장하지 않는다. 비밀번호로 만든 열쇠(PBKDF2)로 저장을 암호화(AES-GCM)하고, 열리면 맞는 비밀번호로 본다.
const ITER=400000, te=new TextEncoder(), b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))), ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const normId=s=>s.trim().normalize('NFC'), okId=s=>/^[가-힣a-zA-Z0-9_]{2,12}$/.test(s);
const idHash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode('pixeltic:'+s.toLowerCase())))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,40);
const mkKey=async(pw,salt,it)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},await crypto.subtle.importKey('raw',te.encode(pw.normalize('NFC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const b64big=u=>{let s='';u=new Uint8Array(u);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
async function seal(a,state){const iv=crypto.getRandomValues(new Uint8Array(12));return{n:a.id,salt:a.salt,it:a.it,iv:b64(iv),ct:b64big(await crypto.subtle.encrypt({name:'AES-GCM',iv},a.key,te.encode(JSON.stringify(state)))),rev:crypto.randomUUID(),t:Date.now()}}
const unseal=async(key,d)=>merge(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(d.iv)},key,ub(d.ct)))));
const wait=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('time')),ms))]);
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
class Msg extends Error{}
async function getDoc(h){let db;try{db=await wait(dbP,15000)}catch(e){}if(!db&&!window.claude)throw new Msg('이 주소에는 아직 계정 서버가 연결되지 않았어요. 로그인 없이 플레이할 수 있어요.');if(!db)throw new Msg('계정 저장소에 연결할 수 없어요. Claude에 로그인한 상태로 열었는지 확인하고 다시 해 보세요.');return db.doc('accounts/'+h)}
async function readDoc(doc){let s;try{s=await wait(doc.get(),15000)}catch(e){throw new Msg('계정을 읽지 못했어요. 잠시 뒤 다시 해 보세요.')}if(!s.exists&&s.metadata?.fromCache)throw new Msg('인터넷 연결을 확인해 주세요.');return s.exists?s.data():null}
async function writeDoc(doc,d){try{await wait(doc.set(d),15000)}catch(e){throw new Msg('계정에 저장하지 못했어요. 이 게임을 공유받았다면 편집할 수 있는 권한이 필요해요.')}}

// 로그인 유지: 꺼낼 수 없는 형태의 열쇠만 이 브라우저에 보관
const idb=f=>new Promise((ok,no)=>{const r=indexedDB.open('pixeltic',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onerror=()=>no(r.error);r.onsuccess=()=>{const t=r.result.transaction('s','readwrite'),q=f(t.objectStore('s'));t.oncomplete=()=>{r.result.close();ok(q.result)};t.onerror=()=>no(t.error)}});
const sess={get:()=>idb(s=>s.get('me')).catch(()=>null),set:a=>idb(s=>s.put({id:a.id,h:a.h,key:a.key,salt:a.salt,it:a.it},'me')).catch(()=>{}),del:()=>idb(s=>s.delete('me')).catch(()=>{})};
let session=null;
const slotOf=h=>SAVEK+':'+h;

// 저장: 다른 기기에서 바뀐 저장은 묻지 않고 덮어쓰지 않는다
let aBusy=null,aErr=false;
function acctSave(force){if(!acct)return Promise.resolve(false);if(aBusy)return aBusy.then(()=>force?acctSave():true);const a=acct;save();
 aBusy=(async()=>{try{const doc=await getDoc(a.h),r=await readDoc(doc);if(acct!==a)return false;if(r&&r.rev!==a.rev){if(!a.clash){a.clash=1;clash(a,r)}return false}
  const d=await seal(a,S);await writeDoc(doc,d);a.rev=d.rev;a.ok=Date.now();LS.set(slotOf(a.h)+'-rev',d.rev);aErr=false;pushRank(a);return true}
  catch(e){if(!aErr){aErr=true;toast('계정 저장 실패. 이 기기에는 저장되어 있어요.')}return false}finally{aBusy=null}})();return aBusy}
function clash(a,r){ask('다른 기기에서 플레이했어요','<p>같은 아이디로 다른 곳에서 저장한 진행이 있어요. 어느 쪽으로 이어 할까요?</p>',[['지금 이 기기 것',()=>{a.rev=r.rev;a.clash=0;acctSave()},'al'],['다른 기기 것',async()=>{try{const s=await unseal(a.key,r);a.rev=r.rev;a.clash=0;LS.set(slotOf(a.h)+'-rev',r.rev);enter(s)}catch(e){a.clash=0;toast('비밀번호가 바뀌었어요. 다시 로그인해 주세요.');leave()}}]])}
function enter(s){S=s;had=true;off=offline();afterLoad();save();$('#lgn').hidden=true;if(running){if(off&&off.g>1)toast('쉬는 동안 +'+fmt(off.g)+' 골드','coin',1);hud()}else startGame()}
// 아이디의 저장을 고름: 이 기기에 남은 것이 같은 저장에서 이어진 것이면 더 최신이다
async function openAcct(a,r){let s=r?await unseal(a.key,r):null;const l=LS.get(slotOf(a.h)),lr=LS.get(slotOf(a.h)+'-rev');if(l&&(!r||lr===r.rev)){try{const m=merge(JSON.parse(l));if(!s||m.last>s.last)s=m}catch(e){}}if(!s)throw new Msg('저장을 찾지 못했어요.');
 if(running)save();acct=a;a.rev=r?r.rev:lr;a.ok=r?r.t:0;slot=slotOf(a.h);if(r)LS.set(slot+'-rev',r.rev);enter(s);toast(a.id+'님, 반가워요!',null,1);pushRank(a)}
async function login(id,pw,keep){const h=await idHash(id),r=await readDoc(await getDoc(h));if(!r)throw new Msg('아이디 또는 비밀번호가 달라요.');const key=await mkKey(pw,ub(r.salt),r.it),a={id:r.n&&okId(r.n)?r.n:id,h,key,salt:r.salt,it:r.it};try{await unseal(key,r)}catch(e){throw new Msg('아이디 또는 비밀번호가 달라요.')}
 if(acct)await acctSave(1);await openAcct(a,r);if(keep){await sess.set(a);session=a}else{await sess.del();session=null}}
const guest=()=>{if(acct)return null;let g=S;if(cSave&&cSave.play>g.play+60)g=cSave;return g.play>5?g:null};
async function signup(id,pw,keep,bring){const h=await idHash(id),doc=await getDoc(h);if(await readDoc(doc))throw new Msg('이미 있는 아이디예요. 다른 아이디를 써 주세요.');
 const salt=crypto.getRandomValues(new Uint8Array(16)),a={id,h,key:await mkKey(pw,salt,ITER),salt:b64(salt),it:ITER},g=bring&&guest(),s=g?merge(JSON.parse(JSON.stringify(g))):fresh();
 const d=await seal(a,s);await writeDoc(doc,d);if(running&&!acct)save();if(g){LS.set(SAVEK+'-moved',JSON.stringify(g));LS.set(SAVEK+'-movedT',Date.now());LS.del(SAVEK);cSave=null}
 acct=a;a.rev=d.rev;a.ok=d.t;slot=slotOf(h);LS.del(slot);LS.set(slot+'-rev',d.rev);enter(s);if(keep){await sess.set(a);session=a}else{await sess.del();session=null}toast(id+'님, 가입을 환영해요!',null,1);pushRank(a)}
async function changePw(old,pw){const a=acct,doc=await getDoc(a.h),r=await readDoc(doc);if(!r)throw new Msg('계정을 찾지 못했어요.');try{await unseal(await mkKey(old,ub(r.salt),r.it),r)}catch(e){throw new Msg('현재 비밀번호가 달라요.')}if(r.rev!==a.rev)throw new Msg('다른 기기에서 저장한 진행이 있어요. 잠시 뒤 다시 해 보세요.');
 const salt=crypto.getRandomValues(new Uint8Array(16)),n={id:a.id,h:a.h,key:await mkKey(pw,salt,ITER),salt:b64(salt),it:ITER},d=await seal(n,S);await writeDoc(doc,d);Object.assign(a,n,{rev:d.rev,ok:d.t});LS.set(slotOf(a.h)+'-rev',d.rev);if(session){await sess.set(a);session=a}$('#lgn').hidden=true;toast('비밀번호를 바꿨어요.',null,1)}
async function logout(){const a=acct;if(!a)return;toast('저장하고 로그아웃하는 중');const ok=await acctSave(1);if(acct!==a||a.clash)return;if(ok){LS.del(slotOf(a.h));LS.del(slotOf(a.h)+'-rev');leave()}else ask('계정에 저장하지 못했어요','<p>지금 로그아웃하면 최근 진행은 이 기기에만 남아요. 같은 기기에서 다시 로그인하면 이어집니다.</p>',[['취소',null,'al'],['로그아웃',leave]])}
function leave(){acct=null;session=null;sess.del();slot=SAVEK;S=fresh();had=load();off=had?offline():null;running=false;closePanel();for(const k of['#hud','#bot','#act'])$(k).hidden=true;$('#ttl').hidden=false;afterLoad();title()}

// ===== 랭킹: 로그인한 아이디만 올라감. 돈(m)과 초당 돈(s, 이벤트 배수 제외) =====
const rk={m:null,s:null,at:0,err:'',busy:false};
function perSec(){const b=S.buff;S.buff=null;try{return bizInc()+wInc()}finally{S.buff=b}}
async function pushRank(a){if(!a||acct!==a)return;try{const db=await wait(dbP,15000);if(!db||acct!==a)return;const d=db.doc('rank/'+a.h);if(S.set.rank)await d.set({n:a.id,m:Math.floor(S.money),s:Math.round(perSec()*10)/10,t:Date.now()});else if(a.rk!==0){await d.delete();a.rk=0}if(S.set.rank)a.rk=1}catch(e){}}
async function loadRank(){if(rk.busy)return;rk.busy=true;rk.err='';paint(1);try{const db=await wait(dbP,15000);if(!db)throw 0;const get=async f=>(await wait(db.collection('rank').orderBy(f,'desc').limit(50).get(),15000)).docs.map(d=>({h:d.id,...d.data()})).filter(r=>typeof r.n=='string'&&okId(r.n)&&Number.isFinite(r.m)&&Number.isFinite(r.s));[rk.m,rk.s]=await Promise.all([get('m'),get('s')]);rk.at=Date.now()}catch(e){rk.err=window.claude?'랭킹을 불러오지 못했어요. 잠시 뒤 새로고침을 눌러 주세요.':'이 주소에는 아직 랭킹 서버가 연결되지 않았어요.'}rk.busy=false;if(cur=='rank')paint(1)}
const ago=t=>{const s=Math.max(0,(Date.now()-t)/1000);return s<90?'방금':s<3600?Math.floor(s/60)+'분 전':s<86400?Math.floor(s/3600)+'시간 전':Math.floor(s/86400)+'일 전'};
function rankHtml(){const f=tab.rank,l=rk[f],mine=acct&&l?l.findIndex(r=>r.h===acct.h):-1,v=r=>f=='m'?fmt(r.m)+' 골드':'초당 '+fmt(r.s);
 return tabs('rank',[['m','현재 돈'],['s','초당 돈']])+(acct?`<p class="nt">내 기록: ${fmt(S.money)} 골드, 초당 ${fmt(perSec())}. ${!S.set.rank?'지금은 참여하지 않아요.':mine>=0?`현재 ${mine+1}위예요.`:'순위는 30초마다 반영돼요.'}</p>`:`<p class="nt">로그인한 아이디만 랭킹에 올라가요. 구경은 누구나 할 수 있습니다.</p><div class="bt" style="margin-bottom:10px">${B1('acct:join','회원가입')}${B1('acct:login','로그인',1,'al')}</div>`)
 +`<div class="bt" style="margin-bottom:10px">${B1('rank:load',rk.busy?'불러오는 중':'새로고침',!rk.busy)}${acct?B1('rank:join',S.set.rank?'참여 중':'참여 안 함',S.set.rank,'al'):''}</div>`
 +(rk.err?`<p class="nt">${rk.err}</p>`:'')+(l?l.length?l.map((r,i)=>`<div class="row rk${i<3?' t'+i:''}${i==mine?' me':''}"><b class="no">${i+1}</b><div><b>${r.n}${i==mine?' (나)':''}</b><small>${ago(r.t)}</small></div><b>${v(r)}</b></div>`).join(''):'<p class="nt">아직 아무도 없어요. 첫 1위가 되어 보세요!</p>':'')}

// 화면
let mode='login';
function title(){const g=$('#go');g.disabled=false;g.textContent=session?session.id+' 이어하기':had?'이어하기':'시작하기';$('#gi').textContent=session?'다른 아이디로 로그인':'로그인';$('#gu').textContent=session?'로그아웃':'회원가입';$('#gn').textContent=session?'':had?'지금 진행은 이 브라우저에만 저장돼 있어요. 가입하면 그대로 가져갑니다.':'로그인하지 않고 시작해도 나중에 가입할 수 있어요.';$('#gn').hidden=!!session}
function form(m){mode=m;const g=m=='join'&&guest(),ch=m=='pw';$('#lgn').hidden=false;$('#lt').textContent={login:'로그인',join:'회원가입',pw:'비밀번호 변경'}[m];$('#ls').textContent={login:'로그인',join:'가입하기',pw:'변경하기'}[m];$('#lsw').textContent=m=='login'?'처음이라면 회원가입':'이미 있다면 로그인';$('#lsw').hidden=ch;
 $('#fid').hidden=ch;$('#fold').hidden=!ch;$('#f2').hidden=m=='login';$('#fk').hidden=ch;$('#fb').hidden=!g;if(g)$('#fbt').textContent=`지금 진행 가져가기 (${fmt(g.money)} 골드)`;$('#lp').autocomplete=m=='login'?'current-password':'new-password';$('#lpl').textContent=ch?'새 비밀번호':'비밀번호';$('#ln').hidden=m=='login';for(const i of['#lp','#lp2','#lo'])$(i).value='';err('');(ch?$('#lo'):$('#li')).focus()}
const err=(t,ok)=>{$('#le').textContent=t;$('#le').className=ok?'ok':''};
$('#lf').onsubmit=async e=>{e.preventDefault();if($('#ls').disabled)return;const id=normId($('#li').value),pw=$('#lp').value;audio();
 if(mode!='pw'&&!okId(id))return err('아이디는 한글, 영문, 숫자, 밑줄로 2~12자예요.');if(mode!='login'&&pw.length<8)return err('비밀번호는 8자 이상으로 해 주세요.');if(!pw)return err('비밀번호를 입력해 주세요.');if(mode!='login'&&pw!==$('#lp2').value)return err('두 비밀번호가 서로 달라요.');if(!window.crypto?.subtle)return err('이 브라우저에서는 로그인을 쓸 수 없어요.');
 $('#ls').disabled=true;err('확인하는 중...',1);try{if(mode=='login')await login(id,pw,$('#lk').checked);else if(mode=='join')await signup(id,pw,$('#lk').checked,$('#lb').checked);else await changePw($('#lo').value,pw);for(const i of['#lp','#lp2','#lo'])$(i).value='';err('');if(!$('#pan').hidden)paint(1)}catch(x){err(x instanceof Msg?x.message:'문제가 생겼어요. 다시 해 보세요.')}finally{$('#ls').disabled=false}};
$('#lx').onclick=()=>{if($('#ls').disabled)return;$('#lgn').hidden=true;for(const i of['#lp','#lp2','#lo'])$(i).value=''};$('#lsw').onclick=()=>form(mode=='login'?'join':'login');
$('#gi').onclick=()=>form('login');$('#gu').onclick=()=>{if(session){session=null;sess.del();title()}else form('join')};
$('#go').onclick=async()=>{audio();if(!session)return startGame();const g=$('#go'),a={...session};g.disabled=true;g.textContent='불러오는 중';let r=null;try{r=await readDoc(await getDoc(a.h))}catch(e){if(!LS.get(slotOf(a.h))){title();toast('계정에 연결하지 못했어요. 잠시 뒤 다시 눌러 주세요.');return}toast('계정에 연결하지 못해 이 기기의 저장으로 시작해요.')}
 try{if(!r&&!LS.get(slotOf(a.h)))throw 0;await openAcct(a,r)}catch(e){session=null;sess.del();title();form('login');err('다시 로그인해 주세요.')}finally{g.disabled=false}};
Object.assign(A,{rank(k){if(k=='load')loadRank();else{S.set.rank=S.set.rank?0:1;const a=acct;pushRank(a).then(loadRank)}sfx('soft')},acct(k){if(k=='out')logout();else form(k);return 1}});
{const o=openPanel;openPanel=k=>{o(k);if(k=='rank'&&Date.now()-rk.at>10000)loadRank()}}
sess.get().then(s=>{if(s&&s.key&&okId(s.id)&&!running&&!acct){session=s;title()}});title();
