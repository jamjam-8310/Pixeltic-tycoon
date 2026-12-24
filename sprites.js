// ===== 도트 그래픽: 전부 코드로 찍어냄 =====
const OL='#2a1733';
function shadeHex(c,f){const n=parseInt(c.length==4?c.slice(1).replace(/./g,'$&$&'):c.slice(1),16);const g=v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)));return`rgb(${g(n>>16)},${g(n>>8&255)},${g(n&255)})`}
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function mk(w,h,f,o={}){const c=cv(w,h),x=c.getContext('2d',{willReadFrequently:true});
 const p={x,r(a,b,w,h,col){x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))},
  e(cx,cy,rx,ry,col){x.fillStyle=col;for(let y=Math.floor(cy-ry);y<=cy+ry;y++){const d=1-((y+.5-cy)/ry)**2;if(d<=0)continue;const s=Math.sqrt(d)*rx,a=Math.round(cx-s),b=Math.round(cx+s);if(b>a)x.fillRect(a,y,b-a,1)}},
  c(cx,cy,r,col){p.e(cx,cy,r,r,col)},
  l(a,b,c2,d,col,t=1){x.fillStyle=col;const n=Math.ceil(Math.max(Math.abs(c2-a),Math.abs(d-b)))||1;for(let i=0;i<=n;i++)x.fillRect(Math.round(a+(c2-a)*i/n),Math.round(b+(d-b)*i/n),t,t)}};
 f(p);
 if(o.raw)return c;
 const im=x.getImageData(0,0,w,h),d=im.data,src=new Uint8ClampedArray(d),A=(i,j)=>i<0||j<0||i>=w||j>=h?0:src[(j*w+i)*4+3];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;
  if(src[k+3]){let m=1;if(!A(i,j+1)||!A(i+1,j))m=.78;else if(!A(i,j-1)||!A(i-1,j))m=1.16;for(let q=0;q<3;q++)d[k+q]=src[k+q]*m}
  else if(!o.noOl&&(A(i-1,j)||A(i+1,j)||A(i,j-1)||A(i,j+1))){d[k]=42;d[k+1]=23;d[k+2]=51;d[k+3]=255}}
 x.putImageData(im,0,0);return c}

