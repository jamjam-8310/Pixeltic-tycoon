// ===== 상태 · 경제 =====
const $=s=>document.querySelector(s), R=Math.random, ri=n=>Math.floor(R()*n), clamp=(v,a,b)=>v<a?a:v>b?b:v, SAVEK='pixeltic-tycoon-v1';
function fresh(){return{v:1,money:30,total:0,all:0,time:95,play:0,x:63*TS,y:42*TS,hp:60,inv:{},seen:{},sk:Object.fromEntries(Object.keys(SKN).map(k=>[k,{l:1,x:0}])),
 tool:Object.fromEntries(Object.keys(TOOLS).map(k=>[k,0])),reg:{3:1,4:1,7:1},plots:Array.from({length:96},()=>null),rows:1,ups:{},crop:'wheat',biz:{},work:{},wlv:{},ranch:{},slots:1,jobs:[],
 st:{},q:0,orders:[],ach:{},pets:{},pet:'',stars:0,eras:0,perk:{},own:STOCKS.map(()=>0),paid:STOCKS.map(()=>0),sp:STOCKS.map(s=>s[1]),mkt:{},day:-1,buff:null,last:Date.now(),set:{sfx:1,mus:1,auto:1,ws:1,rank:1},as:{v:2,on:0,keep:0,cat:Object.fromEntries(Object.keys(CATS).map(k=>[k,1])),lock:{}}}}
let S=fresh();
function merge(o){const f=fresh();if(!o||typeof o!='object')return f;for(const k in f)if(o[k]!==undefined&&o[k]!==null){if(f[k]&&typeof f[k]=='object'&&!Array.isArray(f[k]))f[k]=Object.assign(f[k],o[k]);else if(typeof f[k]==typeof o[k]||f[k]===null)f[k]=o[k]}
 if(o.as&&!o.as.v){f.as.v=2;if(f.as.keep==10)f.as.keep=0}if(!isFinite(f.money))f.money=0;for(const k in f.inv)if(!I[k])delete f.inv[k];f.jobs=f.jobs.filter(j=>RECIPES.some(r=>r.id==j.r));f.orders=f.orders.filter(x=>I[x.it]);if(!CROPS.some(c=>c.id==f.crop))f.crop='wheat';return f}
function fmt(n){n=Math.floor(+n||0);if(n<0)return'-'+fmt(-n);if(n<1e5)return n.toLocaleString('ko-KR');const u=[[1e24,'자'],[1e20,'해'],[1e16,'경'],[1e12,'조'],[1e8,'억'],[1e4,'만']].find(u=>n>=u[0]),v=n/u[0];return(v>=1e4?v.toExponential(2):v>=100?Math.floor(v).toLocaleString('ko-KR'):v>=10?(Math.floor(v*10)/10):(Math.floor(v*100)/100))+u[1]}
const lv=k=>S.sk[k].l, perk=k=>S.perk[k]||0, petv=k=>{const p=PETS.find(p=>p.id==S.pet);return p&&p.k==k?p.v:0};
const achN=()=>Object.values(S.ach).reduce((a,b)=>a+b,0);
const bizN=()=>Object.values(S.biz).reduce((a,b)=>a+b,0);
const glob=()=>(1+achN()*.02)*(1+S.stars*.03);
function price(id){const it=I[id];return it.p*(S.mkt[it.cat]||1)*(1+.03*(lv(it.cat)-1))*(1+bizN()*.005)*(1+perk('golden')*.25)*glob()*(1+petv('all')+(it.cat=='fish'?petv('fish'):0))*(S.buff&&S.buff.k==it.cat?2:1)}
const mile=n=>2**MILE.filter(m=>n>=m).length, nextM=n=>MILE.find(m=>m>n);
const bizCost=(i,n=1)=>{const b=BIZ[i],o=S.biz[i]||0;return b.c*1.13**o*(1.13**n-1)/.13};
const bizMax=i=>{const b=BIZ[i],o=S.biz[i]||0;return Math.max(0,Math.floor(Math.log(S.money*.13/(b.c*1.13**o)+1)/Math.log(1.13)+1e-9))};
const bizMul=()=>glob()*(1+perk('magnate')*.3)*(1+petv('biz'))*(S.buff&&S.buff.k=='biz'?3:1);
const bizOne=i=>{const n=S.biz[i]||0;return BIZ[i].i*n*mile(n)*bizMul()};
const bizInc=()=>BIZ.reduce((s,_,i)=>s+bizOne(i),0);
function pool(k){if(k=='farm')return CROPS.filter(c=>c.lv<=lv('farm')).map(c=>c.id);const o=new Set();REG.forEach((r,i)=>{if(!S.reg[i])return;if(k=='fish'&&r.fish)Object.keys(r.fish).forEach(f=>o.add(f));
 if(k=='wood'||k=='mine')Object.keys(r.nodes).forEach(n=>{if((NODES[n][0]=='tree')==(k=='wood'))o.add(NODES[n][1])});if(k=='hunt')Object.keys(r.mobs).forEach(m=>{if(!MOBS[m][6])o.add(MOBS[m][5][0][0])})});return[...o]}
