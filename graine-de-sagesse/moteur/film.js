const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas');
const fs=require('fs'),{spawn}=require('child_process');
const F='/usr/share/fonts/truetype/google-fonts/';
GlobalFonts.registerFromPath(F+'Poppins-Bold.ttf','PopB');GlobalFonts.registerFromPath(F+'Poppins-Medium.ttf','PopM');
const W=1440,H=1080,O='#4A2A12',OR='#D9541E',GR='#7E9B3A',GD='#5C7A2A',YE='#F2C14E',CR='#FFF6E0';
const TM=JSON.parse(fs.readFileSync('timing.json')),L=TM.lines,T=TM.T;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ez=x=>{x=cl(x);return x*x*(3-2*x)},pr=(t,a,d)=>ez((t-a)/d);
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
let c;
const fs_=(fill,lw=6,st=O)=>{if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.lineJoin='round';c.lineCap='round';c.stroke()}};
const ell=(x,y,a,b,f,lw=6,r=0,st)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,7);fs_(f,lw,st)};
const rr=(x,y,w,h,r,f,lw=6,st)=>{c.beginPath();c.roundRect(x,y,w,h,r);fs_(f,lw,st)};
const P=(d,f,lw=6,st)=>{c.beginPath();for(const s of d){if(s.length==2)s===d[0]?c.moveTo(...s):c.lineTo(...s);else if(s.length==4)c.quadraticCurveTo(...s);else c.bezierCurveTo(...s)}if(f)c.closePath();fs_(f,lw,st)};
const limb=(pts,w,col)=>{for(const[lw,s]of[[w+11,O],[w,col]]){c.beginPath();c.moveTo(...pts[0]);if(pts.length==3)c.quadraticCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1]);else c.lineTo(...pts[1]);c.lineWidth=lw;c.strokeStyle=s;c.lineCap='round';c.lineJoin='round';c.stroke()}};
const at=(x,y,s,f,r=0)=>{c.save();c.translate(x,y);c.rotate(r);if(Array.isArray(s))c.scale(...s);else c.scale(s,s);f();c.restore()};
const txt=(s,x,y,sz,col,o={})=>{c.font=`${sz}px ${o.f||'PopB'}`;c.textAlign=o.a||'center';c.textBaseline='middle';if(o.lw){c.lineWidth=o.lw;c.strokeStyle=o.st||O;c.lineJoin='round';c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};

/* ---------- personnages ---------- */
const CH={
 kofi:{r:92,skin:'#A0622F',sh:'#8A5025',legs:105,tor:138,sw:52,arm:[66,62],aw:27},
 awa:{r:90,skin:'#B06C36',sh:'#97592A',legs:275,tor:185,sw:66,arm:[98,92],aw:32},
 papi:{r:90,skin:'#8C5128',sh:'#76421E',legs:255,tor:190,sw:72,arm:[100,95],aw:38},
 fille:{r:88,skin:'#94562A',sh:'#7E4822',legs:105,tor:130,sw:48,arm:[66,62],aw:26},
 ami:{r:88,skin:'#7C4722',sh:'#6A3A1A',legs:105,tor:130,sw:50,arm:[66,62],aw:26}};
function head(k,o){const p=CH[k],r=p.r,{lx=0,ly=0,mood=0,ang=0,open=0,blink=0,tear=0,lid=0}=o;const X=lx*r*.24,Y=ly*r*.16;
 if(k=='awa'){ell(-lx*22,-r*1.22,r*.52,r*.42,'#3A2114',6);}
 if(k=='fille'){ell(-r*.86,-r*.62,r*.36,r*.36,'#24150C');ell(r*.86,-r*.62,r*.36,r*.36,'#24150C');ell(-r*.66,-r*.45,14,14,OR,4);ell(r*.66,-r*.45,14,14,OR,4)}
 if(k=='papi'){ell(-r*.9,0,r*.24,r*.34,'#EDE8DC',5);ell(r*.9,0,r*.24,r*.34,'#EDE8DC',5)}
 for(const s of[-1,1]){ell(s*r*.98-X*.4,r*.14,r*.18,r*.23,p.skin);ell(s*r*.98-X*.4,r*.16,r*.07,r*.11,p.sh,0);if(k=='awa')ell(s*r*1.0-X*.4,r*.46,11,14,YE,4)}
 // visage
 const j=k=='kofi'||k=='fille'||k=='ami'?1:1.1;
 c.beginPath();c.moveTo(-r,-r*.1);c.bezierCurveTo(-r,-r*1.35,r,-r*1.35,r,-r*.1);c.bezierCurveTo(r,r*.62,r*.5,r*j,0,r*j);c.bezierCurveTo(-r*.5,r*j,-r,r*.62,-r,-r*.1);c.closePath();fs_(p.skin,7);
 c.save();c.clip();ell(-lx*30-r*.75,r*.35,r*.5,r*1.1,p.sh+'66',0);
 ell(-r*.52+X,r*.42,r*.2,r*.13,'#E0683A55',0);ell(r*.52+X,r*.42,r*.2,r*.13,'#E0683A55',0);
 if(k=='papi'){c.beginPath();c.moveTo(-r*1.2,r*.12);c.quadraticCurveTo(-r*.75,r*.5,-r*.42+X,r*.42);c.quadraticCurveTo(X,r*.26,r*.42+X,r*.42);c.quadraticCurveTo(r*.75,r*.5,r*1.2,r*.12);c.lineTo(r*1.2,r*1.5);c.lineTo(-r*1.2,r*1.5);c.closePath();fs_('#F3EFE4',5,'#B9AE98')}
 c.restore();
 // cheveux / coiffe
 if(k=='kofi'||k=='ami'||k=='fille'){c.beginPath();c.moveTo(-r*1.01,-r*.02);c.bezierCurveTo(-r*1.06,-r*1.42,r*1.06,-r*1.42,r*1.01,-r*.02);c.quadraticCurveTo(r*.86,-r*.34,r*.62+X,-r*.5+Y);c.quadraticCurveTo(X,-r*.72+Y,-r*.62+X,-r*.5+Y);c.quadraticCurveTo(-r*.86,-r*.34,-r*1.01,-r*.02);c.closePath();fs_('#24150C',7);
  if(k=='fille'){for(const q of[-.45,0,.45]){c.beginPath();c.moveTo(q*r*.6,-r*1.03);c.quadraticCurveTo(q*r*1.0+X*.5,-r*.85,q*r*1.1+X,-r*.6+Y);fs_(null,4,'#7A4A28')}}
  else for(let i=0;i<9;i++)ell((i-4)*r*.13,-r*.86+Math.abs(i-4)*r*.022+(i%2)*9,5,4,'#4A3020',0)}
 if(k=='awa'){c.beginPath();c.moveTo(-r*1.05,-r*.08);c.bezierCurveTo(-r*1.22,-r*1.5,r*1.22,-r*1.5,r*1.05,-r*.08);c.quadraticCurveTo(r*.7+X,-r*.52+Y,X,-r*.56+Y);c.quadraticCurveTo(-r*.7+X,-r*.52+Y,-r*1.05,-r*.08);c.closePath();fs_(OR,7);
  for(const q of[.72,.9,1.05]){c.beginPath();c.moveTo(-r*(1.02-(q-.7)*.7),-r*(q-.38));c.quadraticCurveTo(X*.7,-r*(q+.12),r*(1.02-(q-.7)*.7),-r*(q-.38));fs_(null,4,'#A83C12')}
  at(r*.5+X*.5,-r*.98,1,()=>{ell(-20,-12,26,15,'#E86A2C',5,-.6);ell(20,-12,26,15,'#E86A2C',5,.6);ell(0,0,13,12,OR,5)})}
 if(k=='papi'){c.beginPath();c.moveTo(-r*.98,-r*.4);c.bezierCurveTo(-r*.95,-r*1.42,r*.95,-r*1.42,r*.98,-r*.4);c.quadraticCurveTo(0,-r*.72+Y,-r*.98,-r*.4);c.closePath();fs_(GR,7);
  c.beginPath();for(let i=0;i<=12;i++){const a=-1+i/6,yy=-r*(.72+.14*(1-a*a))+(i%2?-9:9);i?c.lineTo(a*r*.86,yy):c.moveTo(a*r*.86,yy)}fs_(null,6,YE);
  for(const q of[-.3,.0]){} c.beginPath();c.moveTo(-r*.35+X,-r*.38+Y);c.quadraticCurveTo(X,-r*.45+Y,r*.35+X,-r*.38+Y);fs_(null,3.5,p.sh)}
 // yeux
 const cb=k=='kofi'||k=='fille'||k=='ami',ew=cb?.2:.165,eh=cb?.25:.19,ey=cb?.06:.02;
 for(const s of[-1,1]){const x=s*r*.4+X,y=r*ey+Y;const q=cl(Math.max(blink,lid));
  if(q>.86){c.beginPath();c.moveTo(x-r*ew,y);c.quadraticCurveTo(x,y+r*.12,x+r*ew,y);fs_(null,6)}
  else{c.save();c.beginPath();c.ellipse(x,y,r*ew,r*eh,0,0,7);c.fillStyle='#FFFDF6';c.fill();c.clip();const px=x+lx*r*.07,py=y+ly*r*.1;ell(px,py,r*ew*.7,r*eh*.74,'#3A1D0C',0);ell(px,py,r*ew*.36,r*eh*.4,'#140903',0);ell(px-r*.045,py-r*.07,r*.045,r*.05,'#fff',0);ell(px+r*.05,py+r*.05,r*.02,r*.022,'#fff',0);
   if(q>0){c.fillStyle=p.skin;c.fillRect(x-r*.3,y-r*.3,r*.6,r*(.3-eh)+2*r*eh*q)}c.restore();
   c.beginPath();c.ellipse(x,y,r*ew,r*eh,0,0,7);fs_(null,3.5);
   const ty=y-r*eh+2*r*eh*q;c.beginPath();if(q<.05)c.ellipse(x,y,r*ew,r*eh,0,Math.PI*1.08,Math.PI*1.92);else{const w=r*ew*Math.sqrt(Math.max(0,1-(1-2*q)**2));c.moveTo(x-w,ty);c.lineTo(x+w,ty)}fs_(null,6.5);
   if(k=='awa'||k=='fille'){c.beginPath();c.moveTo(x+s*r*ew*.9,y-r*eh*.45);c.lineTo(x+s*r*ew*1.35,y-r*eh*.8);fs_(null,5)}}
  // sourcils
  const sad=cl(-mood),by=y-r*eh-r*.13-(mood>0?mood*4:0);c.beginPath();c.moveTo(x-s*r*.17,by+ang*r*.13-sad*r*.12);c.quadraticCurveTo(x,by-r*.07+ang*4,x+s*r*.2,by+r*.04-ang*r*.07+sad*r*.05);fs_(null,k=='papi'?10:7.5,k=='papi'?'#F3EFE4':'#24150C');
  if(tear>0){const q2=(tear*1.0)%1;ell(x+s*4,y+r*eh+q2*r*.5,6.5,10,'#8FD0EE',2.5,0,'#4B93B8')}}
 // nez + bouche
 c.beginPath();c.moveTo(X*1.35-r*.1,r*.32+Y);c.quadraticCurveTo(X*1.35,r*.42+Y,X*1.35+r*.1,r*.32+Y);fs_(null,5.5);
 const mx=X*1.15,my=r*(cb?.62:.64)+Y*.8,mw=r*(.27+.05*Math.max(0,mood)-.05*open);
 if(k=='papi'){c.beginPath();c.moveTo(mx,my-r*.14);c.bezierCurveTo(mx+r*.2,my-r*.24,mx+r*.4,my-r*.05,mx+r*.46,my+r*.05);c.quadraticCurveTo(mx+r*.2,my+r*.02,mx,my-r*.05);c.quadraticCurveTo(mx-r*.2,my+r*.02,mx-r*.46,my+r*.05);c.bezierCurveTo(mx-r*.4,my-r*.05,mx-r*.2,my-r*.24,mx,my-r*.14);c.closePath();fs_('#FFFCF3',4,'#B9AE98')}
 const cv=mood*r*.13;
 if(open>.12){const oh=r*(.06+.24*open);c.save();c.beginPath();c.moveTo(mx-mw,my-cv*.4);c.quadraticCurveTo(mx,my-cv*.1+(ang?-6:0),mx+mw,my-cv*.4);c.bezierCurveTo(mx+mw*.8,my+oh*1.5,mx-mw*.8,my+oh*1.5,mx-mw,my-cv*.4);c.closePath();c.fillStyle='#5E1710';c.fill();c.save();c.clip();ell(mx,my+oh*1.25,mw*.62,oh*.6,'#D9604F',0);c.fillStyle='#fff';c.fillRect(mx-mw*.8,my-r*.1,mw*1.6,r*.115);c.restore();c.lineWidth=5;c.strokeStyle=O;c.stroke();c.restore()}
 else{c.beginPath();c.moveTo(mx-mw,my-cv*.6);c.quadraticCurveTo(mx,my+cv*1.4,mx+mw,my-cv*.6);fs_(null,6)}
}
const ik=(a,b,l1,l2,d)=>{let dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy);const m=(l1+l2)*.995;if(D>m){b=[a[0]+dx/D*m,a[1]+dy/D*m];dx=b[0]-a[0];dy=b[1]-a[1];D=m}const q=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-q*q));return[[a[0]+dx/D*q-dy/D*h*-d,a[1]+dy/D*q+dx/D*h*-d],b]};
function arm(k,s,hand,col,o={}){const p=CH[k],sh=[s*p.sw,-p.legs-p.tor+26];const D0=Math.hypot(hand[0]-sh[0],hand[1]-sh[1])/(p.arm[0]+p.arm[1])*1.04,z=hand[1]<sh[1]-40?cl(D0,1,1.5):1;const[e,h]=ik(sh,hand,p.arm[0]*z,p.arm[1]*z,o.bend??s);
 const M=[lerp(e[0],(sh[0]+h[0])/2,-.35),lerp(e[1],(sh[1]+h[1])/2,-.35)];
 if(o.long){limb([sh,M,h],p.aw,p.skin);const w=[lerp(sh[0],h[0],.8)*.5+e[0]*.5,lerp(sh[1],h[1],.8)*.5+e[1]*.5];limb([sh,M,[lerp(e[0],h[0],.6),lerp(e[1],h[1],.6)]],p.aw+12,col)}
 else{limb([sh,M,h],p.aw-4,p.skin);limb([sh,[lerp(sh[0],e[0],.55),lerp(sh[1],e[1],.55)]],p.aw+8,col)}
 ell(h[0],h[1],p.aw*.62,p.aw*.6,p.skin,5.5);ell(h[0]-s*p.aw*.35,h[1]-p.aw*.42,p.aw*.22,p.aw*.34,p.skin,4.5,-s*.5);return h}