const ICON={
grain:(p,a,b)=>{p.r(7,9,2,6,b);p.e(8,6,4,5,a);for(const y of[3,6,9]){p.l(5,y-1,7,y+1,b);p.l(10,y-1,8,y+1,b)}p.l(8,12,12,10,b)},
root:(p,a,b)=>{p.l(8,5,5,1,b);p.l(8,5,11,1,b);p.l(8,4,8,1,b);p.r(5,5,6,3,a);p.r(6,8,4,3,a);p.r(7,11,2,3,a)},
round:(p,a,b)=>{p.c(8,9,5.5,a);p.r(5,6,2,2,shadeHex(a,.5));p.r(7,2,2,3,b);p.r(9,2,3,2,b)},
leaf:(p,a,b)=>{p.c(8,8,6,b);p.c(8,8,4.5,a);p.l(8,4,8,12,shadeHex(a,.5));p.l(8,8,5,6,shadeHex(a,.5));p.l(8,8,11,6,shadeHex(a,.5))},
corn:(p,a,b)=>{p.e(8,7,3.5,6,a);for(let y=3;y<11;y+=2)p.r(6,y,4,1,shadeHex(a,-.18));p.l(4,8,7,14,b,2);p.l(11,8,8,14,b,2)},
berry:(p,a,b)=>{p.c(8,8,4.5,a);p.r(6,11,4,2,a);p.r(7,13,2,1,a);p.r(5,3,6,2,b);p.r(6,7,1,1,'#ffe9a0');p.r(9,8,1,1,'#ffe9a0');p.r(7,10,1,1,'#ffe9a0')},
grape:(p,a,b)=>{for(const[x,y]of[[5,6],[8,6],[11,6],[6.5,9],[9.5,9],[8,12]]){p.c(x,y,2.1,a);p.r(x-1,y-1,1,1,shadeHex(a,.5))}p.r(7,1,2,3,b);p.r(9,2,3,2,b)},
melon:(p,a,b)=>{p.e(8,9,6.5,5.2,a);p.l(8,4,8,13,b);p.l(4,6,4,12,b);p.l(12,6,12,12,b);p.r(7,2,2,2,'#5a8a3a')},
pineapple:(p,a,b)=>{p.e(8,10,4,5,a);p.l(5,8,10,13,shadeHex(a,-.25));p.l(11,8,6,13,shadeHex(a,-.25));p.l(8,5,5,1,b);p.l(8,5,11,1,b);p.r(7,1,2,5,b)},
log:(p,a,b)=>{p.r(2,6,10,6,a);p.r(3,8,7,1,shadeHex(a,-.25));p.e(12,9,2.5,3.6,b);p.r(11,8,2,2,shadeHex(b,-.25))},
ore:(p,a,b)=>{p.c(8,9,5.6,a);p.r(3,11,11,3,a);p.r(5,6,3,2,b);p.r(9,8,3,3,b);p.r(5,11,2,2,b)},
gem:(p,a,b)=>{p.r(4,4,8,2,b);for(let i=0;i<7;i++)p.r(2+i,6+i,12-i*2,1,a);p.r(5,6,2,3,b)},
idol:(p,a,b)=>{p.r(5,2,6,6,a);p.r(4,8,8,4,a);p.r(3,12,10,2,b);p.r(6,4,1,2,b);p.r(9,4,1,2,b);p.r(7,9,2,2,b)},
fish:(p,a,b)=>{p.e(7,8,5.5,3.6,a);p.e(7,10,4,1.6,b);p.l(12,8,14,5,a,2);p.l(12,8,14,10,a,2);p.r(6,3,3,2,a);p.r(4,7,1,1,'#1a1020')},
eel:(p,a,b)=>{p.l(2,5,6,5,a,3);p.l(6,5,9,9,a,3);p.l(9,10,13,10,a,3);p.l(3,7,6,7,b);p.r(3,6,1,1,'#1a1020')},
squid:(p,a,b)=>{p.e(8,5,3.5,4.5,a);p.r(5,8,6,3,a);for(const x of[5,7,9])p.r(x,11,1,3,b);p.r(6,8,1,1,'#1a1020');p.r(9,8,1,1,'#1a1020')},
meat:(p,a,b)=>{p.e(7,7,5,4.6,a);p.r(5,5,3,2,shadeHex(a,.35));p.l(10,10,13,13,b,2);p.r(12,12,3,1,b)},
hide:(p,a,b)=>{p.r(4,4,8,9,a);p.r(2,3,3,3,a);p.r(11,3,3,3,a);p.r(2,11,3,3,a);p.r(11,11,3,3,a);p.r(6,6,4,5,b)},
horn:(p,a,b)=>{p.l(4,13,6,8,a,3);p.l(6,8,11,3,a,2);p.r(3,12,4,2,b)},
jelly:(p,a,b)=>{p.e(8,9,5.5,4.5,a);p.r(5,7,2,2,b)},wing:(p,a,b)=>{p.l(2,4,13,4,b,2);for(let i=0;i<4;i++)p.r(3+i*3,5,2,8-i*2,a);p.r(3,5,9,3,a)},
core:(p,a,b)=>{p.c(8,8,6,b);p.c(8,8,3.6,a);p.r(6,6,2,2,'#fff')},scale:(p,a,b)=>{p.e(8,6,5.5,4,a);p.e(8,10,3.5,4,a);p.l(8,4,8,12,b);p.r(5,4,2,2,shadeHex(a,.5))},
egg:(p,a,b)=>{p.e(8,9,4.4,5.4,a);p.r(6,10,1,1,b);p.r(9,7,1,1,b);p.r(9,11,1,1,b)},cloth:(p,a,b)=>{p.c(5,7,3,a);p.c(10,6,3.4,a);p.c(8,10,4,a);p.r(6,8,4,1,b);p.r(9,5,2,1,b)},
bottle:(p,a,b)=>{p.r(6,2,4,2,'#c98a5a');p.r(6,4,4,3,b);p.r(4,7,8,7,a);p.r(5,8,2,4,b)},jar:(p,a,b)=>{p.r(4,3,8,2,'#c98a5a');p.r(3,5,10,9,a);p.r(5,8,6,3,b)},
mush:(p,a,b)=>{p.c(8,9,5,a);p.r(5,7,2,2,b);p.r(9,10,2,2,b)},box:(p,a,b)=>{p.r(2,4,12,3,a);p.r(2,8,12,3,a);p.r(2,12,12,2,a);p.r(4,5,3,1,b);p.r(9,9,3,1,b)},
sack:(p,a,b)=>{p.e(8,10,5,4.6,a);p.r(6,3,4,3,a);p.r(5,5,6,1,b);p.r(6,9,4,2,b)},bread:(p,a,b)=>{p.e(8,8,6.4,4.4,a);p.r(3,9,10,3,a);p.l(5,5,6,8,b);p.l(8,5,9,8,b);p.l(11,5,11,8,b)},
plate:(p,a,b)=>{p.e(8,10,7,3.6,'#eef0f8');p.e(8,8,5,3.4,a);p.r(6,7,2,2,b);p.r(9,8,2,1,b)},ingot:(p,a,b)=>{p.r(4,6,8,2,b);p.r(3,8,10,4,a)},
cheese:(p,a,b)=>{p.r(2,8,12,5,a);p.r(5,6,9,2,a);p.r(4,9,2,2,b);p.r(9,10,3,2,b)},ring:(p,a,b)=>{p.c(8,10,4.6,a);p.x.clearRect(6,8,4,4);p.r(6,2,4,4,b)},
can:(p,a,b)=>{p.r(3,4,10,9,a);p.r(3,6,10,5,b);p.r(6,7,4,3,'#fff')},bag:(p,a,b)=>{p.r(5,2,6,1,a);p.r(5,3,1,3,a);p.r(10,3,1,3,a);p.r(2,6,12,7,a);p.r(7,8,2,2,b)},
cup:(p,a,b)=>{p.r(3,5,8,8,b);p.r(4,5,6,2,a);p.r(11,7,2,4,b)},crown:(p,a,b)=>{p.r(3,9,10,4,a);p.r(3,4,2,5,a);p.r(11,4,2,5,a);p.r(7,3,2,6,a);p.r(7,10,2,2,b);p.r(4,10,1,1,b);p.r(11,10,1,1,b)},
blade:(p,a,b)=>{p.l(5,10,12,2,a,2);p.l(3,8,7,12,b,2);p.l(2,13,4,11,'#8a5a3a',2)},cake:(p,a,b)=>{p.r(3,8,10,5,'#fff');p.r(3,7,10,3,a);p.r(3,11,10,1,a);p.r(7,3,2,4,b)},
armor:(p,a,b)=>{p.r(3,3,10,3,a);p.r(4,6,8,7,a);p.r(7,4,2,8,b)},star:(p,a='#ffc928',b='#fff3a8')=>{p.r(7,1,2,3,a);p.r(6,4,4,2,a);p.r(1,6,14,2,a);p.r(3,8,10,2,a);p.r(3,10,4,3,a);p.r(9,10,4,3,a);p.r(6,6,2,2,b)},
coin:(p)=>{p.c(8,8,6.4,'#ffc928');p.c(8,8,4.4,'#ffe27a');p.r(7,5,2,6,'#e09a10')},
bow:(p,a)=>{p.l(4,2,10,5,a,2);p.l(10,5,10,10,a,2);p.l(10,10,4,14,a,2);p.l(4,3,4,14,'#fff');p.l(3,8,13,8,'#8a5a3a')},
axe:(p,a)=>{p.l(4,14,10,3,'#8a5a3a',2);p.r(9,2,5,6,a);p.r(8,3,2,3,a)},pick:(p,a)=>{p.l(4,14,9,5,'#8a5a3a',2);p.l(4,3,10,3,a,2);p.l(10,3,13,8,a,2)},
rod:(p,a)=>{p.l(3,14,12,2,a,2);p.l(13,3,13,10,'#fff');p.r(12,10,2,2,'#e8433f')},hoe:(p,a)=>{p.l(4,14,10,3,'#8a5a3a',2);p.r(8,2,6,2,a);p.r(12,4,2,4,a)},
boots:(p,a)=>{p.r(5,3,5,8,a);p.r(5,10,9,3,a);p.r(4,13,10,1,'#5a3a2a')},pack:(p,a)=>{p.r(4,4,8,10,a);p.r(6,2,4,2,a);p.r(5,8,6,4,shadeHex(a,-.25));p.r(7,9,2,1,'#ffd23f')},
heart:(p)=>{p.c(5,6,3.2,'#ff4d6d');p.c(11,6,3.2,'#ff4d6d');for(let i=0;i<6;i++)p.r(3+i,7+i,10-i*2,1,'#ff4d6d')},
house:(p)=>{for(let i=0;i<6;i++)p.r(7-i,2+i,2+i*2,1,'#e8505b');p.r(3,8,10,6,'#ffe9cf');p.r(7,10,3,4,'#8a5a3a')},
person:(p)=>{p.c(8,5,3.4,'#ffcfa0');p.r(4,1,8,3,'#f2c14e');p.r(4,9,8,5,'#1fa189')},
map:(p)=>{p.r(2,3,12,10,'#ffe3a8');p.r(3,4,4,3,'#6fc04f');p.r(9,8,4,4,'#4fa8e0');p.l(4,11,9,5,'#e8505b')},
scroll:(p)=>{p.r(4,3,8,10,'#fff3d0');p.r(3,2,10,2,'#d9a066');p.r(3,12,10,2,'#d9a066');p.r(6,6,4,1,OL);p.r(6,8,4,1,OL)},
book:(p)=>{p.r(3,2,10,12,'#3f7fb5');p.r(5,2,8,11,'#5a9fe0');p.r(7,5,4,2,'#fff')},gear:(p)=>{p.r(7,1,2,14,'#9aa0ad');p.r(1,7,14,2,'#9aa0ad');p.c(8,8,5,'#9aa0ad');p.c(8,8,2,'#4a4658')},
chart:(p)=>{p.r(2,9,3,5,'#e8505b');p.r(6,6,3,8,'#ffc928');p.r(10,2,3,12,'#1fa189')},anvil:(p)=>{p.r(2,4,12,3,'#8a90a4');p.r(5,7,6,3,'#6d7280');p.r(4,10,8,3,'#8a90a4')},
paw:(p)=>{p.e(8,11,4,3,'#ff8ab0');p.c(4,6,1.7,'#ff8ab0');p.c(8,4,1.7,'#ff8ab0');p.c(12,6,1.7,'#ff8ab0')}};
const _ic={},_url={};
function icon(id,c1,c2){const k=id+(c1||'');if(!_ic[k]){const it=I[id];_ic[k]=mk(16,16,p=>it?ICON[it.ic](p,it.a,it.b):ICON[id](p,c1||undefined,c2))}return _ic[k]}
function url(id,c1){const k=id+(c1||'');return _url[k]||(_url[k]=icon(id,c1).toDataURL())}
function mobUrl(k){return _url['m_'+k]||(_url['m_'+k]=mobSpr(k,0).toDataURL())}