const wPick=k=>{const p=pool(k),w=p.map(i=>1/Math.sqrt(I[i].p));let r=R()*w.reduce((a,b)=>a+b,0);for(let i=0;i<p.length;i++)if((r-=w[i])<0)return p[i];return p[0]};
const wAvg=k=>{const p=pool(k),w=p.map(i=>1/Math.sqrt(I[i].p)),t=w.reduce((a,b)=>a+b,0);return p.reduce((s,i,j)=>s+price(i)*w[j],0)/t};
const wRate=k=>(S.work[k]||0)*(1+.25*(S.wlv[k]||0))/10;
const wCost=k=>WORK[k][1]*1.45**(S.work[k]||0), wUp=k=>WORK[k][1]*20*6**(S.wlv[k]||0);
const wInc=()=>S.set.ws?Object.keys(WORK).reduce((s,k)=>s+wRate(k)*wAvg(k),0):0;
const cap=()=>Math.floor(120*1.6**S.tool.pack), count=()=>Object.values(S.inv).reduce((a,b)=>a+b,0);
const maxhp=()=>Math.floor(60*1.5**S.tool.armor*(1+.03*(lv('hunt')-1)));
const power=t=>1.9**S.tool[t]*(1+perk('strong')*.2)*(t=='bow'?4*(1+.05*(lv('hunt')-1))*(1+petv('hunt')):t=='axe'?(1+.05*(lv('wood')-1))*(1+petv('wood')):(1+.05*(lv('mine')-1))*(1+petv('mine')));
const speed=()=>78*(1+.06*S.tool.boots)*(1+perk('quick')*.06)*(1+petv('spd'));
const season=()=>Math.floor(S.time/300/4)%4, hour=()=>(S.time%300)/300*24;
const growMul=c=>(1+perk('green')*.15)*(1+petv('grow'))*(c.se==season()?1.5:1);
const st=(k,n=1)=>S.st[k]=(S.st[k]||0)+n;
function cnt(k){if(k=='biz')return bizN();if(k=='biz11')return S.biz[11]?1:0;if(k=='earned')return S.all;if(k=='work')return Object.values(S.work).reduce((a,b)=>a+b,0);if(k=='ranch')return Object.values(S.ranch).reduce((a,b)=>a+b.n,0);if(k=='book')return Object.keys(S.seen).length;if(k=='era')return S.eras;if(k.startsWith('reg'))return S.reg[k[3]]?1:0;return S.st[k]||0}
function earn(n){S.money+=n;S.total+=n;S.all+=n}
function pay(n){n=Math.ceil(n);if(S.money<n){toast('골드가 부족해요. '+fmt(n-S.money)+' 더 필요합니다.');sfx('no');return false}S.money-=n;sfx('buy');return true}
function give(id,n=1,free){if(!free&&count()>=cap()){if(!give.t||Date.now()-give.t>2500){give.t=Date.now();toast('가방이 가득 찼어요. 출하 상자나 시장에서 판매하세요.');sfx('no')}return false}S.inv[id]=(S.inv[id]||0)+n;if(!S.seen[id]){S.seen[id]=1;toast('도감 등록: '+I[id].n,id)}return true}
const need=l=>Math.floor(12*l**1.55);
function xp(k,p){const s=S.sk[k];s.x+=(2+Math.sqrt(p)/2)*(1+perk('wise')*.25);let up=0;while(s.x>=need(s.l)&&s.l<99){s.x-=need(s.l);s.l++;up=1}if(up){toast(SKN[k]+' 숙련 '+s.l+'레벨! 판매가 +3%',null,1);sfx('up');const c=k=='farm'&&CROPS.find(c=>c.lv==s.l);if(c)toast('새 작물 해금: '+c.n,c.id)}}
function sellItem(id,n){n=Math.min(n,S.inv[id]||0);if(!n)return 0;const g=price(id)*n;S.inv[id]-=n;if(!S.inv[id])delete S.inv[id];earn(g);st('sell',n);return g}
// 자동 판매: 켜 둔 분류에서 남길 수량을 넘는 만큼 1초마다 판매 (잠근 물건 제외)
const toolMat=k=>Object.values(S.tool).some(l=>TMAT[l+1]===k), keepOf=k=>S.as.lock[k]?Infinity:Math.max(S.as.keep,toolMat(k)?5:0); // 다음 장비 강화에 쓸 광물은 5개 남김
function autoSell(){if(!S.as.on)return 0;let g=0;for(const k of Object.keys(S.inv))if(S.as.cat[I[k].cat]&&S.inv[k]>keepOf(k))g+=sellItem(k,S.inv[k]-keepOf(k));if(g>=1)float('+'+fmt(g),S.x,S.y-28,'#ffe14d','coin');return g}
function nearShop(){const c=CRATES.some(c=>Math.hypot(c.x*TS+8-S.x,c.y*TS+8-S.y)<44);const b=BUILD.find(b=>b.id=='market');return c||Math.hypot((b.x+2.5)*TS-S.x,(b.y+3.5)*TS-S.y)<60}