// o: hl,hr mains (coord locales), walk phase, tilt, prop fonctions
function person(k,x,y,s,o,flip){const p=CH[k];at(x,y,flip?[-s,s]:s,()=>{
 const sh=o.noShadow?0:1;if(sh)ell(0,4,p.sw*1.9,16,'#4A2A1233',0);
 const br=Math.sin((o.t||0)*2.4+k.length)*2.2,hip=-p.legs,top=-p.legs-p.tor+br,w=o.walk||0,bob=o.walk!=null?Math.abs(Math.sin(w))*-7:0;
 c.translate(0,bob);
 const uni={kofi:'#E0BE7C',ami:'#E0BE7C',fille:'#9CC3DC'}[k];
 if(uni){ if(k=='kofi'&&o.bag)rr(-p.sw-26,top+18,64,112,20,OR);
  for(const q of[-1,1]){const a=o.walk!=null?Math.sin(w)*q*30:0,ly=o.walk!=null?Math.max(0,Math.cos(w)*q)*-14:0;limb([[q*22,hip],[q*24+a*.5,hip+52],[q*24+a,-14+ly-bob]],26,p.skin);rr(q*24+a-20,-24+ly-bob,46,24,[14,16,6,6],k=='fille'?'#fff':'#7A3A16',5.5)}
  if(k=='fille')P([[-46,hip-20],[46,hip-20],[66,hip+46],[-66,hip+46]],'#3F6E93');else P([[-50,hip-24],[50,hip-24],[54,hip+36],[4,hip+38],[0,hip+14],[-4,hip+38],[-54,hip+36]],'#B98F4C');
  if(o.hl&&o.backL)arm(k,-1,o.hl,uni);
  P([[-p.sw,top+16],[-p.sw+8,top,-20,top-2],[20,top-2],[p.sw-8,top,p.sw,top+16],[52,hip-6],[0,hip+6,-52,hip-6]],uni,7);
  P([[-24,top-3],[0,top+30],[24,top-3]],p.skin,5.5);P([[-26,top-4],[-34,top+24],[0,top+34]],'#F3DCA8'.replace('F3DCA8',k=='fille'?'E8F3FA':'F3DCA8'),5);P([[26,top-4],[34,top+24],[0,top+34]],k=='fille'?'#E8F3FA':'#F3DCA8',5);
  for(const q of[56,84])ell(0,top+q,4,4,O,0);
  if(k=='kofi'&&o.bag){for(const q of[-1,1]){c.beginPath();c.moveTo(q*36,top+4);c.quadraticCurveTo(q*46,top+50,q*40,top+92);fs_(null,17);c.beginPath();c.moveTo(q*36,top+4);c.quadraticCurveTo(q*46,top+50,q*40,top+92);fs_(null,9,GR)}}
 }else if(k=='awa'){for(const q of[-1,1])ell(q*30,-8,26,12,'#7A3A16',5);
  const sw=Math.sin((o.t||0)*1.7)*4;c.beginPath();c.moveTo(-56,hip-16);c.bezierCurveTo(-84,hip+90,-76,-60,-72+sw,-18);c.quadraticCurveTo(0,-4,72+sw,-18);c.bezierCurveTo(76,-60,84,hip+90,56,hip-16);c.closePath();c.save();fs_(GR,0);c.clip();
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const X=-66+j*44+(i%2)*22,Y=hip+14+i*54;ell(X,Y,15,15,YE,0);ell(X,Y,8,8,OR,0)}c.fillStyle=GD;c.fillRect(-100,-46,200,10);c.restore();c.beginPath();c.moveTo(-56,hip-16);c.bezierCurveTo(-84,hip+90,-76,-60,-72+sw,-18);c.quadraticCurveTo(0,-4,72+sw,-18);c.bezierCurveTo(76,-60,84,hip+90,56,hip-16);c.closePath();fs_(null,7);
  if(o.hl&&o.backL)arm(k,-1,o.hl,OR);
  c.beginPath();c.moveTo(-p.sw,top+20);c.quadraticCurveTo(-52,top,-24,top-2);c.lineTo(24,top-2);c.quadraticCurveTo(52,top,p.sw,top+20);c.bezierCurveTo(56,top+90,50,top+120,64,hip+4);c.quadraticCurveTo(0,hip+22,-64,hip+4);c.bezierCurveTo(-50,top+120,-56,top+90,-p.sw,top+20);c.closePath();fs_(OR,7);
  c.beginPath();c.moveTo(-30,top-4);c.quadraticCurveTo(0,top+62,30,top-4);c.closePath();fs_(p.skin,5.5);c.beginPath();c.moveTo(-38,top+2);c.quadraticCurveTo(0,top+84,38,top+2);fs_(null,5,YE);
  for(let i=0;i<7;i++){const a=.35+i*.4;ell(Math.cos(a)*31,top+4+Math.sin(a)*24,5.5,5.5,i%2?YE:GR,2.5)}
 }else{for(const q of[-1,1])ell(q*32,-8,28,13,'#7A3A16',5);
  if(o.hl&&o.backL)arm(k,-1,o.hl,'#FBEFD0',{long:1});
  c.beginPath();c.moveTo(-p.sw,top+22);c.quadraticCurveTo(-54,top,-24,top-2);c.lineTo(24,top-2);c.quadraticCurveTo(54,top,p.sw,top+22);c.bezierCurveTo(82,hip-20,98,-120,92,-26);c.quadraticCurveTo(0,-8,-92,-26);c.bezierCurveTo(-98,-120,-82,hip-20,-p.sw,top+22);c.closePath();fs_('#FBEFD0',7);
  P([[-24,top],[-20,top+110],[0,top+128],[20,top+110],[24,top]],GR,5);for(let i=0;i<4;i++)ell(0,top+26+i*24,6,6,YE,2.5);
  for(const q of[-1,1]){c.beginPath();c.moveTo(q*44,hip+30);c.quadraticCurveTo(q*52,-140,q*48,-34);fs_(null,4,'#D8C391')}}
 limb([[0,top+6],[0,top-16]],k=='papi'?40:36,p.sh);
 if(o.mid)o.mid(top);
 const hr=p.r*(k=='papi'||k=='awa'?1.0:.94);
 at(o.hx||0,top-hr+(o.hy||0),1,()=>head(k,o),o.tilt||0);
 const col=uni||(k=='awa'?OR:'#FBEFD0'),lg={long:k=='papi'};
 if(o.hl&&!o.backL)arm(k,-1,o.hl,col,{...lg,bend:o.bl});if(o.prop)o.prop();if(o.hr)arm(k,1,o.hr,col,{...lg,bend:o.br});if(o.propF)o.propF();
})}
/* ---------- accessoires ---------- */
const paper=(x,y,s,note,r=0,col='#D3261B')=>at(x,y,s,()=>{rr(-48,-62,96,124,6,'#FFFEF8',5.5);for(let i=0;i<5;i++){c.beginPath();c.moveTo(-34,-6+i*13);c.lineTo(34-(i%3)*10,-6+i*13);fs_(null,3,'#A9C4D8')}ell(0,-34,37,22,null,4,-.1,col);txt(note,0,-33,note.length>4?23:27,col)},r);
function leaf(x,y,l,w,a,f){at(x,y,1,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-w,l,0);c.quadraticCurveTo(l*.5,w,0,0);c.closePath();fs_(f,5);c.beginPath();c.moveTo(4,0);c.lineTo(l*.75,0);fs_(null,3,GD)},a)}
function plant(x,y,s,g,wilt=0,t=0){at(x,y,s,()=>{const h=60+110*g,b=wilt*70+Math.sin(t*1.8)*4,tx=b,ty=-h+wilt*h*.45;const mix=wilt>.5?'#B59A4A':GR;
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-4,-h*.5,b*.2,-h*(1.05-.2*wilt),tx,ty);fs_(null,15);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-4,-h*.5,b*.2,-h*(1.05-.2*wilt),tx,ty);fs_(null,7,wilt>.5?'#A08A40':GD);
 const n=1+Math.floor(g*3.01);for(let i=0;i<n;i++){const q=(i+1)/(n+1.2),l=(46+34*g)*(1-q*.25);leaf(b*q*q*.6,-h*q,l,l*.42,-.55+wilt*1.5,mix);leaf(b*q*q*.6,-h*q-8,l,l*.42,Math.PI+.55-wilt*1.5,mix)}
 at(tx,ty,.55+.45*g,()=>{c.beginPath();c.moveTo(0,6);c.bezierCurveTo(-64,-34,-44,-84,0,-54);c.bezierCurveTo(44,-84,64,-34,0,6);c.closePath();fs_(mix,6);c.beginPath();c.moveTo(0,2);c.lineTo(0,-34);fs_(null,3.5,GD)},wilt*1.9)})}