// 사람
const _pp={};
function person(o,dir,fr){const k=o.k+dir+fr;return _pp[k]||(_pp[k]=mk(18,24,p=>{const s='#ffcfa0',y=fr?1:0;
 p.r(6,18,3,fr==1?2:4,o.leg);p.r(10,18,3,fr==2?2:4,o.leg);
 p.r(5,12+y,9,6,o.body);if(o.strap&&dir!=1){p.r(6,12+y,1,3,o.strap);p.r(12,12+y,1,3,o.strap);p.r(6,14+y,7,4,o.strap)}
 if(dir==2)p.r(9,13+y,2,4,s);else{p.r(4,13+y,2,4,o.body);p.r(13,13+y,2,4,o.body);p.r(4,16+y,2,1,s);p.r(13,16+y,2,1,s)}
 p.r(5,4+y,9,8,s);p.r(5,4+y,9,2,o.hair);
 if(dir==0){p.r(7,8+y,1,2,OL);p.r(11,8+y,1,2,OL);p.r(6,10+y,1,1,'#ff9a90');p.r(12,10+y,1,1,'#ff9a90');p.r(5,5+y,1,4,o.hair);p.r(13,5+y,1,4,o.hair)}
 if(dir==1)p.r(5,4+y,9,7,o.hair);
 if(dir==2){p.r(11,8+y,1,2,OL);p.r(5,5+y,3,6,o.hair)}
 if(o.hat){p.r(2,4+y,15,2,o.hat);p.r(6,1+y,7,3,o.hat);p.r(6,3+y,7,1,o.band)}}))}