// ===== 월드 생성 =====
const T=new Uint8Array(MW*MH), B=new Uint8Array(MW*MH), TN={grass:0,path:1,water:2,sand:3,snow:4,rock:5,swamp:6,volcano:7,lava:8,soil:9,wood:10,desert:11,forest:12,beach:3,ice:13};
let sd=77;const sr=()=>(sd=(sd*1103515245+12345)&0x7fffffff)/0x7fffffff;
const id=(x,y)=>y*MW+x, regAt=(x,y)=>Math.floor(clamp(y,0,MH-1)/RH)*3+Math.floor(clamp(x,0,MW-1)/RW);
const NODEL=[],NAT={},CRATES=[],BUILD=[],SPOTS=[],FX0=45,FY0=71;
function gen(){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)T[id(x,y)]=TN[REG[regAt(x,y)].base];
 const el=(t,cx,cy,rx,ry)=>{for(let y=cy-ry-1;y<=cy+ry+1;y++)for(let x=cx-rx-1;x<=cx+rx+1;x++)if(x>=0&&y>=0&&x<MW&&y<MH&&((x-cx)/rx)**2+((y-cy)/ry)**2<1+Math.sin(x*1.7+y*2.3)*.12)T[id(x,y)]=t};
 el(2,11,41,6,4);el(2,31,56,4,3);el(2,10,12,7,4);el(2,33,24,4,3);for(const a of[[8,72,5,3],[26,70,5,3],[12,88,7,3],[33,86,4,4]])el(2,...a);el(2,112,10,5,3);el(3,112,10,1,1);el(8,96,38,5,3);el(8,115,57,6,3);el(8,117,38,3,3);el(2,76,90,5,3);
 for(let y=64;y<MH;y++)for(let x=84;x<MW;x++)if((x-84)*.42+(y-64)>19+Math.sin(x*.5)*1.6)T[id(x,y)]=2;
 for(let y=70;y<90;y++)for(const x of[98,99,112,113])if(T[id(x,y)]==2&&y<(x<105?86:80))T[id(x,y)]=10;
 // 길
 const road=(x,y)=>{const t=T[id(x,y)];if(t!=8)T[id(x,y)]=t==2?10:1};
 for(let x=4;x<MW-4;x++)for(const y of[16,47,67])if(!(y==16&&x<4)){if(y==67&&x>60&&x<66||1)road(x,y)}
 for(let y=4;y<MH-6;y++)for(const x of[21,62,63,104])if(!(x==104&&y>70)&&!(x>60&&x<65&&y>67))road(x,y);
 for(let x=43;x<83;x++)for(const y of[39,40,54,61])road(x,y);for(let y=41;y<46;y++)for(let x=57;x<70;x++)road(x,y);
 // 건물
 const xs=[43,49,55,66,72,78],put=(b)=>{BUILD.push(b);for(let y=b.y;y<b.y+3;y++)for(let x=b.x;x<b.x+5;x++)B[id(x,y)]=1};
 BLD.forEach((b,i)=>{const p=i<6?[xs[i],36]:[[43,49,72,78][i-6],43];put({id:b[0],n:b[1],x:p[0],y:p[1],o:{roof:b[2],wall:b[3],ic:b[4],top:b[0]=='smith'?'chim':b[0]=='hall'?'clock':''}})});
 const tops=['','chim','','','chim','','tower','wheel','clock','chim','rocket','clock'];BIZ.forEach((b,i)=>put({biz:i,n:b.n,x:xs[i%6],y:i<6?50:57,o:{roof:b.roof,wall:b.wall,ic:b.ic,top:tops[i]}}));
 for(let y=44;y<46;y++)for(let x=62;x<65;x++)B[id(x,y)]=1;put({id:'home',n:'우리 집',x:45,y:63,o:{roof:'#e8505b',wall:'#ffe9cf',ic:'heart',top:'chim'}});
 for(let y=0;y<8;y++)for(let x=0;x<12;x++)T[id(FX0+x,FY0+y)]=9;
 [[21,18],[62,18],[104,18],[21,49],[61,42],[104,49],[21,69],[58,69],[104,68]].forEach(([x,y],i)=>{CRATES.push({x,y});B[id(x,y)]=1;if(T[id(x,y)]==2||T[id(x,y)]==8)T[id(x,y)]=1});
 // 채집물
 REG.forEach((r,i)=>{const ox=i%3*RW,oy=Math.floor(i/3)*RH;for(const k in r.nodes)for(let n=0,tr=0;n<r.nodes[k]&&tr<900;tr++){const x=ox+2+Math.floor(sr()*(RW-4)),y=oy+2+Math.floor(sr()*(RH-4)),t=T[id(x,y)];
  if([1,2,8,9,10].includes(t)||B[id(x,y)]||NAT[id(x,y)]||NAT[id(x-1,y)]||NAT[id(x+1,y)])continue;if(i==4&&y<62&&y>33)continue;if(i==7&&x>42&&x<83&&y>62&&y<87)continue;
  let bad=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(B[id(x+a,y+b)]||T[id(x+a,y+b)]==1)bad=1;if(bad)continue;const d=NODES[k];const nd={k,t:d[0],x,y,hp:d[2],mx:d[2],dead:0,sh:0};NODEL.push(nd);NAT[id(x,y)]=nd;n++}
  if(r.fish){const c=[];for(let y=oy+1;y<oy+RH-1;y++)for(let x=ox+1;x<ox+RW-1;x++){const w=T[id(x,y)];if(w!=2&&w!=8)continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const q=T[id(x+a,y+b)];return q!=2&&q!=8&&!NAT[id(x+a,y+b)]}))c.push([x,y])}
   for(let n=0;n<7&&c.length;n++){const[x,y]=c.splice(Math.floor(sr()*c.length),1)[0];if(SPOTS.every(s=>Math.hypot(s.x-x,s.y-y)>3))SPOTS.push({x,y,r:i})}}})}
gen();
function solid(x,y){if(x<1||y<1||x>=MW-1||y>=MH-1)return 1;const i=id(x,y);if(B[i]||T[i]==2||T[i]==8||!S.reg[regAt(x,y)])return 1;const n=NAT[i];return n&&!n.dead?1:0}
// 바닥 그림
let ground=null,gSea=-1;const PAL={1:['#e3bf87','#d3aa70'],2:['#3fa0dc','#5ab4ea'],3:['#f6dfa0','#ecd08a'],4:['#eef6ff','#dbe9f8'],5:['#a59aa6','#958a98'],6:['#6f8f5a','#5f7f50'],7:['#5a4048','#4c343e'],8:['#ff6a2a','#ffa03a'],9:['#9a6240','#8a5436'],10:['#c08a55','#a87442'],11:['#f2c878','#e6b862'],12:['#6cb552','#5fa648']};
const GR=[['#8fd05f','#80c253'],['#79c750','#6ab845'],['#d0b850','#c0a645'],['#dcebf5','#cbdeec']];
function drawGround(){const s=season();if(gSea==s&&ground)return;gSea=s;ground=ground||cv(MW*TS,MH*TS);const x=ground.getContext('2d');sd=99;
 for(let j=0;j<MH;j++)for(let i=0;i<MW;i++){const t=T[id(i,j)],p=t==0?GR[s]:t==12?(s==3?['#c2dbe2','#b0cdd6']:s==2?['#b59a45','#a68c3c']:PAL[12]):PAL[t],X=i*TS,Y=j*TS;x.fillStyle=(t==0||t==2)&&((i>>1)+(j>>1))%2?p[1]:p[0];x.fillRect(X,Y,TS,TS);x.fillStyle=p[1];
  if(t==9){for(let k=2;k<16;k+=5)x.fillRect(X,Y+k,TS,2);x.fillStyle='#7a4830';x.fillRect(X,Y,TS,1);x.fillRect(X,Y,1,TS);continue}if(t==10){for(let k=0;k<16;k+=5)x.fillRect(X,Y+k,TS,1);x.fillRect(X+(j%2?4:11),Y,1,TS);continue}
  for(let k=0;k<3;k++)x.fillRect(X+Math.floor(sr()*14),Y+Math.floor(sr()*14),t==2?4:2,1);
  const r=sr();if((t==0||t==12)&&r<.16){x.fillStyle=shadeHex(p[1],-.18);const a=X+3+Math.floor(sr()*8),b=Y+4+Math.floor(sr()*8);x.fillRect(a,b,1,3);x.fillRect(a+2,b-1,1,4);x.fillRect(a+4,b,1,3);if(r<.05&&s<2){x.fillStyle=['#fff','#ff8ab0','#ffe14d','#c89aff'][i%4];x.fillRect(a+1,b-3,3,3);x.fillStyle='#ffb02e';x.fillRect(a+2,b-2,1,1)}}
  else if(t==1&&r<.2||t==5&&r<.3){x.fillStyle=shadeHex(p[1],-.15);x.fillRect(X+4,Y+6,3,2);x.fillRect(X+10,Y+11,2,1)}else if(t==7&&r<.2){x.fillStyle='#c8442a';x.fillRect(X+3,Y+8,5,1);x.fillRect(X+7,Y+7,4,1)}else if(t==6&&r<.2){x.fillStyle='#4f7a6a';x.fillRect(X+3,Y+5,8,4)}
  const wet=t==2||t==8;[[0,-1,0,0,16,3],[0,1,0,14,16,2],[-1,0,0,0,2,16],[1,0,14,0,2,16]].forEach(([a,b,q,w,e,f])=>{const u=j+b<0||j+b>=MH||i+a<0||i+a>=MW?t:T[id(i+a,j+b)];if(u==t)return;if(wet&&u!=10&&u!=2&&u!=8){x.fillStyle=b==-1?(t==8?'#8a2a20':'#2a6fa8'):(t==8?'#ffd84d':'#c8efff');x.fillRect(X+q,Y+w,e,f)}else if(!wet&&t==1&&u!=2&&u!=8){x.fillStyle='#b98f58';x.fillRect(X+q,Y+w,Math.min(e,f==16?1:16),Math.min(f,f==16?16:1))}})}
 THUMB.length=0;REG.forEach((_,i)=>{const c=cv(126,96),q=c.getContext('2d');q.drawImage(ground,i%3*RW*TS,Math.floor(i/3)*RH*TS,RW*TS,RH*TS,0,0,126,96);NODEL.forEach(n=>{if(regAt(n.x,n.y)==i){q.fillStyle=n.t=='tree'?'#2f7a3a':'#6d6a80';q.fillRect((n.x%RW)*3,(n.y%RH)*3-2,3,4)}});THUMB.push(c.toDataURL())})}