const pot=(x,y,s)=>at(x,y,s,()=>{P([[-52,-70],[52,-70],[38,0],[-38,0]],OR);rr(-60,-86,120,24,8,'#E86A2C')});
const bubble=(x,y,w,h,s,tx,ty,f='#fff')=>at(x,y,s,()=>{c.beginPath();c.roundRect(-w/2,-h/2,w,h,38);fs_(f,7);P([[tx*.25-20,h/2-4],[tx,ty],[tx*.25+24,h/2-4]],f,7);c.fillStyle=f;c.fillRect(tx*.25-17,h/2-14,37,19)});
const sun=(x,y,r,t)=>{for(let i=0;i<12;i++){at(x,y,1,()=>P([[r*1.15,-12],[r*1.45+Math.sin(t*2+i)*5,0],[r*1.15,12]],'#F7A83B',0),i*Math.PI/6+t*.08)}ell(x,y,r,r,'#F9B84A',0)};
/* ---------- décors ---------- */
const mk=(w,h,f)=>{const k=createCanvas(w,h),o=c;c=k.getContext('2d');f(w,h);c=o;return k};
const grad=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const grain=(w,h,n)=>{for(let i=0;i<n;i++){c.fillStyle=rnd()<.5?'#ffffff22':'#4A2A1214';const r=1+rnd()*2.4;c.fillRect(rnd()*w,rnd()*h,r,r)}};
const tree=(x,y,s)=>at(x,y,s,()=>{P([[-34,0],[-20,-110,-34,-230],[34,-230],[22,-110,40,0]],'#8A5A2E',7);const B=[[-120,-270,95],[120,-275,98],[0,-360,125],[-75,-330,90],[80,-340,92],[0,-255,100]];for(const[a,b,r]of B)ell(a,b,r,r*.86,GD,7);for(const[a,b,r]of B)ell(a,b,r-4,r*.86-4,'#6E8F32',0);for(const[a,b,r]of B)ell(a-r*.2,b-r*.25,r*.5,r*.35,'#8CAA45',0);for(const[a,b]of[[-90,-230],[40,-250],[110,-240],[-20,-300],[70,-350]])ell(a,b,13,17,'#F2A33A',4)});
const palm=(x,y,s)=>at(x,y,s,()=>{P([[-16,0],[-2,-180,22,-340],[44,-336],[22,-170,20,0]],'#A06B38',7);for(let i=0;i<8;i++){const a=-2.95+i*.4;at(34,-340,1,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(90,-50,185,26);c.quadraticCurveTo(90,-6,0,14);c.closePath();fs_(i%2?'#6E8F32':GR,6)},a+.35)}});
const house=(x,y,s,wall,roof,door)=>at(x,y,s,()=>{rr(-170,-230,340,230,4,wall,7);c.fillStyle='#4A2A1218';c.fillRect(-166,-50,332,47);P([[-210,-222],[-150,-320],[150,-320],[210,-222]],roof,7);for(let i=-4;i<5;i++){c.beginPath();c.moveTo(i*33,-318);c.lineTo(i*44,-226);fs_(null,4,'#4A2A1255')}rr(-40,-150,84,150,[10,10,0,0],door,6);ell(28,-74,5,5,YE,3);for(const q of[-118,92]){rr(q-4,-160,66,62,6,'#FBE7B0',6);c.beginPath();c.moveTo(q+29,-160);c.lineTo(q+29,-98);c.moveTo(q-4,-129);c.lineTo(q+62,-129);fs_(null,4)}});
const BG={
 rue:mk(2300,H,(w,h)=>{c.fillStyle=grad(0,0,0,700,'#F9B26B','#FFD79A','#FFF0CC');c.fillRect(0,0,w,h);sun(1500,330,95,0);P([[0,640],[300,500,640,600],[1000,470,1400,590],[1900,480,2300,600],[2300,800],[0,800]],'#C9C77A',0);P([[0,690],[500,590,1000,680],[1600,590,2300,680],[2300,900],[0,900]],'#A3B255',0);
  tree(170,800,1.05);house(620,800,1.05,'#EFA86A','#9C5A3C',GD);palm(960,800,1.15);house(1330,800,1.12,'#F6D58E',OR,'#8A5A2E');tree(1730,805,1.15);house(2080,800,1.0,'#BFD08A','#8E5A40',OR);
  c.fillStyle=grad(0,780,0,h,'#E2AE68','#CF9350');c.fillRect(0,790,w,h);P([[0,868],[1100,850,2300,868],[2300,1010],[1100,1026,0,1010]],'#EBC48A',0);for(let i=0;i<70;i++)ell(rnd()*w,820+rnd()*240,4+rnd()*8,3+rnd()*3,'#B97F41',0);for(let i=0;i<26;i++){const x=rnd()*w;for(const q of[-.5,0,.5])leaf(x,812+rnd()*8,30,7,-1.57+q,GR)}grain(w,h,9000)}),
 cour:mk(1700,1200,(w,h)=>{c.fillStyle=grad(0,0,0,700,'#A9D8E6','#E6F3DC','#FFF3CF');c.fillRect(0,0,w,h);for(const[x,y,s]of[[300,150,1],[900,100,.8],[1400,190,1.1]])at(x,y,s,()=>{for(const[a,b,r]of[[-60,8,36],[0,-8,52],[60,8,40]])ell(a,b,r*1.2,r*.8,'#ffffffcc',0)});P([[0,690],[500,590,1000,680],[1400,600,1700,670],[1700,900],[0,900]],'#B5C46A',0);house(1330,800,1.55,'#F2B574','#A6583A',GD);tree(230,840,1.7);c.fillStyle=grad(0,770,0,h,'#E7B570','#D2985A');c.fillRect(0,790,w,h);for(let i=0;i<60;i++)ell(rnd()*w,830+rnd()*340,4+rnd()*9,3+rnd()*4,'#BB8245',0);for(let i=0;i<20;i++){const x=rnd()*w;for(const q of[-.5,0,.5])leaf(x,812,30,7,-1.57+q,GR)}grain(w,h,8000)}),
 salon:mk(1700,1200,(w,h)=>{c.fillStyle='#F8DDA6';c.fillRect(0,0,w,h);for(let i=0;i<w;i+=90){c.fillStyle='#F4D292';c.fillRect(i,0,45,640)}c.fillStyle='#A9B96A';c.fillRect(0,640,w,170);c.fillStyle='#8FA24E';c.fillRect(0,632,w,14);c.fillStyle=grad(0,800,0,h,'#C98650','#B4713D');c.fillRect(0,806,w,h);for(let i=-6;i<30;i++){c.beginPath();c.moveTo(i*110,806);c.lineTo(i*170-500,h);fs_(null,3,'#9C5E3055')}for(const y of[850,920,1020]){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);fs_(null,3,'#9C5E3055')}c.fillStyle=O;c.fillRect(0,802,w,6);
  rr(1180,170,190,230,8,'#8A5A2E',7);rr(1202,192,146,186,4,CR,4);for(const[x,y,r,k]of[[1245,290,26,'#B06C36'],[1305,285,28,'#8C5128'],[1275,335,20,'#A0622F']]){ell(x,y+r*1.9,r*1.2,r*1.3,x==1245?OR:x==1305?GR:YE,4);ell(x,y,r,r,k,4)}
  at(1420,690,1,()=>{rr(-190,-150,420,190,36,'#C6602F',7);rr(-190,-20,420,90,24,'#D9713A',7);rr(-215,-70,60,150,24,'#C6602F',7);rr(-110,-95,100,100,18,GR,6);for(const[a,b]of[[-85,-70],[-35,-70],[-60,-45],[-85,-20],[-35,-20]])ell(a,b,9,9,YE,0);rr(40,-95,100,100,18,YE,6);for(const[a,b]of[[65,-70],[115,-70],[90,-45],[65,-20],[115,-20]])ell(a,b,9,9,OR,0)});grain(w,h,8000)}),
 classe:mk(1700,1200,(w,h)=>{c.fillStyle='#F3E6BC';c.fillRect(0,0,w,h);c.fillStyle='#B9C98A';c.fillRect(0,560,w,260);c.fillStyle='#8FA24E';c.fillRect(0,552,w,12);c.fillStyle='#C98650';c.fillRect(0,816,w,h);c.fillStyle=O;c.fillRect(0,812,w,6);rr(420,110,860,400,10,'#8A5A2E',8);rr(446,136,808,348,4,'#2F5941',5);txt('Calcul',850,195,50,'#EAF2E4',{f:'PopM'});c.beginPath();c.moveTo(765,228);c.lineTo(935,228);fs_(null,4,'#EAF2E4');txt('7 × 8 = ?',850,335,120,'#FFFDF0');rr(560,496,120,14,6,'#fff',4);rr(1010,492,80,22,6,OR,4);
  for(const[x,l,k]of[[130,'A',OR],[270,'B',GD]]){rr(x,170,110,140,8,'#FFFDF6',5);txt(l,x+55,242,80,k)}rr(1370,140,220,270,8,'#BFE3EA',8);c.beginPath();c.moveTo(1480,140);c.lineTo(1480,410);c.moveTo(1370,275);c.lineTo(1590,275);fs_(null,7);grain(w,h,8000)})};