const HERO={k:'hero',body:'#fff3e0',leg:'#3f5fa8',strap:'#3f5fa8',hair:'#6a3a28',hat:'#ffd060',band:'#e8505b'};
const FOLK=[['#e8505b','#5a3a2a'],['#1fa189','#2a1a2a'],['#8a4fc0','#c98a3a'],['#f0a040','#3a2a4a'],['#3f7fb5','#8a4a2a'],['#ff8ab0','#4a2a1a']].map((c,i)=>({k:'f'+i,body:c[0],leg:'#5a4a6a',hair:c[1]}));
const WFOLK=Object.fromEntries(Object.entries(WORK).map(([k,v])=>[k,{k:'w'+k,body:v[2],leg:'#4a4058',hair:'#5a3a2a',hat:v[2],band:'#fff'}]));

// 네발짐승
function quad(k,c,c2,o={}){return fr=>mk(24*k,21*k,p=>{const r=(a,b,w,h,col)=>p.r(a*k,b*k,w*k,h*k,col),L=o.leg||shadeHex2(c,-.25),f=fr?1:0;
 r(5,15,2,4-f,L);r(9,15,2,3+f,L);r(13,15,2,4-f,L);r(16,15,2,3+f,L);
 p.e(11*k,12*k,7.4*k,4.6*k,c);p.e(11*k,14*k,5.5*k,2.2*k,c2);
 if(o.stripe)for(let i=0;i<3;i++)r(7+i*3,8,1,5,o.stripe);if(o.spot){r(7,9,3,3,o.spot);r(12,11,3,2,o.spot)}
 if(o.fluff){p.c(6*k,10*k,3.4*k,c);p.c(10*k,8.6*k,3.6*k,c);p.c(14*k,9.6*k,3.4*k,c)}
 if(o.neck)r(16,4,3,8,c);const hy=o.neck?1:5;
 r(15,hy,7,7,o.face||c);r(20,hy+4,3,2.5,o.sn||c2);r(22,hy+4,1,1,OL);r(19,hy+2,1,2,OL);
 if(o.ear=='long'){r(16,hy-5,2,6,c);r(19,hy-5,2,6,c);r(19.4,hy-4,1,4,'#ffb0b8')}else if(o.ear=='pt'){r(15,hy-3,2,3,c);r(19,hy-3,2,3,c)}else r(14.6,hy-1,3,2.4,L);
 if(o.horn){p.l(17*k,hy*k,15*k,(hy-4)*k,o.horn,Math.ceil(k));p.l(15*k,(hy-3)*k,13*k,(hy-4)*k,o.horn,Math.ceil(k));p.l(20*k,hy*k,21*k,(hy-4)*k,o.horn,Math.ceil(k))}
 if(o.uni){r(19,hy-3,1,3,'#ffd23f');r(14,hy,2,6,'#ff8ad8');r(2,9,3,6,'#8ae8ff')}
 if(o.tusk){r(20,hy+6,2,1,'#fff');r(22,hy+4,1,3,'#fff')}if(o.trunk){r(21,hy+4,2,9,c);r(19,hy+7,4,1.4,'#fff')}
 if(o.tail=='big'){p.e(3*k,10*k,3*k,2.4*k,c);r(0,9,2,2,'#fff')}else if(o.tail=='puff')p.c(3.6*k,11*k,1.8*k,'#fff');else p.l(4*k,10*k,2*k,13*k,L,Math.ceil(k))})}