const THUMB=[];

// ===== 개체 =====
let mobs=[],shots=[],fx=[],floats=[],chests=[],cows=[],folk=[],P={dir:0,fr:0,flip:0,path:null,tgt:null,cd:0,mv:[0,0],inv:0,act:0},fish=null,weather='맑음',wT=40,evT=100,cam={x:0,y:0};
function regionSpot(i,far){for(let t=0;t<60;t++){const x=i%3*RW+2+ri(RW-4),y=Math.floor(i/3)*RH+2+ri(RH-4);if(!solid(x,y)&&T[id(x,y)]!=9&&(!far||Math.hypot(x*TS-S.x,y*TS-S.y)>150))return[x*TS+8,y*TS+8]}return null}
function spawnMobs(){REG.forEach((r,i)=>{if(!S.reg[i])return;for(const k in r.mobs){const have=mobs.filter(m=>m.k==k&&m.r==i).length;if(have<r.mobs[k]&&(!MOBS[k][6]||R()<.02||spawnMobs.first)){const p=regionSpot(i,1);if(p)mobs.push({k,r:i,x:p[0],y:p[1],hp:MOBS[k][1],mx:MOBS[k][1],vx:0,vy:0,t:0,cd:0,ag:0,hit:0,fl:0})}}})}
function syncCows(){cows=[];RANCH.forEach(r=>{const o=S.ranch[r.id];if(o)for(let i=0;i<Math.min(o.n,4);i++)cows.push({k:r.id,x:(64+R()*16)*TS,y:(71+R()*12)*TS,vx:0,vy:0,t:R()*3,fl:0})})}
function syncFolk(){folk=[];const n=Math.min(12,3+Math.floor(bizN()/8));for(let i=0;i<n;i++)folk.push({o:FOLK[i%6],x:(44+R()*38)*TS,y:[40,47,54,61][ri(4)]*TS+8,d:R()<.5?1:-1,t:R()*8,s:18+R()*14});
 const at={farm:[52,69],wood:[24,44],mine:[60,20],fish:[100,72],hunt:[18,50]};for(const k in WORK)for(let i=0;i<Math.min(S.work[k]||0,3);i++)folk.push({o:WFOLK[k],x:(at[k][0]+i*2)*TS,y:at[k][1]*TS+8,d:1,t:R()*4,s:12,w:k,hx:at[k][0]*TS})}
function float(t,x,y,c='#fff',ic){floats.push({t,x,y,c,ic,l:1.3})}
function burst(x,y,c,n=7){for(let i=0;i<n;i++)fx.push({x,y,vx:(R()-.5)*90,vy:-R()*90-20,c,l:.6,s:1+ri(3)})}

// 길찾기 (8방향 BFS)
function findPath(tx,ty,near=0){const sx=Math.floor(S.x/TS),sy=Math.floor(S.y/TS),pr=new Int32Array(MW*MH).fill(-1),q=[id(sx,sy)];pr[q[0]]=q[0];let end=-1,best=1e9;for(let h=0;h<q.length;h++){const c=q[h],x=c%MW,y=(c/MW)|0,d=Math.hypot(x-tx,y-ty);if(d<best){best=d;end=c}if(d<=near)break;
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+a,ny=y+b;if(solid(nx,ny)||(a&&b&&(solid(nx,y)||solid(x,ny))))continue;const n=id(nx,ny);if(pr[n]<0){pr[n]=c;q.push(n)}}}
 const p=[];while(end>=0&&end!=pr[end]){p.push([end%MW*TS+8,((end/MW)|0)*TS+8]);end=pr[end]}return p.reverse()}
const tpos=t=>t.type=='mob'?[t.o.x,t.o.y]:t.type=='build'?[(t.o.x+2.5)*TS,(t.o.y+3)*TS+4]:t.type=='chest'?[t.o.x,t.o.y]:[t.o.x*TS+8,t.o.y*TS+8];
const reach=t=>({mob:104,build:26,chest:20,node:26,spot:36,crate:28,plot:20})[t.type];
const tdist=t=>{const[x,y]=tpos(t);return Math.hypot(x-S.x,y-S.y)};
const alive=t=>t&&(t.type=='mob'?mobs.includes(t.o):t.type=='node'?!t.o.dead:t.type=='chest'?chests.includes(t.o):1);
function plotAt(x,y){const a=x-FX0,b=y-FY0;return a>=0&&a<12&&b>=0&&b<S.rows?b*12+a:-1}
function plotJob(i){const p=S.plots[i];if(!p)return S.money>=CROPS.find(c=>c.id==S.crop).seed?'심기':'';if(p.g>=1)return'수확';if(!p.w)return'물주기';return''}
function nearest(){let b=null,bd=1e9;const tr=(type,o,w=1,ad=0)=>{const t={type,o},d=tdist(t);if(d<=reach(t)&&d*w+ad<bd){bd=d*w+ad;b=t}};
 chests.forEach(c=>tr('chest',c,.2));mobs.forEach(m=>tr('mob',m,m.ag?.12:.45));NODEL.forEach(n=>{if(!n.dead&&Math.abs(n.x*TS-S.x)<40)tr('node',n)});SPOTS.forEach(s=>S.reg[s.r]&&tr('spot',s));CRATES.forEach(c=>tr('crate',c));BUILD.forEach(c=>tr('build',c,1,2));
 const px=Math.floor(S.x/TS),py=Math.floor(S.y/TS);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const i=plotAt(px+a,py+c);if(i>=0&&plotJob(i))tr('plot',{x:px+a,y:py+c,i},.5)}return b}