const GRAIN=mk(W,H,()=>grain(W,H,3500));
const VIG=mk(W,H,()=>{const g=c.createRadialGradient(W/2,H/2,520,W/2,H/2,960);g.addColorStop(0,'#3a1a0000');g.addColorStop(1,'#3a1a0055');c.fillStyle=g;c.fillRect(0,0,W,H)});
/* ---------- scènes ---------- */
const l=i=>L[i],mid=(a,b)=>(l(a).t1+l(b).t0)/2;
const spk=(t,who)=>{for(const q of L)if(q.who==who&&t>=q.t0&&t<q.t1){const i=Math.floor((t-q.t0)*30);return cl(((q.env[i]||0)*.7+(q.env[i+1]||0)*.3)*1.15-.08)}return 0};
const blk=(t,k=0)=>{const q=(t+k)%3.3;return q<.16?Math.sin(q/.16*Math.PI):0};
const cam=(x,y,z,f)=>{c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);f();c.restore()};
const frac=(i,q)=>l(i).t0+(l(i).t1-l(i).t0)*q;
const S=[];
S.push({t0:0,t1:mid(0,1),f(t){ // accroche
 const hit=frac(0,.42),k=back((t-hit)/.28),h=pr(t,hit,.35),sh=t>hit&&t<hit+.45?Math.sin(t*90)*12*(1-(t-hit)/.45):0;
 c.fillStyle=lerp(0,1,h)>.5?'#C9481A':'#F4A640';c.fillRect(0,0,W,H);
 at(W/2,620,1,()=>{for(let i=0;i<18;i++)P([[0,0],[1300,-95],[1300,95]],h>.5?'#B53C13':'#F7B65A',0)||c.rotate(Math.PI/9)},t*.12);
 c.save();c.translate(sh,0);
 const z=lerp(1.95,2.12,cl(t/4));
 person('kofi',560,1330,z,{t,noShadow:1,bag:1,mood:lerp(.9,-1,h),lid:h*.22,ly:lerp(0,.55,h),lx:lerp(.1,.45,h),tilt:lerp(Math.sin(t*3)*.04,.14,h),hy:h*12,blink:t<hit?blk(t,1.9):0,tear:h>.95?(t-hit)*.7:0,open:h<.4?.55*(1-h):0,hl:[-70,-125],hr:[70,-125]});
 if(t>hit-.02)at(1085,330,k,()=>{const n=14,p=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n,r=i%2?1:.74;p.push([Math.cos(a)*300*r,Math.sin(a)*205*r])}P(p,'#FFFDF6',9);txt('« Tu es',0,-48,66,O);txt('NUL ! »',0,38,96,'#C9281B')},-.07+sh*.002);
 c.restore();}});