function shadeHex2(c,f){const m=shadeHex(c,f).match(/\d+/g);return'#'+m.map(v=>(+v).toString(16).padStart(2,'0')).join('')}
const golem=(a,b,eye,s=1)=>fr=>mk(30*s,32*s,p=>{const r=(x,y,w,h,c)=>p.r(x*s,y*s,w*s,h*s,c),f=fr?1:0;r(8,24,5,6-f,b);r(17,24,5,5+f,b);r(6,10,18,15,a);r(2,12+f,5,12,b);r(23,13-f,5,12,b);r(9,3,12,8,a);r(11,6,3,2,eye);r(17,6,3,2,eye);r(9,14,4,3,b);r(16,18,5,3,b)});
const bird=(c,beak,comb)=>fr=>mk(16,16,p=>{p.r(6,12,1,fr?2:3,beak);p.r(9,12,1,fr?3:2,beak);p.e(7,9,5,3.8,c);p.r(1,5,2,4,c);p.c(11,5,2.8,c);p.r(13,5,2,2,beak);p.r(11,4,1,1,OL);if(comb)p.r(10,1,3,2,comb);p.e(6,9,2.4,1.8,shadeHex(c,-.12))});
const MS={
rabbit:quad(.75,'#d9b08a','#fff0e0',{ear:'long',tail:'puff'}),deer:quad(1.15,'#c98a50','#ffe6c8',{horn:'#8a5a3a',spot:'#ffe6c8',tail:'puff'}),fox:quad(.9,'#f08a3c','#fff0e0',{ear:'pt',tail:'big'}),boar:quad(1.1,'#7a5a4a','#a8806a',{tusk:1,ear:'pt'}),bear:quad(1.7,'#7a4a2f','#b07a50',{}),
wolf:quad(1.15,'#8a96aa','#e6eef8',{ear:'pt',tail:'big'}),mammoth:quad(2.2,'#8a5a40','#6a4230',{trunk:1,fluff:1}),lizard:quad(1.3,'#e0a84a','#ffe0a0',{stripe:'#a86a2a'}),croc:quad(1.4,'#3f7a4a','#a8c87a',{stripe:'#2a5a38',sn:'#5a9a5a'}),salam:quad(1.3,'#e8502a','#ffc04a',{stripe:'#ffd84d'}),
sheep:quad(1,'#fbf6f0','#fff',{fluff:1,face:'#4a4058',sn:'#6a5a78',leg:'#4a4058'}),cow:quad(1.25,'#ffffff','#ffd9e0',{spot:'#4a4058',sn:'#ffb0c0'}),pig:quad(1,'#ffa8b8','#ffc8d0',{ear:'pt',sn:'#ff88a0'}),alpaca:quad(1.1,'#f0d9b5','#fff0d9',{neck:1,fluff:1,ear:'pt'}),unicorn:quad(1.25,'#ffffff','#ffe6f4',{uni:1,ear:'pt'}),
puppy:quad(.75,'#d99a5a','#fff0e0',{tail:'big'}),kitten:quad(.7,'#f0a050','#fff',{ear:'pt',stripe:'#c8702a'}),mole:quad(.7,'#6a5a6a','#ffb0b8',{}),beaver:quad(.75,'#8a5a3a','#c98a5a',{tail:'big'}),bunny:quad(.7,'#fff','#ffe0ea',{ear:'long',tail:'puff'}),panda:quad(.95,'#ffffff','#fff',{leg:'#2a2030',spot:'#2a2030'}),
slime:fr=>mk(20,18,p=>{const f=fr?1:0;p.e(10,11+f,8,6-f,'#5fd06a');p.r(3,12,14,4,'#5fd06a');p.r(6,7+f,3,2,'#c8ffc0');p.r(7,11,1,2,OL);p.r(12,11,1,2,OL)}),
bat:fr=>mk(26,18,p=>{const y=fr?4:8;p.e(5,y,4.5,3,'#6a4a8a');p.e(20,y,4.5,3,'#6a4a8a');p.c(12.5,9,4.4,'#8a60b0');p.r(9,2,2,4,'#8a60b0');p.r(14,2,2,4,'#8a60b0');p.r(11,8,1,2,'#ffd23f');p.r(14,8,1,2,'#ffd23f')}),
golem:golem('#9aa0ad','#6d7280','#5ad0e0'),magmag:golem('#5a3038','#ff6a2a','#ffe14d',1.15),yeti:golem('#e6f2ff','#b8d4f0','#e8505b',1.1),
crab:fr=>mk(24,18,p=>{const f=fr?1:0;p.e(12,11,7,4.4,'#ff6a4a');for(const x of[5,8,15,18])p.r(x,14,1,3-f,'#c8402a');p.c(3.5,6+f,2.8,'#ff6a4a');p.c(20.5,6-f+1,2.8,'#ff6a4a');p.r(9,5,1,3,'#ff6a4a');p.r(14,5,1,3,'#ff6a4a');p.r(9,4,1,2,OL);p.r(14,4,1,2,OL)}),
octo:fr=>mk(44,42,p=>{p.e(22,15,13,13,'#c04a7a');for(let i=0;i<6;i++)p.r(7+i*5,24,4,12+((i+fr)%2)*4,'#a03a68');p.r(8,20,28,8,'#c04a7a');p.r(15,17,4,5,'#fff');p.r(25,17,4,5,'#fff');p.r(17,19,2,3,OL);p.r(27,19,2,3,OL);p.r(14,7,4,3,'#ff90b8')}),
frog:fr=>mk(20,16,p=>{const f=fr?1:0;p.e(10,10,7.5,4.4,'#6ad04a');p.c(6,5,2.4,'#6ad04a');p.c(14,5,2.4,'#6ad04a');p.r(6,4,1,2,OL);p.r(14,4,1,2,OL);p.r(2,12-f,3,3,'#3f9a3a');p.r(15,12-f,3,3,'#3f9a3a');p.r(8,9,2,2,'#e04ad0');p.r(12,10,2,1,'#e04ad0')}),
snake:fr=>mk(28,16,p=>{const f=fr?2:0;p.l(2,12,8,9+f/2,'#6a9a3f',3);p.l(8,9+f/2,14,12,'#6a9a3f',3);p.l(14,12,20,5,'#6a9a3f',3);p.c(22,5,3,'#6a9a3f');p.r(23,4,1,1,OL);p.r(25,6,2,1,'#e8433f');for(let i=0;i<4;i++)p.r(4+i*4,11,1,1,'#ffe14d')}),
scorpion:fr=>mk(32,26,p=>{const f=fr?1:0;p.e(16,18,8,4.6,'#a83a2a');for(const x of[9,13,18,22])p.r(x,21,1,4-f,'#6a2020');p.l(8,17,4,10,'#a83a2a',3);p.l(4,10,9,4,'#a83a2a',3);p.r(10,3,3,2,'#ffd23f');p.c(27,13+f,3,'#c84a3a');p.c(26,20-f,3,'#c84a3a');p.r(20,16,1,1,'#fff')}),
worm:fr=>mk(46,44,p=>{const f=fr?2:0;p.e(23,38,20,5,'#d9a85a');for(let i=0;i<5;i++)p.e(22+(i%2?1:-1)*f/2,34-i*5,10-i*.4,4.5,i%2?'#c87a4a':'#e09a60');p.e(24,9,11,8,'#e09a60');p.e(25,10,7,5,'#5a1a2a');for(const x of[19,23,27,30]){p.r(x,6,1,3,'#fff');p.r(x,12,1,3,'#fff')}}),
dragon:fr=>mk(70,54,p=>{const f=fr?4:0,c='#e02f4a',d='#a01a3a';p.l(8,38,2,26,d,4);p.l(8,38,20,38,d,6);p.r(20,42,6,9,d);p.r(38,42,6,9,d);p.e(31,34,17,10,c);p.e(33,39,12,5,'#ffc04a');
 for(let i=0;i<5;i++)p.l(28,28,8+i*7,4+f+i,d,4);p.r(8,3+f,24,3,c);p.l(28,28,32,5+f,c,3);p.l(44,32,52,16,c,8);p.r(48,9,14,11,c);p.r(60,14,7,6,c);p.r(58,20,8,2,'#fff');p.r(56,12,2,3,'#ffe14d');p.l(50,9,46,3,'#fff3d0',2);p.l(54,9,52,3,'#fff3d0',2)}),
hen:bird('#ffffff','#ffb02e','#e8433f'),duck:bird('#ffe066','#ff8a2a'),chick:bird('#ffe066','#ff8a2a'),
bee:fr=>mk(20,22,p=>{p.r(3,6,14,3,'#e0a850');p.r(2,9,16,4,'#d9943a');p.r(2,13,16,4,'#e0a850');p.r(4,3,12,3,'#c8842a');p.r(8,14,4,3,OL);p.r(fr?16:1,fr?2:5,3,2,'#ffe14d')}),
baby:fr=>mk(24,20,p=>{p.r(6,14,3,4,'#3fae8a');p.r(12,14,3,4,'#3fae8a');p.e(10,12,6,4,'#5ad0a8');p.l(8,9,3,3+(fr?3:0),'#ff8a5a',3);p.r(13,3,8,7,'#5ad0a8');p.r(18,5,1,2,OL);p.r(14,1,1,2,'#ffe14d');p.l(5,12,1,9,'#5ad0a8',2)})};
const _ms={};function mobSpr(k,f){return _ms[k+f]||(_ms[k+f]=MS[k](f))}