const verb=t=>!t?'행동':t.type=='mob'?'사냥':t.type=='node'?(t.o.t=='tree'?'벌목':'채광'):t.type=='spot'?'낚시':t.type=='crate'?'판매':t.type=='chest'?'열기':t.type=='plot'?plotJob(t.o.i)||'밭':t.o.biz>=0?(S.biz[t.o.biz]?'사업':'개업'):t.o.id=='home'?'휴식':'입장';
const tname=t=>t.type=='mob'?MOBS[t.o.k][0]:t.type=='node'?NODES[t.o.k][3]:t.type=='spot'?'낚시터':t.type=='crate'?'출하 상자':t.type=='chest'?'보물 상자':t.type=='plot'?'':t.o.n;

function face(t){const[x,y]=tpos(t),a=x-S.x,b=y-S.y;if(Math.abs(a)>Math.abs(b)){P.dir=2;P.flip=a<0}else P.dir=b<0?1:0}
function doAct(t,auto){if(fish){fishPress();return}if(!t||P.cd>0)return;face(t);P.act=.18;
 if(t.type=='mob'){P.cd=.42;const m=t.o;shots.push({x:S.x,y:S.y-10,m,l:1.2});sfx('bow')}
 else if(t.type=='node'){const n=t.o,w=n.t=='tree';P.cd=.36;const d=power(w?'axe':'pick');n.hp-=d;n.sh=.2;burst(n.x*TS+8,n.y*TS+4,w?'#c98a50':I[NODES[n.k][1]].b);sfx(w?'chop':'mine');
  if(n.hp<=0){n.dead=22+R()*14;const it=NODES[n.k][1],q=2+(R()<.05*lv(w?'wood':'mine')?1:0);if(give(it,q)){float('+'+q,n.x*TS+8,n.y*TS-8,'#fff',it)}st(w?'chop':'mine');st('n_'+n.k);xp(w?'wood':'mine',I[it].p)}else if(!auto)float(fmt(Math.max(1,d)),n.x*TS+8,n.y*TS-6,'#ffe9a0')}
 else if(t.type=='plot'){P.cd=.12;const r=.6+S.tool.hoe*.45,job=plotJob(t.o.i);let c=0;for(let y=Math.floor(-r);y<=r;y++)for(let x=Math.floor(-r);x<=r;x++){if(Math.hypot(x,y)>r)continue;const i=plotAt(t.o.x+x,t.o.y+y);if(i>=0&&plotJob(i)&&(plotJob(i)==job))c+=farm(i)}if(c)sfx(job=='수확'?'pop':job=='심기'?'soft':'water')}
 else if(t.type=='spot'){P.cd=.4;fish={s:t.o,ph:'wait',t:1+R()*2.2,pos:0,dir:1};sfx('soft')}
 else if(t.type=='crate'){P.cd=.6;openPanel('bag');P.tgt=null}
 else if(t.type=='chest'){chests.splice(chests.indexOf(t.o),1);const g=Math.max(100,(bizInc()+wInc())*90+S.total*.004);earn(g);float('+'+fmt(g),S.x,S.y-26,'#ffe14d','coin');burst(t.o.x,t.o.y,'#ffd23f',16);sfx('up')}
 else if(t.type=='build'){P.cd=.6;P.tgt=null;const o=t.o;if(o.biz>=0)openPanel('biz');else if(o.id=='home'){S.hp=maxhp();toast('푹 쉬었어요. 체력을 모두 회복했습니다.');save();sfx('up')}else openPanel({market:'bag',smith:'tool',hall:'quest',seed:'farm'}[o.id]||o.id)}}
function farm(i){const p=S.plots[i],X=(FX0+i%12)*TS+8,Y=(FY0+Math.floor(i/12))*TS;if(!p){const c=CROPS.find(c=>c.id==S.crop);if(S.money<c.seed)return 0;S.money-=c.seed;S.plots[i]={c:c.id,g:0,w:weather=='비'||S.ups.spr?1:0};st('plant');return 1}
 if(p.g>=1){const c=CROPS.find(c=>c.id==p.c),q=2+(R()<.02*lv('farm')?1:0);if(!give(c.id,q))return 0;S.plots[i]=null;st('harvest',q);xp('farm',c.p);float('+'+q,X,Y,'#fff',c.id);return 1}if(!p.w){p.w=1;burst(X,Y+8,'#7ac8ff',4);return 1}return 0}
function hitMob(m,d){m.hp-=d;m.ag=8;m.hit=.15;float(fmt(Math.max(1,d)),m.x,m.y-18,'#ffb0a0');if(m.hp<=0&&mobs.includes(m)){mobs.splice(mobs.indexOf(m),1);const M=MOBS[m.k];burst(m.x,m.y-6,'#fff',12);st('kill');st('k_'+m.k);if(M[6])st('boss');let o=0;M[5].forEach(([it,c])=>{if(R()<c&&give(it,1)){float('+1',m.x+o*14,m.y-14-o*4,'#fff',it);o++}});xp('hunt',I[M[5][0][0]].p*2);sfx('pop')}else sfx('hit')}
function fishPress(){if(fish.ph=='wait'){fish=null;P.tgt=null;toast('너무 빨랐어요. 느낌표가 뜰 때 누르세요.');return}
 if(fish.ph=='bite'){const tb=REG[fish.s.r].fish,rk=1+S.tool.rod*.16+lv('fish')*.01;const e=Object.entries(tb).map(([k,w])=>[k,w**(1/rk)]);let r=R()*e.reduce((a,b)=>a+b[1],0),k=e[0][0];for(const[a,w]of e)if((r-=w)<0){k=a;break}
  const hard=clamp(1-tb[k]/70,0,1);Object.assign(fish,{ph:'bar',k,t:7,w:.34-.14*hard+S.tool.rod*.01,z:.15+R()*.4,v:.9+hard*.7,pos:0});sfx('soft');return}
 const d=Math.abs(fish.pos-(fish.z+fish.w/2)),k=fish.k,X=fish.s.x*TS+8,Y=fish.s.y*TS;if(d<=fish.w/2){const q=(d<fish.w*.18?2:1)+Math.floor(S.tool.rod/3);if(give(k,q)){float(I[k].n+' +'+q,X,Y-10,q>1?'#ffe14d':'#fff',k);st('fish',q);xp('fish',I[k].p*1.5);sfx('up')}}else{toast('물고기가 도망갔어요!');sfx('no')}fish=null;P.cd=.5}