S.push({t0:mid(0,1),t1:mid(1,2),f(t,u,a,b){const x=lerp(700,1330,u),cx=lerp(860,1260,u);cam(cx,598,1.13,()=>{c.drawImage(BG.rue,0,0);const w=(t-a)*6.2;
 person('kofi',x,962,1.18,{t,bag:1,walk:w,mood:-.75,lid:.3,ly:.7,lx:.55,tilt:.1+Math.sin(w)*.025,blink:blk(t),hl:[-62+Math.sin(w)*22,-118],hr:[86,-170],backL:1,propF:()=>paper(112,-200,.86,'4/20',.12+Math.sin(w)*.05)});
 at(x+330-(t-a)*30,930,1,()=>{});
 })}});
S.push({t0:mid(1,2),t1:mid(2,3),f(t,u,a){const q=pr(t,a,.6),o=spk(t,'mam'),sk=o>.5?Math.sin(t*50)*2:0;cam(lerp(850,800,q)+sk,lerp(640,560,q),lerp(1.02,1.3,q),()=>{c.drawImage(BG.salon,0,0);ell(830,965,430,70,'#8E3F1C',0);ell(830,965,380,56,GR,0);ell(830,965,330,42,'#B94F22',0);
 person('kofi',1060,990,1.05,{t,bag:1,mood:-.9,lid:lerp(.05,.3,u),ly:lerp(-.5,.5,ez(u*1.6-.4)),lx:-.7,tilt:-.08,hl:[-52,-112],hr:[52,-112],tear:0,blink:blk(t,1)});
 person('awa',650,985,1.02,{t,ang:1,mood:-.4,open:o,lx:.75,ly:.35,tilt:.06+o*.05,hx:10,hl:[-88,-262],bl:-1,hr:[150+o*10,-330-o*22],blink:blk(t,.4),propF:()=>paper(182+o*10,-352-o*22,.95,'4/20',.1+o*.08)});
 })}});