// 채집물
const TREEC={oak:['#2f7a3a','#4fa845','#8ad05a'],maple:['#a83a2a','#e0662e','#ffb04a'],mangrove:['#2a4f3f','#3f7a5a','#7aa870'],ember:['#5a1a28','#c0382a','#ffb03a']};
const _nd={};
function nodeSpr(k,season){const key=k+(k=='oak'?season:'');if(_nd[key])return _nd[key];const[t,it]=NODES[k];
 return _nd[key]=t=='rock'?mk(20,18,p=>{const{a,b,ic}=I[it],g=ic=='gem',s=g?'#7a7890':ic=='idol'?'#c8a060':a;p.e(10,12,8,5,s);p.e(8,8,5,4.6,s);p.e(14,11,4.6,4,s);p.r(6,6,3,1,shadeHex(s,.4));
  if(g){for(const[x,y,h]of[[6,5,7],[10,2,10],[14,6,6]]){p.r(x-1,y,3,h,a);p.r(x-1,y+1,1,h-2,b)}}else if(ic=='idol'){p.r(7,2,6,8,a);p.r(8,4,1,2,b);p.r(11,4,1,2,b)}else if(k!='stone'){p.r(6,9,3,2,b);p.r(11,7,2,2,b);p.r(13,12,3,2,b);p.r(8,13,2,2,b)}})
 :k=='pinew'||k=='icepine'?mk(26,38,p=>{const c=k=='pinew'?['#1f5a44','#2f7a55']:['#5a9ac0','#a8dcf4'];p.r(11,30,4,6,'#7f4f30');for(let i=0;i<4;i++)for(let j=0;j<9;j++){const w=2+j*(.9+i*.22);p.r(13-w,3+i*7+j,w*2,1,j>6?c[0]:c[1])}if(k=='icepine')for(let i=0;i<4;i++)p.r(11-i,4+i*7,4+i,2,'#fff')})
 :k=='palm'?mk(34,40,p=>{p.l(16,37,18,14,'#b98a4e',3);for(const[x,y]of[[4,14],[30,14],[7,6],[28,5],[3,20],[31,21]])p.l(18,12,x,y,'#3fa85a',3);p.c(18,12,4,'#5ac86a');p.c(15,15,2,'#7a4a2a');p.c(20,16,2,'#7a4a2a')})
 :k=='cactus'?mk(24,32,p=>{p.r(9,3,7,27,'#4fae5a');p.r(2,10,4,10,'#4fae5a');p.r(5,16,5,4,'#4fae5a');p.r(19,7,4,9,'#4fae5a');p.r(15,13,5,4,'#4fae5a');for(let y=6;y<28;y+=4){p.r(11,y,1,2,'#d9ffb0');p.r(14,y+2,1,2,'#2f7a40')}p.r(10,1,5,3,'#ff6fa0')})
 :mk(34,40,p=>{let c=TREEC[k];if(k=='oak')c=[['#c85a8a','#ff9ac0','#ffd0e0'],c,['#b5602a','#f0a03a','#ffd86a'],['#8aa0b8','#c8dcf0','#fff']][season];
  p.r(15,28,5,10,k=='ember'?'#3a2430':'#8a5a3a');p.r(13,35,9,3,k=='ember'?'#3a2430':'#8a5a3a');p.c(10,20,8,c[0]);p.c(24,20,8,c[0]);p.c(17,13,11,c[0]);p.c(17,22,9,c[0]);p.c(9,18,6,c[1]);p.c(22,18,7,c[1]);p.c(16,11,9,c[1]);p.c(13,8,4.5,c[2]);p.c(7,16,2.4,c[2]);p.c(22,15,2.6,c[2]);for(let i=0;i<9;i++)p.r(6+(i*7)%23,7+(i*11)%19,2,1,i%2?c[0]:c[2])})}