// ===== 매 프레임 =====
function moveBody(o,dx,dy,r=5){const f=(x,y)=>solid(Math.floor((x-r)/TS),Math.floor((y-3)/TS))||solid(Math.floor((x+r)/TS),Math.floor((y-3)/TS))||solid(Math.floor((x-r)/TS),Math.floor((y+3)/TS))||solid(Math.floor((x+r)/TS),Math.floor((y+3)/TS));let m=0;const st=f(o.x,o.y),ok=(x,y)=>!f(x,y)||st&&!solid(Math.floor(x/TS),Math.floor(y/TS));if(ok(o.x+dx,o.y)){o.x+=dx;m=1}if(ok(o.x,o.y+dy)){o.y+=dy;m=1}return m}
// 막힌 칸 안에 끼면 가장 가까운 빈 칸으로 꺼냄
function unstick(){const x=Math.floor(S.x/TS),y=Math.floor(S.y/TS);if(isFinite(x+y)&&!solid(x,y))return;let b=null,bd=1e9;if(isFinite(x+y))for(let j=y-12;j<=y+12;j++)for(let i=x-12;i<=x+12;i++){const d=Math.hypot(i-x,j-y);if(d<bd&&!solid(i,j)){bd=d;b=[i,j]}}b=b||[63,42];S.x=b[0]*TS+8;S.y=b[1]*TS+8;P.path=null}
const keys={};let joy=null,held=false,lockT=0;
function update(dt){S.time+=dt;S.play+=dt;P.cd-=dt;P.act-=dt;P.inv-=dt;unstick();
 let mx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),my=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);if(joy){mx=joy.x;my=joy.y}
 const man=Math.hypot(mx,my)>.15;if(man){P.path=null;P.tgt=null;if(fish)fish=null}
 if(!man&&P.tgt){if(!alive(P.tgt)){const o=P.tgt;P.tgt=null;P.path=null;if(S.set.auto&&count()<cap()){let l=null,d0=o.type=='mob'?240:170;(o.type=='mob'?mobs:o.type=='node'?NODEL.filter(n=>!n.dead):[]).forEach(q=>{if(q.k!=o.o.k)return;const t={type:o.type,o:q},d=tdist(t);if(d<d0){d0=d;l=t}});if(l)setTgt(l)}}
  else if(P.tgt.type=='plot'&&!plotJob(P.tgt.o.i))P.tgt=null;
  else if(tdist(P.tgt)<=reach(P.tgt)*(P.tgt.type=='mob'?.9:1)){P.path=null;if(!fish)doAct(P.tgt,0);if(P.tgt&&P.tgt.type=='plot')P.tgt=null}else if((!P.path||!P.path.length)||P.tgt.type=='mob'&&(P.rp=(P.rp||0)-dt)<0){P.rp=.6;const[x,y]=tpos(P.tgt);P.path=findPath(Math.floor(x/TS),Math.floor(y/TS),P.tgt.type=='mob'?5:1.1);if(!P.path.length){P.stk=(P.stk||0)+1;if(P.stk>2){P.tgt=null;P.stk=0}}else P.stk=0}}
 let vx=0,vy=0;const sp=speed();if(man){const l=Math.max(1,Math.hypot(mx,my));vx=mx/l*sp;vy=my/l*sp}else if(P.path&&P.path.length){const[a,b]=P.path[0],d=Math.hypot(a-S.x,b-S.y);if(d<3)P.path.shift();else{const s=Math.min(sp,d/dt);vx=(a-S.x)/d*s;vy=(b-S.y)/d*s}}
 const go=Math.hypot(vx,vy)>4;if(go){const ox=S.x,oy=S.y;moveBody(S,vx*dt,vy*dt,man?5:2);if(P.path&&Math.hypot(S.x-ox,S.y-oy)<.05){P.path=null}if(Math.abs(vx)>Math.abs(vy)*.8){P.dir=2;P.flip=vx<0}else P.dir=vy<0?1:0;P.wk=(P.wk||0)+dt*(sp/11);P.fr=[1,0,2,0][Math.floor(P.wk)%4];
  // 잠긴 지역 경계
  lockT-=dt;const nx=Math.floor((S.x+Math.sign(vx)*14)/TS),ny=Math.floor((S.y+Math.sign(vy)*14)/TS),rg=regAt(nx,ny);if(nx>0&&ny>0&&nx<MW-1&&ny<MH-1&&!S.reg[rg]&&lockT<0){lockT=5;toast(REG[rg].n+' · 개척 비용 '+fmt(REG[rg].c)+' 골드. 지도에서 개척하세요.')}}else P.fr=0;
 if((keys[' ']||keys.e||held)&&!fish){const t=nearest();if(t)doAct(t)}
 if(fish){if(fish.ph=='wait'){if((fish.t-=dt)<0){fish.ph='bite';fish.t=1.3;sfx('up')}}else if(fish.ph=='bite'){if((fish.t-=dt)<0){fish=null;toast('놓쳤어요. 느낌표가 뜨면 바로 누르세요.')}}else{fish.pos+=fish.dir*fish.v*dt;if(fish.pos>1){fish.pos=1;fish.dir=-1}if(fish.pos<0){fish.pos=0;fish.dir=1}if((fish.t-=dt)<0)fish=null}}
 // 작물
 const rain=weather=='비';for(let i=0;i<S.rows*12;i++){const p=S.plots[i];if(p&&p.g<1){if(rain||S.ups.spr)p.w=1;const c=CROPS.find(c=>c.id==p.c);p.g=Math.min(1,p.g+dt/c.g*(p.w?1:.4)*growMul(c))}else if(p&&S.ups.bot&&R()<dt*.7&&count()<cap()){const cr=p.c;farm(i);const c=CROPS.find(c=>c.id==cr);if(!S.plots[i]&&S.money>=c.seed){S.money-=c.seed;S.plots[i]={c:cr,g:0,w:1};st('plant')}}}
 NODEL.forEach(n=>{if(n.sh>0)n.sh-=dt;if(n.dead&&(n.dead-=dt)<=0){if(Math.hypot(n.x*TS+8-S.x,n.y*TS+8-S.y)<18)n.dead=1;else{n.dead=0;n.hp=n.mx}}});
 // 동물
 for(const m of mobs){const M=MOBS[m.k],dx=S.x-m.x,dy=S.y-m.y,d=Math.hypot(dx,dy)||1;m.hit-=dt;m.cd-=dt;if(d>420)continue;if(m.ag>0)m.ag-=dt;if(M[3]=='a'&&d<85&&S.hp>0)m.ag=Math.max(m.ag,1.5);m.t-=dt;
  if(m.ag>0&&M[3]!='f'){const s=M[4]*(d<14?0:1.15);m.vx=dx/d*s;m.vy=dy/d*s;if(d<20+(M[6]?10:0)&&m.cd<0){m.cd=1.1;if(P.inv<0){S.hp-=M[2]*(.85+R()*.3);P.inv=.5;float('-'+Math.round(M[2]),S.x,S.y-26,'#ff5a6a');sfx('hurt');shake=.2;if(S.hp<=0)faint()}}}
  else if(M[3]=='f'&&(m.ag>0||d<42)){m.vx=-dx/d*M[4]*1.05;m.vy=-dy/d*M[4]*1.05;if(m.ag<=0)m.ag=.6}else if(m.t<0){m.t=1+R()*3;const a=R()*7,s=R()<.5?0:M[4]*.35;m.vx=Math.cos(a)*s;m.vy=Math.sin(a)*s}
  const nx=m.x+m.vx*dt;if(regAt(Math.floor(nx/TS),Math.floor((m.y+m.vy*dt)/TS))==m.r){if(!moveBody(m,m.vx*dt,m.vy*dt,5))m.t=0}else{m.vx*=-1;m.vy*=-1}if(Math.abs(m.vx)>2)m.fl=m.vx<0;m.an=(m.an||0)+dt*(Math.hypot(m.vx,m.vy)>3?7:2)}
 shots=shots.filter(s=>{s.l-=dt;const d=Math.hypot(s.m.x-s.x,s.m.y-8-s.y);if(d<9){if(mobs.includes(s.m))hitMob(s.m,power('bow')*(.9+R()*.2));return false}s.a=Math.atan2(s.m.y-8-s.y,s.m.x-s.x);s.x+=Math.cos(s.a)*300*dt;s.y+=Math.sin(s.a)*300*dt;return s.l>0});
 cows.forEach(c=>{c.t-=dt;if(c.t<0){c.t=1+R()*4;const a=R()*7,s=R()<.6||c.k=='bee'?0:10;c.vx=Math.cos(a)*s;c.vy=Math.sin(a)*s}c.x=clamp(c.x+c.vx*dt,63*TS,81*TS);c.y=clamp(c.y+c.vy*dt,71*TS,84*TS);if(c.vx)c.fl=c.vx<0;c.an=(c.an||0)+dt*(c.vx?6:1.5)});
 folk.forEach(f=>{f.t-=dt;if(f.t<0){f.t=2+R()*6;f.d=[-1,0,1][ri(3)]}if(f.w){f.x=clamp(f.x+f.d*f.s*dt,f.hx-30,f.hx+60)}else f.x=clamp(f.x+f.d*f.s*dt,43*TS,83*TS)});
 fx=fx.filter(p=>{p.l-=dt;p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.l>0});floats=floats.filter(f=>{f.l-=dt;f.y-=16*dt;return f.l>0});
 S.hp=Math.min(maxhp(),S.hp+maxhp()*.015*dt)}