S.push({t0:mid(2,3),t1:mid(3,4),f(t,u,a){const h=pr(t,a+.4,1.0),w=pr(t,frac(3,.5),1.6);c.fillStyle=grad(0,0,0,H,'#5E6E86','#93A0A8');c.fillRect(0,0,W,H);for(let i=0;i<46;i++){const x=(i*173)%W,y=((i*97)+t*620)%(H+80)-40;c.beginPath();c.moveTo(x,y);c.lineTo(x-8,y+34);fs_(null,3,'#C9D6E055')}
 ell(W/2,1010,620,90,'#4C5B70',0);const z=lerp(1,1.12,u);cam(W/2,540,z,()=>{
 person('kofi',430,1000,1.62,{t,bag:1,mood:-1,lid:lerp(.2,.42,h),ly:lerp(0,.95,h),lx:.35,tilt:lerp(0,.17,h),hy:h*16,tear:u>.25?(t-a)*.6:0,hl:[-58,-108],hr:[58,-108]});
 const p=1+Math.sin(t*4.2)*.02*(1-w*.6);at(980,520,back((t-a-.5)/.5)*1.05*p,()=>{c.beginPath();c.moveTo(0,250);c.bezierCurveTo(-400,20,-270,-300,0,-130);c.bezierCurveTo(270,-300,400,20,0,250);c.closePath();fs_(w>.5?'#E9B9A0':'#F6C9A8',9,'#A83C12');c.save();c.clip();ell(0,250,210,120,'#8A5A2E',0);c.restore();plant(0,150,1.25,.35,w,t);if(w>.6)leaf(-60,130+Math.sin(t)*2,42,16,.3,'#B59A4A')});
 for(let i=0;i<5;i++)ell(690+i*22,560+i*-4,5+i*1.2,5+i*1.2,'#FFFDF6',4)})}});
S.push({t0:mid(3,4),t1:mid(4,5),f(t,u,a){const r=pr(t,frac(4,.3),.5)*(1-pr(t,frac(4,.62),.8)),d=pr(t,frac(4,.62),.8);cam(lerp(840,900,ez(u)),lerp(600,650,ez(u)),lerp(1.05,1.28,ez(u)),()=>{c.drawImage(BG.classe,0,0);
 const wav=Math.sin(t*7)*8;
 person('fille',470,1010,1.05,{t,mood:1,open:.3,lx:.35,ly:-.35,hl:[-50,-120],hr:[150+wav,-372],br:1,blink:blk(t,.6)});
 person('ami',1360,1010,1.05,{t,mood:1,open:.25,lx:-.35,ly:-.35,hr:[50,-120],hl:[-150+wav,-368],bl:-1,blink:blk(t,2)});
 person('kofi',920,1015,1.1,{t,mood:lerp(.35,-.85,d),lx:lerp(-.1,.2,d),ly:lerp(-.5,.75,d),lid:d*.32,tilt:d*.12,hy:d*8,hl:[-56,-124],hr:[lerp(58,142,r),lerp(-126,-285,r)],br:1,blink:blk(t,1.2)});
 for(const x of[470,920,1360]){rr(x-165,905,330,34,8,'#C98A4A',7);rr(x-140,939,280,110,4,'#A9693A',7);rr(x-70,888,110,18,4,'#FFFDF6',5)}
 const b=back((t-frac(4,.22))/.4)*(1-pr(t,frac(4,.72),.4));if(b>.01){at(1115,505,b,()=>{ell(0,0,104,72,'#fff',7);ell(-70,92,16,13,'#fff',5);ell(-96,122,9,8,'#fff',4);txt('56 !',0,4,64,GD)})}
 })}});
function court(t,u){c.drawImage(BG.cour,0,0)}
S.push({t0:mid(4,5),t1:mid(6,7),f(t,u,a){const o=spk(t,'pap'),q=pr(t,l(6).t0-.4,1.2),wat=pr(t,frac(6,.62),.5),w=1-pr(t,frac(6,.7),1.4);
 cam(lerp(760,830,q),lerp(620,650,q),lerp(1.24,1.16,q),()=>{court();
 person('awa',1130,1035,1.02,{t,mood:lerp(-.2,-.75,q),lx:-.8,ly:lerp(0,.4,wat),tilt:-.06-wat*.05,hl:[-46,-300],bl:-1,hr:[40,-292],br:1,blink:blk(t,.9)});
 pot(800,1050,1.05);plant(800,962,1.12,.4,cl(w),t);
 const rot=lerp(.02,.52,wat);person('papi',500,1035,1.04,{t,mood:.5,open:o,lx:lerp(.6,.85,q),ly:.15,tilt:.03+o*.03,hl:[-84,-225],hr:[150,lerp(-245,-315,wat)],blink:blk(t,2.1),
  prop:()=>at(168,lerp(-190,-262,wat),1,()=>{c.beginPath();c.arc(-14,-40,42,Math.PI,0);fs_(null,17);c.beginPath();c.arc(-14,-40,42,Math.PI,0);fs_(null,8,GD);P([[42,10],[112,-46],[122,-32],[46,34]],GR,6);P([[106,-62],[136,-26],[122,-18],[98,-48]],GD,5);rr(-62,-40,108,84,12,GR,7);c.beginPath();c.moveTo(-60,-14);c.lineTo(44,-14);fs_(null,5,YE)},rot)});
 if(wat>.6)for(let i=0;i<16;i++){const k=((t*1.7+i/16)%1);ell(788+(i%5)*9+k*8-10,lerp(772,955,k*k),4,8,'#7CC4E6',2.5,0,'#3F8DB3')}
 })}});