// 건물 (80x~80)
function building(o){return mk(86,92,p=>{const H=88,wallY=50;
 if(o.top=='wheel'){p.c(43,28,25,'#fff');p.x.clearRect(0,0,0,0);p.c(43,28,22,'#8ad0ff');for(let i=0;i<8;i++){const a=i*Math.PI/4,x=43+Math.cos(a)*22,y=28+Math.sin(a)*22;p.l(43,28,x,y,'#fff',2);p.c(x,y,4,['#e8505b','#ffc928','#1fa189','#8a4fc0'][i%4])}}
 if(o.top=='rocket'){p.r(35,14,16,42,'#fff');p.e(43,14,8,12,'#e8505b');p.c(43,28,4.4,'#5ab0f0');p.r(28,40,7,14,'#e8505b');p.r(51,40,7,14,'#e8505b')}
 if(o.top=='tower'){p.r(26,4,34,50,o.wall);p.r(24,2,38,5,o.roof);for(let y=11;y<44;y+=9)for(let x=30;x<56;x+=9)p.r(x,y,5,5,(x+y)%2?'#ffe27a':'#8ac8f0')}
 if(o.top=='clock'){p.r(33,2,20,34,o.wall);p.r(30,1,26,5,o.roof);p.c(43,16,7,'#fff');p.l(43,16,43,11,OL);p.l(43,16,47,17,OL)}
 if(o.top=='chim'){p.r(60,8,9,24,'#8a7a80');p.r(58,6,13,4,'#5a4a58')}
 p.r(6,wallY-6,74,H-wallY+6,o.wall);p.r(6,H-6,74,6,shadeHex(o.wall,-.22));for(let i=0;i<5;i++)p.r(8+i*16,H-5,8,2,shadeHex(o.wall,-.35));
 for(let y=0;y<24;y++){const w=34+y*.32;p.r(43-w,26+y,w*2,1,y%6<1?shadeHex(o.roof,-.3):o.roof)}for(let y=0;y<4;y++)for(let x=0;x<12;x++)p.r(8+x*6.4+(y%2)*3,27+y*6,1,5,shadeHex(o.roof,-.18));p.r(9,26,68,2,shadeHex(o.roof,.35));
 p.r(35,64,16,24,'#8a5a3a');p.r(37,66,12,22,'#6a3f2a');p.r(46,76,2,2,'#ffd23f');
 for(const x of[12,58]){p.r(x,62,16,13,'#fff');p.r(x+2,64,12,9,'#7ac0ec');p.r(x+3,65,4,3,'#d9f2ff');p.r(x+7,64,1,9,'#fff');p.r(x-1,75,18,3,'#c98a5a');p.r(x+1,73,3,2,'#ff6f90');p.r(x+8,73,3,2,'#ffd23f')}
 for(let i=0;i<9;i++)p.r(7+i*8,50,8,7,i%2?'#fff':o.roof);for(let i=0;i<9;i++)p.r(8+i*8,57,6,1,i%2?'#fff':o.roof);
 p.r(33,36,20,19,'#fff3d9');p.x.drawImage(icon(o.ic),35,37)})}