let shake=0;
function faint(){const l=Math.floor(S.money*.03);S.money-=l;S.hp=maxhp();S.x=63*TS;S.y=42*TS;P.tgt=P.path=null;fish=null;mobs.forEach(m=>m.ag=0);toast('기절해서 마을로 옮겨졌어요.'+(l?' 치료비 '+fmt(l)+' 골드.':''));sfx('no')}
function setTgt(t){P.tgt=t;P.path=null;P.rp=0;P.stk=0}
function newOrder(){const s=Object.keys(S.seen).filter(i=>I[i]);const k=s.length?s[ri(s.length)]:'wheat',q=3+ri(8);return{it:k,q,g:Math.ceil(price(k)*q*1.9+20),t:0}}
// 1초 틱
function tick(dt=1){earn(bizInc()*dt);for(const k in WORK){const a=wRate(k)*dt;let n=Math.floor(a)+(R()<a%1?1:0);if(n>12){if(S.set.ws){earn(wAvg(k)*n);n=0}else n=12}while(n-->0){const it=wPick(k);if(S.set.ws){earn(price(it));S.seen[it]=1}else if(count()<cap())give(it,1)}}
 for(const r of RANCH){const o=S.ranch[r.id];if(o&&o.p<o.n*12)o.p=Math.min(o.n*12,o.p+o.n*dt/r.t*(S.ups.feed?1.6:1));if(o&&S.ups.milk&&o.p>=1){const q=Math.min(Math.floor(o.p),cap()-count());if(q>0){o.p-=q;give(r.it,q);st('collect',q);xp('ranch',I[r.it].p)}}}
 S.jobs.slice(0,S.slots).forEach(j=>{j.t-=dt});for(const j of S.jobs.filter(j=>j.t<=0)){const r=RECIPES.find(r=>r.id==j.r);S.inv[r.id]=(S.inv[r.id]||0)+j.n;if(!S.seen[r.id]){S.seen[r.id]=1}st('craft',j.n);for(let i=0;i<Math.min(j.n,20);i++)xp('craft',r.p);toast(r.n+' '+j.n+'개 완성!',r.id);sfx('pop')}S.jobs=S.jobs.filter(j=>j.t>0);
 autoSell();
 while(S.orders.length<3)S.orders.push(newOrder());
 const d=Math.floor(S.time/300);if(d!=S.day){const f=S.day>=0;S.day=d;for(const k in CATS)S.mkt[k]=Math.round(clamp((S.mkt[k]||1)*.5+.5+(R()-.5)*.7,.65,1.6)*100)/100;if(f)toast(`${Math.floor(d%4)+1}일차 아침, ${SEAS[season()]}. 시세가 바뀌었어요.`);drawGround()}
 S.sp=S.sp.map((p,i)=>{const b=STOCKS[i];const g=(R()+R()+R()-1.5)/1.5;return clamp(p*(1+g*b[2])+(b[1]-p)*.012,b[1]*.25,b[1]*4)});hist.forEach((h,i)=>{h.push(S.sp[i]);if(h.length>60)h.shift()});
 if((wT-=dt)<0){wT=60+R()*90;const r=R();weather=season()==3?(r<.45?'눈':'맑음'):r<.3?'비':r<.45?'흐림':'맑음'}
 if(S.buff&&(S.buff.t-=dt)<=0)S.buff=null;
 if((evT-=dt)<0){evT=130+R()*120;if(R()<.4){const i=regAt(Math.floor(S.x/TS),Math.floor(S.y/TS));let p;for(let t=0;t<30;t++){const x=Math.floor(S.x/TS)+ri(17)-8,y=Math.floor(S.y/TS)+ri(13)-6;if(!solid(x,y)&&regAt(x,y)==i){p=[x*TS+8,y*TS+8];break}}if(p&&chests.length<2){chests.push({x:p[0],y:p[1]});toast('근처에 보물 상자가 떨어졌어요!');sfx('up')}}else{const e=EVENTS[ri(EVENTS.length)];S.buff={k:e[0],t:75,n:e[1]};toast(e[1]+'! 75초 동안 '+e[2],null,1);sfx('up')}}
 ACH.forEach(a=>{const l=S.ach[a[0]]||0;if(l<a[2].length&&cnt(a[0])>=a[2][l]){S.ach[a[0]]=l+1;toast('업적 달성: '+a[1]+' '+(l+1)+'단계 (모든 수익 +2%)',null,1);sfx('up')}});
 if(R()<.5||mobs.length<8)spawnMobs()}