const table=(t,night,note,g,gl)=>{};
function etude(t,o){const lamp=1;c.drawImage(BG.salon,0,0);
 rr(620,150,330,330,8,o.day>.5?'#BDE3EC':'#2D3E63',9);if(o.day<.5){ell(860,230,34,34,'#FCEFB8',0);ell(846,222,30,30,'#2D3E63',0);for(const[x,y]of[[680,200],[730,260],[790,190],[700,400],[900,380]])ell(x,y,4,4,'#FCEFB8',0)}else{ell(860,240,40,40,'#F9B84A',0);c.fillStyle='#A3B255';c.fillRect(626,420,318,56)}
 c.beginPath();c.moveTo(785,150);c.lineTo(785,480);c.moveTo(620,315);c.lineTo(950,315);fs_(null,7);P([[600,130],[690,130],[680,300,612,490],[600,490]],GR);P([[970,130],[880,130],[890,300,958,490],[970,490]],GR);rr(590,118,390,20,8,'#8A5A2E');rr(600,482,370,22,6,'#8A5A2E');
 pot(905,484,.62);plant(905,432,.62,o.g,o.w||0,t);
 person('awa',o.ax||640,1185,1.08,{t,noShadow:1,...o.A});person('kofi',930,1090,1.22,{t,noShadow:1,...o.K});
 if(o.over)o.over();
 rr(380,905,900,46,12,'#C98A4A',8);c.fillStyle='#A9693A';c.fillRect(420,951,820,260);P([[830,905],[850,868],[965,876],[1080,868],[1100,905]],'#FFFEF8',6);c.beginPath();c.moveTo(965,876);c.lineTo(965,903);fs_(null,4);for(const x of[868,990])for(const y of[884,894]){c.beginPath();c.moveTo(x,y);c.lineTo(x+76,y);fs_(null,3,'#A9C4D8')}
 at(1190,905,1,()=>{rr(-44,-14,88,16,6,GD,5);limb([[0,-14],[0,-110]],8,GD);P([[-64,-104],[64,-104],[38,-176],[-38,-176]],YE,6)});
 if(o.day<.5){c.fillStyle='#1F2A5022';c.fillRect(0,0,1700,1200);const g=c.createRadialGradient(1130,800,40,1130,800,560);g.addColorStop(0,'#FFE08A38');g.addColorStop(1,'#FFE08A00');c.fillStyle=g;c.fillRect(0,0,1700,1200)}}
S.push({t0:mid(6,7),t1:mid(8,9),f(t,u,a){const q=pr(t,a,1.5),o=spk(t,'mam'),up=pr(t,frac(8,.3),1.4),z=pr(t,l(8).t0-.3,2.2);cam(lerp(840,815,z),lerp(640,660,z),lerp(1.05,1.33,z),()=>etude(t,{day:0,g:.35,w:.25*(1-up),ax:lerp(330,652,q),
 A:{walk:q<.98?(t-a)*7:null,mood:lerp(-.25,.55,up),open:o,lx:.8,ly:.3,tilt:.08+o*.02,hx:8,hl:[-76,-262],bl:-1,hr:q>.98?null:[70,-262],blink:blk(t,.3)},
 K:{mood:lerp(-.9,.6,up),lid:lerp(.35,0,up),lx:lerp(.15,-.65,up),ly:lerp(.8,-.3,up),tilt:lerp(.12,-.1,up),hl:[-48,-160],hr:[52,-158],blink:blk(t,1.4)},
 over(){if(q>.98){const k=pr(t,a+1.5,.6);const A=[718,730],B=[lerp(745,868,k),lerp(860,800,k)];limb([[A[0],A[1]],[lerp(770,800,k),lerp(830,840,k)],B],30,CH.awa.skin);limb([[A[0],A[1]],[748,785]],42,OR);ell(B[0],B[1],20,19,CH.awa.skin,5.5)}}}))}});
S.push({t0:mid(8,9),t1:mid(9,10),f(t,u,a,b){const n=Math.min(3,Math.floor(u*4)),day=n%2,k=pr(t,a,b-a),hp=n>=2;const o=.18+.18*Math.sin(t*5);cam(850,650,lerp(1.1,1.2,u),()=>{etude(t,{day,g:lerp(.35,1,k),
 A:{mood:.9,open:hp?.3:0,lx:.75,ly:.35,tilt:.07,hl:[-70,-262],bl:-1,hr:[86,-262],br:1,blink:blk(t,.3)},
 K:{mood:lerp(.35,1,k),lx:lerp(-.1,-.35,k),ly:lerp(.7,-.25,k),tilt:Math.sin(t*3)*.05,open:hp?.35+o*.4:0,hl:[-48,-160],hr:hp?[150+Math.sin(t*9)*6,-340]:[52+Math.sin(t*9)*8,-160],br:1,blink:blk(t,1)}});
 ['8/20','11/20','14/20'].forEach((s,i)=>{const q=back((t-a-(b-a)*(.25+.22*i))/.4);if(q>.01)paper(1215+(i%2)*120,300+i*150,q*1.15,s,[-.1,.09,-.06][i],i<1?'#D9801E':'#3F8A2E')})});
 for(const q of[1,2,3]){const d=t-a-(b-a)*q/4;if(Math.abs(d)<.12){c.fillStyle=`rgba(255,246,224,${.8-.8*Math.abs(d)/.12})`;c.fillRect(0,0,W,H)}}}});
S.push({t0:mid(9,10),t1:mid(10,11),f(t,u,a){cam(850,598,lerp(1.0,1.05,u),()=>{c.drawImage(BG.cour,0,0);sun(1500,130,70,t);
 const hop=Math.abs(Math.sin(t*4))*16;pot(1130,1050,1);plant(1130,966,1.35,1,0,t);
 person('papi',520,1030,.98,{t,mood:.9,lx:.5,ly:.1,hl:[-86,-228],hr:[90,-228],blink:blk(t,2)});
 person('awa',960,1030,.98,{t,mood:1,lx:-.45,ly:.25,tilt:-.05,hl:[-120,-300],hr:[72,-262],br:1,blink:blk(t,.5)});
 person('kofi',735,1040-hop,1.12,{t,mood:1,open:.5,lx:0,ly:-.15,hl:[-152,-335],hr:[152,-335],bl:-1,br:1,tilt:Math.sin(t*4)*.05,blink:blk(t,1.3)})});
 const k=back((t-a-.35)/.5);at(672,155,k,()=>{rr(-575,-118,1150,236,40,CR,9);txt("On corrige l'erreur,",0,-52,74,O);txt("jamais la valeur de l'enfant.",0,48,70,OR)},-.012)}});