const hist=STOCKS.map(s=>[s[1]]);
function claimQ(){const q=Q[S.q];if(!q||cnt(q[1])<q[2])return;S.q++;earn(q[3]);toast('퀘스트 보상 +'+fmt(q[3])+' 골드','coin',1);sfx('up')}
const GO={field:[51,72],market:[45,39],forest:[24,46],smith:[51,39],biz:[68,39],hall:[57,39],beach:[104,70],craft:[80,39],ranch:[51,46],work:[45,46],mine:[63,18],swamp:[21,72],snow:[21,18],desert:[104,18],volcano:[104,48]};

// 저장
function offline(){const cur=Date.now(),s=clamp((cur-S.last)/1000,0,(8+perk('sleep')*4)*3600);S.last=cur;if(s<60)return null;const g=(bizInc()+wInc())*s*.5;earn(g);S.jobs.forEach(j=>j.t-=s);for(let i=0;i<S.rows*12;i++){const p=S.plots[i];if(p&&p.g<1){const c=CROPS.find(c=>c.id==p.c);p.g=Math.min(1,p.g+s/c.g*(p.w?1:.4))}}RANCH.forEach(r=>{const o=S.ranch[r.id];if(o)o.p=Math.min(o.n*12,o.p+o.n*s/r.t)});return{s,g}}
let cloud=null,acct=null,slot=SAVEK;
function save(){S.last=Date.now();try{localStorage.setItem(slot,JSON.stringify(S))}catch(e){}}
function cloudSave(){if(acct)return acctSave();if(cloud&&cloud.ok&&!cloud.busy&&S.play>30){cloud.busy=1;cloud.doc.set({d:JSON.stringify(S),play:S.play,all:S.all}).catch(()=>{}).finally(()=>cloud.busy=0)}}
function load(){try{const r=localStorage.getItem(slot);if(r){S=merge(JSON.parse(r));return true}}catch(e){}return false}
const toCode=()=>btoa(unescape(encodeURIComponent(JSON.stringify(S))));
const fromCode=t=>merge(JSON.parse(decodeURIComponent(escape(atob(t.trim())))));

// 소리
let AC=null,mus=null,lastS={};
function tone(f,d,ty='square',v=.05,sl=0,w=0){if(!AC)return;const t=AC.currentTime+w,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*sl),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
function sfx(k){if(!AC||!S.set.sfx)return;const n=performance.now();if(n-(lastS[k]||0)<60)return;lastS[k]=n;({bow:()=>tone(700,.08,'triangle',.06,.5),hit:()=>tone(180,.08,'square',.04,.6),chop:()=>tone(150,.07,'square',.06,.6),mine:()=>{tone(900,.05,'square',.03,.7);tone(200,.06,'square',.04)},pop:()=>tone(420,.1,'square',.045,1.8),soft:()=>tone(300,.07,'triangle',.07,1.2),water:()=>tone(900,.12,'sine',.05,.4),buy:()=>{tone(660,.07);tone(990,.12,'square',.045,0,.07)},sell:()=>{[784,988,1319].forEach((f,i)=>tone(f,.09,'square',.04,0,i*.06))},up:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.12,'square',.04,0,i*.07))},no:()=>tone(160,.15,'square',.05,.7),hurt:()=>tone(240,.18,'sawtooth',.06,.4)})[k]?.()}
let mi=0;const MEL=[[0,4,7,9,7,4,2,-1],[0,2,4,7,4,2,0,-1],[-3,0,4,5,4,0,2,-1],[2,4,7,11,9,7,4,-1]],BAS=[0,-3,-7,-5];
function musTick(){if(!AC||!S.set.mus||document.hidden)return;const bar=Math.floor(mi/8)%4,i=mi%8,v=MEL[(bar+Math.floor(mi/32))%4][i];if(v!=-1)tone(392*2**(v/12),.3,'triangle',.022);if(i%4==0)tone(98*2**(BAS[bar]/12),.5,'triangle',.05);if(i%4==2)tone(196*2**((BAS[bar]+7)/12),.18,'square',.007);mi++}