let LOGO,LBG;
S.push({t0:mid(10,11),t1:T+1,f(t,u,a){const e=l(11).t1+.35;c.fillStyle=LBG;c.fillRect(0,0,W,H);const q=ez((t-e)/.5);
 if(q<1){c.save();c.globalAlpha=1-q;for(let i=0;i<14;i++){const y=((i*191-(t-a)*70)%1200+1200)%1200-60;leaf((i*263)%W,y,46,17,t*.6+i,i%2?'#E8A07A':'#C4D19A')}
  person('kofi',215,1010,1.3,{t,mood:1,open:.35,lx:.45,ly:-.1,hl:[-60,-118],hr:[155+Math.sin(t*9)*14,-345],br:1,blink:blk(t),bag:1});
  person('awa',1262,1050,1.12,{t,mood:1,lx:-.5,ly:.1,tilt:-.05,hl:[-76,-262],bl:-1,hr:[70,-262],br:1,blink:blk(t,1.5)});
  const k=back((t-a-.25)/.5);bubble(720,290,800,330,k,-250,300);if(k>.3)at(720,290,k,()=>{txt('Et vous, quelle parole',0,-85,60,O);txt('vous a fait grandir ?',0,-8,66,OR);txt('Dites-le en commentaire',0,90,44,GD)});c.restore()}
 if(q>0){c.save();c.globalAlpha=q;const s=900*lerp(.92,1,back((t-e)/.6))*(1+.012*Math.sin(t));c.drawImage(LOGO,W/2-s/2,H/2-s/2,s,s);c.restore()}}});
S.forEach((s,i)=>{if(i<S.length-1)s.t1=S[i+1].t0});
/* ---------- sous-titres ---------- */
const CUT=["Parents, une seule phrase|peut abîmer la confiance d'un enfant.","Ce soir-là, Kofi rentre de l'école|avec une mauvaise note.","Quatre sur vingt ?|Mais tu es vraiment nul, Kofi !","Kofi baisse la tête.|Et dans son cœur, quelque chose se fane.","Le lendemain, en classe,|il connaît la réponse.|Mais il n'ose plus lever la main.","Son grand-père a tout compris.","Ma fille, quand une plante pousse mal,|on ne l'insulte pas.|On l'arrose.","Alors, maman s'assoit près de Kofi.","Pardon, mon fils.|Ta note est mauvaise,|mais toi, tu n'es pas nul.|Montre-moi ce que tu n'as pas compris.","Dix minutes ensemble, chaque soir.|Et peu à peu, Kofi relève la tête.","Retenez ceci : on corrige l'erreur,|jamais la valeur de l'enfant.","Et vous, quelle parole vous a fait grandir ?|Dites-le en commentaire."].map(x=>x.replace(/ ([?!:])/g,'\u00a0$1'));const CAP=[];for(const q of L){const w=q.text.split(' '),ch=[];let cur=[];const fl=()=>{if(cur.length)ch.push(cur.join(' '));cur=[]};
 for(const x of CUT[L.indexOf(q)].split('|'))ch.push(x);
 const tot=ch.reduce((a,s)=>a+s.length+(/[.?!]$/.test(s)?5:/,$/.test(s)?3:0),0);let p=q.t0;for(const s of ch){const d=(q.t1-q.t0)*(s.length+(/[.?!]$/.test(s)?5:/,$/.test(s)?3:0))/tot;CAP.push({a:p,b:p+d,s,who:q.who});p+=d}CAP[CAP.length-1].b+=.25}
function caption(t){const q=CAP.find(k=>t>=k.a-.05&&t<k.b);if(!q)return;const k=.94+.06*back((t-q.a+.05)/.2);at(W/2,1008,k,()=>{let z=52;c.font=z+'px PopB';while(c.measureText(q.s).width>1290)c.font=(--z)+'px PopB';const w=c.measureText(q.s).width+64;rr(-w/2,-42,w,84,26,'#3A1D0CDD',0);txt(q.s,0,4,z,q.who=='nar'?'#FFFDF6':q.who=='mam'?'#FFC59A':'#DDEB9F')})}
function frame(t){let i=S.findIndex(s=>t<s.t1);if(i<0)i=S.length-1;const s=S[i];c.save();s.f(t,cl((t-s.t0)/(Math.min(s.t1,T)-s.t0)),s.t0,s.t1);c.restore();
 const last=i==S.length-1;if(!last)c.drawImage(VIG,0,0);if(!last)c.drawImage(GRAIN,0,0);
 // volet feuille entre les scènes
 for(let j=1;j<S.length;j++){const d=(t-S[j].t0)/.3;if(Math.abs(d)<1){c.save();const x=lerp(-1,1,(d+1)/2)*(W+900);for(const[o,k]of[[0,j%2?OR:GR],[-120,YE],[120,j%2?GR:OR]]){}
   c.translate(W/2+x*1.0,0);for(const[o,k,w]of[[0,YE,W+760],[0,j%2?GR:OR,W+560]]){c.beginPath();c.moveTo(-w/2-160,H+20);c.quadraticCurveTo(-w/2+120,H/2,-w/2+160,-20);c.lineTo(w/2+160,-20);c.quadraticCurveTo(w/2+120,H/2,w/2-160,H+20);c.closePath();fs_(k,0)}c.restore()}}
 if(!last){c.save();c.beginPath();c.roundRect(1300,24,116,116,24);c.clip();c.drawImage(LOGO,1300,24,116,116);c.restore();c.beginPath();c.roundRect(1300,24,116,116,24);fs_(null,4,OR)}
 caption(t)}
(async()=>{LOGO=await loadImage('../../logos/graine-de-sagesse-logo.jpg');const k=createCanvas(8,8),x=k.getContext('2d');x.drawImage(LOGO,0,0,40,40,0,0,8,8);const d=x.getImageData(4,4,1,1).data;LBG=`rgb(${d[0]},${d[1]},${d[2]})`;
 const m=process.argv[2],cv=createCanvas(W,H);c=cv.getContext('2d');
 if(m=='sheet'){const ts=process.argv[4]?process.argv[4].split(',').map(Number):S.flatMap(s=>[.3,.75].map(q=>lerp(s.t0,Math.min(s.t1,T),q)));const cols=+process.argv[5]||4,w=W/cols*1.4|0,h=w*.75|0,sh=createCanvas(w*cols,h*Math.ceil(ts.length/cols)),y=sh.getContext('2d');const t0=Date.now();ts.forEach((t,i)=>{frame(t);y.drawImage(cv,(i%cols)*w,(i/cols|0)*h,w,h)});console.log('ms/img',(Date.now()-t0)/ts.length,S.map(s=>s.t0.toFixed(1)).join(' '),T);fs.writeFileSync(process.argv[3],sh.toBuffer('image/jpeg',88));return}
 if(m=='still'){frame(+process.argv[4]);fs.writeFileSync(process.argv[3],cv.toBuffer('image/jpeg',92));return}
 const N=Math.round(T*30),a=Math.round(N*process.argv[4]),b=Math.round(N*process.argv[5]);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-crf','18','-threads','2',process.argv[3]],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<b;i++){frame(i/30);if(!ff.stdin.write(Buffer.from(cv.data())))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('ok',a,b)})();
