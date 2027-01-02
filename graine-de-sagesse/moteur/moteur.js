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
 aminata:{r:84,skin:'#9A5B2D',sh:'#824A23',legs:92,tor:122,sw:46,arm:[60,57],aw:25},
 papa:{r:88,skin:'#8A4F27',sh:'#744020',legs:285,tor:190,sw:76,arm:[102,96],aw:38},
 mamie:{r:88,skin:'#A3622F',sh:'#8A5025',legs:235,tor:180,sw:68,arm:[96,90],aw:34},
 yao:{r:90,skin:'#8A5229',sh:'#73421E',legs:102,tor:134,sw:51,arm:[66,62],aw:27},
 ami:{r:88,skin:'#7C4722',sh:'#6A3A1A',legs:105,tor:130,sw:50,arm:[66,62],aw:26}};
const KID=['kofi','fille','ami','aminata','yao'];
const shorts=(k,o)=>k=='yao'?'#2C4F6B':o.fete?'#FBEFD0':'#B98F4C';
function head(k,o){const p=CH[k],r=p.r,{lx=0,ly=0,mood=0,ang=0,open=0,blink=0,tear=0,lid=0}=o;const X=lx*r*.24,Y=ly*r*.16;
 if(k=='awa'){ell(-lx*22,-r*1.22,r*.52,r*.42,'#3A2114',6);}
 if(k=='fille'){ell(-r*.86,-r*.62,r*.36,r*.36,'#24150C');ell(r*.86,-r*.62,r*.36,r*.36,'#24150C');ell(-r*.66,-r*.45,14,14,OR,4);ell(r*.66,-r*.45,14,14,OR,4)}
 if(k=='aminata')for(const s of[-1,1]){for(let i=0;i<5;i++)ell(s*(r*.96+Math.sin(i*.7)*7),-r*.25+i*r*.27,r*.17,r*.17,'#24150C',5);ell(s*(r*1.0),r*1.06,10,10,s<0?OR:GR,4);ell(s*(r*.99),r*1.24,10,10,YE,4)}
 if(k=='mamie'){ell(-r*.9,-r*.1,r*.2,r*.3,'#E4DED2',5);ell(r*.9,-r*.1,r*.2,r*.3,'#E4DED2',5)}
 if(k=='papi'){ell(-r*.9,0,r*.24,r*.34,'#EDE8DC',5);ell(r*.9,0,r*.24,r*.34,'#EDE8DC',5)}
 for(const s of[-1,1]){ell(s*r*.98-X*.4,r*.14,r*.18,r*.23,p.skin);ell(s*r*.98-X*.4,r*.16,r*.07,r*.11,p.sh,0);if(k=='awa'||k=='mamie'||k=='aminata')ell(s*r*1.0-X*.4,r*.46,11,14,YE,4)}
 // visage
 const j=KID.includes(k)?1:1.1;
 c.beginPath();c.moveTo(-r,-r*.1);c.bezierCurveTo(-r,-r*1.35,r,-r*1.35,r,-r*.1);c.bezierCurveTo(r,r*.62,r*.5,r*j,0,r*j);c.bezierCurveTo(-r*.5,r*j,-r,r*.62,-r,-r*.1);c.closePath();fs_(p.skin,7);
 c.save();c.clip();ell(-lx*30-r*.75,r*.35,r*.5,r*1.1,p.sh+'66',0);
 ell(-r*.52+X,r*.42,r*.2,r*.13,'#E0683A55',0);ell(r*.52+X,r*.42,r*.2,r*.13,'#E0683A55',0);
 if(k=='papi'){c.beginPath();c.moveTo(-r*1.2,r*.12);c.quadraticCurveTo(-r*.75,r*.5,-r*.42+X,r*.42);c.quadraticCurveTo(X,r*.26,r*.42+X,r*.42);c.quadraticCurveTo(r*.75,r*.5,r*1.2,r*.12);c.lineTo(r*1.2,r*1.5);c.lineTo(-r*1.2,r*1.5);c.closePath();fs_('#F3EFE4',5,'#B9AE98')}
 if(k=='papa'){c.beginPath();c.moveTo(-r*1.2,r*.2);c.quadraticCurveTo(-r*.8,r*.62,-r*.44+X,r*.5);c.quadraticCurveTo(X,r*.36,r*.44+X,r*.5);c.quadraticCurveTo(r*.8,r*.62,r*1.2,r*.2);c.lineTo(r*1.2,r*1.5);c.lineTo(-r*1.2,r*1.5);c.closePath();fs_('#2E1B10',0)}
 c.restore();
 if(k=='papa'){ell(X*1.15,r*.68+Y*.8,r*.36,r*.2,p.skin,0)}
 // cheveux / coiffe
 if(KID.includes(k)||k=='papa'){c.beginPath();c.moveTo(-r*1.01,-r*.02);c.bezierCurveTo(-r*1.06,-r*1.42,r*1.06,-r*1.42,r*1.01,-r*.02);c.quadraticCurveTo(r*.86,-r*.34,r*.62+X,-r*.5+Y);c.quadraticCurveTo(X,-r*.72+Y,-r*.62+X,-r*.5+Y);c.quadraticCurveTo(-r*.86,-r*.34,-r*1.01,-r*.02);c.closePath();fs_('#24150C',7);
  if(k=='fille'||k=='aminata'){for(const q of[-.45,0,.45]){c.beginPath();c.moveTo(q*r*.6,-r*1.03);c.quadraticCurveTo(q*r*1.0+X*.5,-r*.85,q*r*1.1+X,-r*.6+Y);fs_(null,4,'#7A4A28')}}
  else for(let i=0;i<9;i++)ell((i-4)*r*.13,-r*.86+Math.abs(i-4)*r*.022+(i%2)*9,5,4,'#4A3020',0)}
 if(k=='awa'){c.beginPath();c.moveTo(-r*1.05,-r*.08);c.bezierCurveTo(-r*1.22,-r*1.5,r*1.22,-r*1.5,r*1.05,-r*.08);c.quadraticCurveTo(r*.7+X,-r*.52+Y,X,-r*.56+Y);c.quadraticCurveTo(-r*.7+X,-r*.52+Y,-r*1.05,-r*.08);c.closePath();fs_(OR,7);
  for(const q of[.72,.9,1.05]){c.beginPath();c.moveTo(-r*(1.02-(q-.7)*.7),-r*(q-.38));c.quadraticCurveTo(X*.7,-r*(q+.12),r*(1.02-(q-.7)*.7),-r*(q-.38));fs_(null,4,'#A83C12')}
  at(r*.5+X*.5,-r*.98,1,()=>{ell(-20,-12,26,15,'#E86A2C',5,-.6);ell(20,-12,26,15,'#E86A2C',5,.6);ell(0,0,13,12,OR,5)})}
 if(k=='mamie'){c.beginPath();c.moveTo(-r*1.05,-r*.16);c.bezierCurveTo(-r*1.2,-r*1.45,r*1.2,-r*1.45,r*1.05,-r*.16);c.quadraticCurveTo(r*.7+X,-r*.58+Y,X,-r*.62+Y);c.quadraticCurveTo(-r*.7+X,-r*.58+Y,-r*1.05,-r*.16);c.closePath();fs_('#5F8A4A',7);c.save();c.clip();for(const[a,b]of[[-.55,-.75],[0,-.95],[.55,-.75],[-.25,-1.15],[.28,-1.15]]){ell(a*r,b*r,10,10,YE,0);ell(a*r,b*r,4.5,4.5,OR,0)}c.restore();
  ell(-r*.62,-r*1.12,r*.3,r*.2,'#6F9C55',5.5,-.7);ell(-r*.3,-r*1.27,r*.3,r*.2,'#6F9C55',5.5,-.2);ell(-r*.5,-r*1.08,13,12,'#5F8A4A',5);
  for(const s of[-1,1]){c.beginPath();c.moveTo(s*r*.74+X,r*.02+Y);c.lineTo(s*r*.86+X,-r*.03+Y);c.moveTo(s*r*.74+X,r*.09+Y);c.lineTo(s*r*.86+X,r*.12+Y);fs_(null,3,p.sh)}}
 if(k=='papi'){c.beginPath();c.moveTo(-r*.98,-r*.4);c.bezierCurveTo(-r*.95,-r*1.42,r*.95,-r*1.42,r*.98,-r*.4);c.quadraticCurveTo(0,-r*.72+Y,-r*.98,-r*.4);c.closePath();fs_(GR,7);
  c.beginPath();for(let i=0;i<=12;i++){const a=-1+i/6,yy=-r*(.72+.14*(1-a*a))+(i%2?-9:9);i?c.lineTo(a*r*.86,yy):c.moveTo(a*r*.86,yy)}fs_(null,6,YE);
  for(const q of[-.3,.0]){} c.beginPath();c.moveTo(-r*.35+X,-r*.38+Y);c.quadraticCurveTo(X,-r*.45+Y,r*.35+X,-r*.38+Y);fs_(null,3.5,p.sh)}
 if(k=='yao'){c.beginPath();c.moveTo(-r*1.0,-r*.12);c.bezierCurveTo(-r*1.02,-r*.7,-r*.98,-r*1.0,-r*.92,-r*1.32);c.quadraticCurveTo(0,-r*1.56,r*.92,-r*1.32);c.bezierCurveTo(r*.98,-r*1.0,r*1.02,-r*.7,r*1.0,-r*.12);c.quadraticCurveTo(r*.88,-r*.4,r*.7+X,-r*.54+Y);c.quadraticCurveTo(X,-r*.64+Y,-r*.7+X,-r*.54+Y);c.quadraticCurveTo(-r*.88,-r*.4,-r*1.0,-r*.12);c.closePath();fs_('#24150C',7);for(let i=0;i<16;i++)ell((i%8-3.5)*r*.215,-r*(1.0+.2*(i/8|0))-(i%2)*7,5,4,'#4A3020',0);
  for(const q of[-1,1])for(const d of[0,1])ell(q*r*(.56+d*.13)+X,r*(.3+d*.05)+Y,3.2,3.2,p.sh,0)}
 // yeux
 const cb=KID.includes(k),ew=cb?.2:.165,eh=cb?.25:.19,ey=cb?.06:.02;
 for(const s of[-1,1]){const x=s*r*.4+X,y=r*ey+Y;const q=cl(Math.max(blink,lid));
  if(q>.86){c.beginPath();c.moveTo(x-r*ew,y);c.quadraticCurveTo(x,y+r*.12,x+r*ew,y);fs_(null,6)}
  else{c.save();c.beginPath();c.ellipse(x,y,r*ew,r*eh,0,0,7);c.fillStyle='#FFFDF6';c.fill();c.clip();const px=x+lx*r*.07,py=y+ly*r*.1;ell(px,py,r*ew*.7,r*eh*.74,'#3A1D0C',0);ell(px,py,r*ew*.36,r*eh*.4,'#140903',0);ell(px-r*.045,py-r*.07,r*.045,r*.05,'#fff',0);ell(px+r*.05,py+r*.05,r*.02,r*.022,'#fff',0);
   if(q>0){c.fillStyle=p.skin;c.fillRect(x-r*.3,y-r*.3,r*.6,r*(.3-eh)+2*r*eh*q)}c.restore();
   c.beginPath();c.ellipse(x,y,r*ew,r*eh,0,0,7);fs_(null,3.5);
   const ty=y-r*eh+2*r*eh*q;c.beginPath();if(q<.05)c.ellipse(x,y,r*ew,r*eh,0,Math.PI*1.08,Math.PI*1.92);else{const w=r*ew*Math.sqrt(Math.max(0,1-(1-2*q)**2));c.moveTo(x-w,ty);c.lineTo(x+w,ty)}fs_(null,6.5);
   if(['awa','fille','aminata','mamie'].includes(k)){c.beginPath();c.moveTo(x+s*r*ew*.9,y-r*eh*.45);c.lineTo(x+s*r*ew*1.35,y-r*eh*.8);fs_(null,5)}}
  // sourcils
  const sad=cl(-mood),by=y-r*eh-r*.13-(mood>0?mood*4:0);c.beginPath();c.moveTo(x-s*r*.17,by+ang*r*.13-sad*r*.12);c.quadraticCurveTo(x,by-r*.07+ang*4,x+s*r*.2,by+r*.04-ang*r*.07+sad*r*.05);fs_(null,k=='papi'?10:7.5,k=='papi'||k=='mamie'?'#F3EFE4':'#24150C');
  if(tear>0){const q2=(tear*1.0)%1;ell(x+s*4,y+r*eh+q2*r*.5,6.5,10,'#8FD0EE',2.5,0,'#4B93B8')}}
 if(k=='mamie'){for(const s of[-1,1])ell(s*r*.4+X,r*.03+Y,r*.27,r*.25,null,5.5,0,'#8A5A2E');c.beginPath();c.moveTo(X-r*.13,r*.01+Y);c.quadraticCurveTo(X,-r*.06+Y,X+r*.13,r*.01+Y);fs_(null,5,'#8A5A2E')}
 // nez + bouche
 c.beginPath();c.moveTo(X*1.35-r*.1,r*.32+Y);c.quadraticCurveTo(X*1.35,r*.42+Y,X*1.35+r*.1,r*.32+Y);fs_(null,5.5);
 const mx=X*1.15,my=r*(cb?.62:.64)+Y*.8,mw=r*(.27+.05*Math.max(0,mood)-.05*open);
 if(k=='papi'){c.beginPath();c.moveTo(mx,my-r*.14);c.bezierCurveTo(mx+r*.2,my-r*.24,mx+r*.4,my-r*.05,mx+r*.46,my+r*.05);c.quadraticCurveTo(mx+r*.2,my+r*.02,mx,my-r*.05);c.quadraticCurveTo(mx-r*.2,my+r*.02,mx-r*.46,my+r*.05);c.bezierCurveTo(mx-r*.4,my-r*.05,mx-r*.2,my-r*.24,mx,my-r*.14);c.closePath();fs_('#FFFCF3',4,'#B9AE98')}
 const cv=mood*r*.13;
 if(open>.12){const oh=r*(.06+.24*open);c.save();c.beginPath();c.moveTo(mx-mw,my-cv*.4);c.quadraticCurveTo(mx,my-cv*.1+(ang?-6:0),mx+mw,my-cv*.4);c.bezierCurveTo(mx+mw*.8,my+oh*1.5,mx-mw*.8,my+oh*1.5,mx-mw,my-cv*.4);c.closePath();c.fillStyle='#5E1710';c.fill();c.save();c.clip();ell(mx,my+oh*1.25,mw*.62,oh*.6,'#D9604F',0);c.fillStyle='#fff';c.fillRect(mx-mw*.8,my-r*.1,mw*1.6,r*.115);c.restore();c.beginPath();c.moveTo(mx-mw,my-cv*.4);c.quadraticCurveTo(mx,my-cv*.1+(ang?-6:0),mx+mw,my-cv*.4);c.bezierCurveTo(mx+mw*.8,my+oh*1.5,mx-mw*.8,my+oh*1.5,mx-mw,my-cv*.4);c.closePath();c.lineWidth=5;c.strokeStyle=O;c.stroke();c.restore()}
 else{c.beginPath();c.moveTo(mx-mw,my-cv*.6);c.quadraticCurveTo(mx,my+cv*1.4,mx+mw,my-cv*.6);fs_(null,6)}
}
const ik=(a,b,l1,l2,d)=>{let dx=b[0]-a[0],dy=b[1]-a[1],D=Math.hypot(dx,dy);const m=(l1+l2)*.995;if(D>m){b=[a[0]+dx/D*m,a[1]+dy/D*m];dx=b[0]-a[0];dy=b[1]-a[1];D=m}const q=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-q*q));return[[a[0]+dx/D*q-dy/D*h*-d,a[1]+dy/D*q+dx/D*h*-d],b]};
function arm(k,s,hand,col,o={}){const p=CH[k],sh=[s*p.sw,-p.legs-p.tor+26];const D0=Math.hypot(hand[0]-sh[0],hand[1]-sh[1])/(p.arm[0]+p.arm[1])*1.04,z=hand[1]<sh[1]-40?cl(D0,1,1.5):1;const[e,h]=ik(sh,hand,p.arm[0]*z,p.arm[1]*z,o.bend??s);
 const M=[lerp(e[0],(sh[0]+h[0])/2,-.35),lerp(e[1],(sh[1]+h[1])/2,-.35)];
 if(o.long){limb([sh,M,h],p.aw,p.skin);const w=[lerp(sh[0],h[0],.8)*.5+e[0]*.5,lerp(sh[1],h[1],.8)*.5+e[1]*.5];limb([sh,M,[lerp(e[0],h[0],.6),lerp(e[1],h[1],.6)]],p.aw+12,col)}
 else{limb([sh,M,h],p.aw-4,p.skin);limb([sh,[lerp(sh[0],e[0],.55),lerp(sh[1],e[1],.55)]],p.aw+8,col)}
 ell(h[0],h[1],p.aw*.62,p.aw*.6,p.skin,5.5);ell(h[0]-s*p.aw*.35,h[1]-p.aw*.42,p.aw*.22,p.aw*.34,p.skin,4.5,-s*.5);return h}
// o: hl,hr mains (coord locales), walk phase, tilt, prop fonctions
function person(k,x,y,s,o,flip){const L0=CH[k].legs;if(o.legs)CH[k].legs=o.legs;person_(k,x,y,s,o,flip);CH[k].legs=L0}
function person_(k,x,y,s,o,flip){const p=CH[k];at(x,y,flip?[-s,s]:s,()=>{
 const sh=o.noShadow?0:1;if(sh)ell(0,4,p.sw*1.9,16,'#4A2A1233',0);
 const br=Math.sin((o.t||0)*2.4+k.length)*2.2,hip=-p.legs,top=-p.legs-p.tor+br,w=o.walk||0,bob=o.walk!=null?Math.abs(Math.sin(w))*-7:0;
 c.translate(0,bob);
 const uni=o.fete&&k=='kofi'?'#E8702A':{kofi:'#E0BE7C',ami:'#E0BE7C',fille:'#9CC3DC',aminata:'#F2C14E',yao:'#3C93B8'}[k];
 if(uni){ if(k=='kofi'&&o.bag)rr(-p.sw-26,top+18,64,112,20,OR);
  if(o.pose=='genoux'){for(const q of[-1,1])ell(q*30,-16,30,20,o.fete?'#FBEFD0':p.skin,6)}
  else if(o.pose=='assis'){for(const q of[-1,1]){limb([[q*28,hip+8],[q*31,-14]],27,p.skin);rr(q*31-22,-24,46,24,[14,16,6,6],'#7A3A16',5.5)}}
  else for(const q of[-1,1]){const a=o.walk!=null?Math.sin(w)*q*30:0,ly=o.walk!=null?Math.max(0,Math.cos(w)*q)*-14:0;limb([[q*22,hip],[q*24+a*.5,hip+52],[q*24+a,-14+ly-bob]],26,p.skin);rr(q*24+a-20,-24+ly-bob,46,24,[14,16,6,6],k=='fille'?'#fff':'#7A3A16',5.5)}
  if(k=='aminata'||o.pose=='genoux'){}else if(k=='fille')P([[-46,hip-20],[46,hip-20],[66,hip+46],[-66,hip+46]],'#3F6E93');else if(o.pose=='assis')P([[-50,hip-24],[50,hip-24],[58,hip+30],[0,hip+34],[-58,hip+30]],shorts(k,o));else P([[-50,hip-24],[50,hip-24],[54,hip+36],[4,hip+38],[0,hip+14],[-4,hip+38],[-54,hip+36]],shorts(k,o));
  if(o.hl&&o.backL)arm(k,-1,o.hl,uni);
  P([[-p.sw,top+16],[-p.sw+8,top,-20,top-2],[20,top-2],[p.sw-8,top,p.sw,top+16],[52,hip-6],[0,hip+6,-52,hip-6]],uni,7);
  P([[-24,top-3],[0,top+30],[24,top-3]],p.skin,5.5);P([[-26,top-4],[-34,top+24],[0,top+34]],'#F3DCA8'.replace('F3DCA8',k=='fille'?'E8F3FA':'F3DCA8'),5);P([[26,top-4],[34,top+24],[0,top+34]],k=='fille'?'#E8F3FA':'#F3DCA8',5);
  if(o.fete||k=='aminata'||k=='yao')tenue(k,p,top,hip,uni);else for(const q of[56,84])ell(0,top+q,4,4,O,0);
  if(k=='kofi'&&o.bag){for(const q of[-1,1]){c.beginPath();c.moveTo(q*36,top+4);c.quadraticCurveTo(q*46,top+50,q*40,top+92);fs_(null,17);c.beginPath();c.moveTo(q*36,top+4);c.quadraticCurveTo(q*46,top+50,q*40,top+92);fs_(null,9,GR)}}
 }else if(k=='awa'){for(const q of[-1,1])ell(q*30,-8,26,12,'#7A3A16',5);
  const sw=Math.sin((o.t||0)*1.7)*4;c.beginPath();c.moveTo(-56,hip-16);c.bezierCurveTo(-84,hip+90,-76,-60,-72+sw,-18);c.quadraticCurveTo(0,-4,72+sw,-18);c.bezierCurveTo(76,-60,84,hip+90,56,hip-16);c.closePath();c.save();fs_(GR,0);c.clip();
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const X=-66+j*44+(i%2)*22,Y=hip+14+i*54;ell(X,Y,15,15,YE,0);ell(X,Y,8,8,OR,0)}c.fillStyle=GD;c.fillRect(-100,-46,200,10);c.restore();c.beginPath();c.moveTo(-56,hip-16);c.bezierCurveTo(-84,hip+90,-76,-60,-72+sw,-18);c.quadraticCurveTo(0,-4,72+sw,-18);c.bezierCurveTo(76,-60,84,hip+90,56,hip-16);c.closePath();fs_(null,7);
  if(o.hl&&o.backL)arm(k,-1,o.hl,OR);
  c.beginPath();c.moveTo(-p.sw,top+20);c.quadraticCurveTo(-52,top,-24,top-2);c.lineTo(24,top-2);c.quadraticCurveTo(52,top,p.sw,top+20);c.bezierCurveTo(56,top+90,50,top+120,64,hip+4);c.quadraticCurveTo(0,hip+22,-64,hip+4);c.bezierCurveTo(-50,top+120,-56,top+90,-p.sw,top+20);c.closePath();fs_(OR,7);
  c.beginPath();c.moveTo(-30,top-4);c.quadraticCurveTo(0,top+62,30,top-4);c.closePath();fs_(p.skin,5.5);c.beginPath();c.moveTo(-38,top+2);c.quadraticCurveTo(0,top+84,38,top+2);fs_(null,5,YE);
  for(let i=0;i<7;i++){const a=.35+i*.4;ell(Math.cos(a)*31,top+4+Math.sin(a)*24,5.5,5.5,i%2?YE:GR,2.5)}
 }else if(k=='papa'||k=='mamie'){corps(k,p,top,hip,o)
 }else{for(const q of[-1,1])ell(q*32,-8,28,13,'#7A3A16',5);
  if(o.hl&&o.backL)arm(k,-1,o.hl,'#FBEFD0',{long:1});
  c.beginPath();c.moveTo(-p.sw,top+22);c.quadraticCurveTo(-54,top,-24,top-2);c.lineTo(24,top-2);c.quadraticCurveTo(54,top,p.sw,top+22);c.bezierCurveTo(82,hip-20,98,-120,92,-26);c.quadraticCurveTo(0,-8,-92,-26);c.bezierCurveTo(-98,-120,-82,hip-20,-p.sw,top+22);c.closePath();fs_('#FBEFD0',7);
  P([[-24,top],[-20,top+110],[0,top+128],[20,top+110],[24,top]],GR,5);for(let i=0;i<4;i++)ell(0,top+26+i*24,6,6,YE,2.5);
  for(const q of[-1,1]){c.beginPath();c.moveTo(q*44,hip+30);c.quadraticCurveTo(q*52,-140,q*48,-34);fs_(null,4,'#D8C391')}}
 if(o.pose=='assis')genoux(k,hip,o);
 limb([[0,top+6],[0,top-16]],k=='papi'?40:36,p.sh);
 if(o.mid)o.mid(top);
 const hr=p.r*(KID.includes(k)?.94:1.0);
 at(o.hx||0,top-hr+(o.hy||0),1,()=>head(k,o),o.tilt||0);
 const col=uni||({awa:OR,papa:GR,mamie:'#A8455F'}[k]||'#FBEFD0'),lg={long:k=='papi'||k=='mamie'};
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
let LOGO,LBG,CUT;
/* ---------- tenues ajoutées le 01/01/2027 ---------- */
function motif(pts,f,bb){c.save();f();c.clip();for(const[x,y]of pts){ell(x,y,11,11,bb[0],0);ell(x,y,5,5,bb[1],0)}c.restore()}
function tenue(k,p,top,hip,uni){
 if(k=='yao'){const d=()=>{c.beginPath();c.moveTo(-p.sw,top+16);c.quadraticCurveTo(-p.sw+8,top,-20,top-2);c.lineTo(20,top-2);c.quadraticCurveTo(p.sw-8,top,p.sw,top+16);c.lineTo(54,hip+4);c.quadraticCurveTo(0,hip+14,-54,hip+4);c.closePath()};d();fs_(uni,0);c.save();d();c.clip();c.fillStyle='#FFF6E0';c.fillRect(-80,top+46,160,46);c.fillStyle=YE;c.fillRect(-80,top+40,160,7);c.fillRect(-80,top+91,160,7);c.restore();d();fs_(null,7);txt('7',0,top+72,42,'#2C4F6B');c.beginPath();c.moveTo(-26,top-3);c.quadraticCurveTo(0,top+34,26,top-3);c.closePath();fs_(p.skin,5.5);c.beginPath();c.moveTo(-30,top-2);c.quadraticCurveTo(0,top+44,30,top-2);fs_(null,7,YE);return}
 if(k=='aminata'){const d=()=>{c.beginPath();c.moveTo(-44,hip-26);c.quadraticCurveTo(-58,hip+10,-74,hip+44);c.quadraticCurveTo(0,hip+58,74,hip+44);c.quadraticCurveTo(58,hip+10,44,hip-26);c.closePath()};d();fs_(uni,7);motif([[-44,hip+18],[-15,hip+22],[15,hip+22],[44,hip+18],[-28,hip-4],[0,hip],[28,hip-4]],d,[OR,GR]);d();fs_(null,7);rr(-46,hip-34,92,16,7,GR,5);return}
 const d=()=>{c.beginPath();c.moveTo(-p.sw,top+16);c.quadraticCurveTo(-p.sw+8,top,-20,top-2);c.lineTo(20,top-2);c.quadraticCurveTo(p.sw-8,top,p.sw,top+16);c.lineTo(62,hip+18);c.quadraticCurveTo(0,hip+30,-62,hip+18);c.closePath()};
 d();fs_(uni,7);const pt=[];for(let i=0;i<5;i++)for(let j=0;j<4;j++)pt.push([-52+j*35+(i%2)*17,top+22+i*34]);motif(pt,d,[YE,GD]);d();fs_(null,7);
 P([[-24,top-3],[0,top+30],[24,top-3]],p.skin,5.5);P([[-13,top+22],[13,top+22],[10,top+80],[-10,top+80]],GR,5);for(const q of[36,52,68])ell(0,top+q,4,4,YE,0);c.beginPath();c.moveTo(-28,top-3);c.quadraticCurveTo(0,top+56,28,top-3);fs_(null,6,YE)}
function corps(k,p,top,hip,o){
 if(k=='papa'){for(const q of[-1,1]){limb([[q*30,hip],[q*31,-28]],44,'#6B4A30');rr(q*32-28,-26,58,28,[16,16,6,6],'#3A2114',5.5)}
  if(o.hl&&o.backL)arm(k,-1,o.hl,GR);
  const d=()=>{c.beginPath();c.moveTo(-p.sw,top+22);c.quadraticCurveTo(-54,top,-24,top-2);c.lineTo(24,top-2);c.quadraticCurveTo(54,top,p.sw,top+22);c.lineTo(68,hip+26);c.quadraticCurveTo(0,hip+36,-68,hip+26);c.closePath()};d();fs_(GR,7);c.save();d();c.clip();for(let i=0;i<5;i++)for(let j=0;j<4;j++)leaf(-70+j*44+(i%2)*22,top+34+i*44,30,11,-.6,i%2?YE:'#F0A05A');c.restore();d();fs_(null,7);
  P([[-26,top-3],[0,top+40],[26,top-3]],p.skin,5.5);P([[-28,top-5],[-38,top+26],[0,top+44]],'#F7E6B8',5);P([[28,top-5],[38,top+26],[0,top+44]],'#F7E6B8',5);for(const q of[72,106,140])ell(0,top+q,5,5,'#F7E6B8',2.5);return}
 for(const q of[-1,1])ell(q*30,-8,26,12,'#7A3A16',5);if(o.hl&&o.backL)arm(k,-1,o.hl,'#A8455F',{long:1});
 const d=()=>{c.beginPath();c.moveTo(-p.sw,top+22);c.quadraticCurveTo(-52,top,-24,top-2);c.lineTo(24,top-2);c.quadraticCurveTo(52,top,p.sw,top+22);c.bezierCurveTo(78,hip-20,96,-110,92,-22);c.quadraticCurveTo(0,-4,-92,-22);c.bezierCurveTo(-96,-110,-78,hip-20,-p.sw,top+22);c.closePath()};d();fs_('#A8455F',7);
 const pt=[];for(let i=0;i<7;i++)for(let j=0;j<5;j++)pt.push([-88+j*44+(i%2)*22,top+96+i*50]);motif(pt,d,['#E8A06A',YE]);c.save();d();c.clip();c.fillStyle=YE;c.fillRect(-110,-44,220,12);c.restore();d();fs_(null,7);
 c.beginPath();c.moveTo(-32,top-4);c.quadraticCurveTo(0,top+56,32,top-4);c.closePath();fs_(p.skin,5.5);c.beginPath();c.moveTo(-40,top+2);c.quadraticCurveTo(0,top+82,40,top+2);fs_(null,7,YE)}
/* ---------- accessoires ajoutés ---------- */
const halo=(x,y,r,a=.8,col='255,214,110')=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
// graine dorée : symbole de la parole qu'on garde
function graine(x,y,s,t=0){halo(x,y,95*s*(1+.08*Math.sin(t*4)),.75);at(x,y,s,()=>{c.beginPath();c.moveTo(0,-36);c.bezierCurveTo(30,-10,30,30,0,32);c.bezierCurveTo(-30,30,-30,-10,0,-36);c.closePath();fs_('#FFCB45',5.5);c.beginPath();c.moveTo(-11,4);c.quadraticCurveTo(-12,18,-2,22);fs_(null,5,'#FFF3C4');c.beginPath();c.moveTo(0,-34);c.quadraticCurveTo(-2,-48,2,-58);fs_(null,6,GD);leaf(2,-56,36,13,-.7,GR);leaf(2,-56,32,12,Math.PI+.75,GR)},Math.sin(t*2)*.1)}
function voiture(x,y,s,o={}){at(x,y,s,()=>{if(!o.vole)ell(0,4,110,12,'#4A2A1233',0);P([[-100,-26],[-100,-60],[-62,-66],[-38,-108],[34,-108],[62,-66],[98,-58],[104,-26]],o.col||'#D8332A',7);P([[-44,-68],[-28,-96],[-4,-96],[-4,-68]],'#CDE9F1',5);P([[10,-68],[10,-96],[28,-96],[44,-68]],'#CDE9F1',5);ell(92,-48,8,8,YE,4);c.beginPath();c.moveTo(-94,-44);c.lineTo(72,-44);fs_(null,5,'#F7B0A0');
  const wh=(a,b,r=0)=>at(a,b,1,()=>{ell(0,0,25,25,'#2B1A10',5);ell(0,0,11,11,'#EAD9B0',4);c.beginPath();c.moveTo(-9,0);c.lineTo(9,0);fs_(null,3)},r);wh(-56,-22,o.rot||0);if(!o.casse)wh(58,-22,o.rot||0);else{ell(58,-26,8,8,'#5A3A22',4);c.beginPath();c.moveTo(-6,-64);c.lineTo(4,-50);c.lineTo(-8,-40);c.lineTo(2,-26);fs_(null,4.5)}},o.r||0)}
const roue=(x,y,s,r)=>at(x,y,s,()=>{ell(0,0,25,25,'#2B1A10',5);ell(0,0,11,11,'#EAD9B0',4);c.beginPath();c.moveTo(-9,0);c.lineTo(9,0);fs_(null,3)},r);
function cadeau(x,y,s,ouv=0,t=0){at(x,y,s,()=>{ell(0,2,105,13,'#4A2A1233',0);rr(-90,-130,180,130,8,OR,7);c.fillStyle=YE;c.fillRect(-16,-127,32,124);c.beginPath();c.moveTo(-16,-127);c.lineTo(-16,-3);c.moveTo(16,-127);c.lineTo(16,-3);fs_(null,4);at(ouv*330,-130-ouv*900,1,()=>{rr(-102,-36,204,42,8,'#E8772F',7);c.fillStyle=YE;c.fillRect(-17,-33,34,36);ell(-30,-52,32,18,YE,6,.45);ell(30,-52,32,18,YE,6,-.45);ell(0,-42,13,12,YE,5)},ouv*1.1)})}
function fauteuil(x,y,s){at(x,y,s,()=>{c.beginPath();c.moveTo(-120,-20);c.bezierCurveTo(-170,-420,-110,-520,0,-520);c.bezierCurveTo(110,-520,170,-420,120,-20);c.closePath();fs_('#C98A4A',8);c.save();c.clip();for(let i=-8;i<9;i++){c.beginPath();c.moveTo(i*30-260,-540);c.lineTo(i*30+260,0);c.moveTo(i*30+260,-540);c.lineTo(i*30-260,0);fs_(null,4,'#A9693A')}c.restore();c.beginPath();c.moveTo(-120,-20);c.bezierCurveTo(-170,-420,-110,-520,0,-520);c.bezierCurveTo(110,-520,170,-420,120,-20);fs_(null,20);c.beginPath();c.moveTo(-120,-20);c.bezierCurveTo(-170,-420,-110,-520,0,-520);c.bezierCurveTo(110,-520,170,-420,120,-20);fs_(null,10,'#E0A868');rr(-128,-190,256,60,16,'#B5743C',7);for(const q of[-1,1])rr(q*112-13,-150,26,152,6,'#8A5A2E',6)})}
const fanions=(x0,y0,x1,y1,n,t)=>{const f=q=>[lerp(x0,x1,q),lerp(y0,y1,q)+Math.sin(q*Math.PI)*62];c.beginPath();for(let i=0;i<=20;i++){const p=f(i/20);i?c.lineTo(...p):c.moveTo(...p)}fs_(null,4);for(let i=0;i<n;i++){const[a,b]=f((i+.5)/n);at(a,b,1,()=>P([[-22,0],[22,0],[0,46]],[OR,YE,GR,'#A8455F'][i%4],5),Math.sin(t*2+i)*.08)}};
const conf=(t,n=40,y1=H)=>{for(let i=0;i<n;i++){const x=(i*211)%W+Math.sin(t*2+i)*24,y=((i*137+t*(150+i%5*30))%(y1+80))-40;at(x,y,1,()=>{c.fillStyle=[OR,YE,GR,'#A8455F','#fff'][i%5];c.fillRect(-7,-5,14,10)},t*3+i)}};
// élève vu de dos
function dos(k,x,y,s,t,lev=0){const p=CH[k],r=p.r,u=k=='fille'||k=='aminata'?'#9CC3DC':'#E0BE7C';at(x,y,s,()=>{c.beginPath();c.moveTo(-95,160);c.bezierCurveTo(-95,20,-60,0,0,0);c.bezierCurveTo(60,0,95,20,95,160);c.closePath();fs_(u,7);if(lev>.02)for(const q of[-1,1]){const cl_=Math.sin(t*16+x)*7,hx=q*(22+cl_),hy=lerp(40,-228,lev);limb([[q*80,50],[q*165,lerp(60,-110,lev)],[hx,hy]],24,p.skin);ell(hx,hy,18,19,p.skin,5.5)}
  limb([[0,10],[0,-18]],36,p.sh);for(const q of[-1,1])ell(q*r*.95,-r*.85,r*.17,r*.22,p.skin,5.5);if(k=='fille')for(const q of[-1,1])ell(q*r*.82,-r*1.55,r*.36,r*.36,'#24150C');if(k=='aminata')for(const q of[-1,1])for(let i=0;i<4;i++)ell(q*r*.93,-r*.95+i*r*.27,r*.17,r*.17,'#24150C',5);
  ell(0,-r*.98,r*.96,r*.98,p.skin,7);c.save();c.beginPath();c.ellipse(0,-r*.98,r*.96,r*.98,0,0,7);c.clip();c.fillStyle='#24150C';c.fillRect(-r,-r*2.1,2*r,r*1.62);for(let i=0;i<12;i++)ell((i%6-2.5)*r*.3,-r*(1.1+.4*(i/6|0))-(i%2)*10,5,4,'#4A3020',0);c.restore();ell(0,-r*.98,r*.96,r*.98,null,7)})}
/* ---------- décors ajoutés ---------- */
Object.assign(BG,{
 fete:mk(2700,1200,(w,h)=>{c.fillStyle=grad(0,0,0,720,'#8CCBE0','#D6EEDC','#FFF0C4');c.fillRect(0,0,w,h);sun(1040,210,70,0);for(const[x,y,s]of[[420,130,1],[1500,110,1.1],[1880,230,.8]])at(x,y,s,()=>{for(const[a,b,r]of[[-60,8,36],[0,-8,52],[60,8,40]])ell(a,b,r*1.2,r*.8,'#ffffffcc',0)});P([[0,690],[600,600,1200,690],[1700,620,2100,680],[2400,620,2700,690],[2700,900],[0,900]],'#B5C46A',0);
  house(330,800,1.5,'#EFC06A',OR,GD);palm(770,800,1.1);tree(1420,815,1.5);house(1870,800,1.25,'#E99B6C','#9C5A3C','#8A5A2E');palm(2230,800,1.1);tree(2530,815,1.2);
  c.fillStyle=grad(0,770,0,h,'#E7B570','#D2985A');c.fillRect(0,790,w,h);for(let i=0;i<70;i++)ell(rnd()*w,830+rnd()*340,4+rnd()*9,3+rnd()*4,'#BB8245',0);for(let i=0;i<24;i++){const x=rnd()*w;for(const q of[-.5,0,.5])leaf(x,812,30,7,-1.57+q,GR)}grain(w,h,9000)}),
 nuit:mk(1700,1200,(w,h)=>{c.fillStyle=grad(0,0,0,800,'#1E2B52','#3D4878','#8C6A7E');c.fillRect(0,0,w,h);for(let i=0;i<70;i++){const r=1.5+rnd()*2.5;ell(rnd()*700,rnd()*520,r,r,'#FCEFB8',0)}ell(330,210,70,70,'#FCEFB8',0);ell(300,192,62,62,'#26345E',0);P([[0,700],[250,620,560,700],[700,900],[0,900]],'#34472F',0);at(190,830,1.05,()=>{P([[-34,0],[-20,-110,-34,-230],[34,-230],[22,-110,40,0]],'#4B3424',7);for(const[a,b,r]of[[-100,-270,90],[110,-275,92],[0,-350,118]]){ell(a,b,r,r*.86,'#2F4527',7)}});
  c.fillStyle='#D99A5A';c.fillRect(620,120,w,760);c.fillStyle='#C78246';c.fillRect(620,700,w,180);P([[560,130],[640,20],[w,20],[w,130]],'#8E4A2E',8);c.fillStyle=O;c.fillRect(614,126,8,750);rr(1290,330,210,500,[16,16,0,0],'#FFD986',9);rr(1310,350,170,480,[10,10,0,0],'#F7B95A',0);rr(760,330,230,220,8,'#FFE3A0',9);c.beginPath();c.moveTo(875,330);c.lineTo(875,550);c.moveTo(760,440);c.lineTo(990,440);fs_(null,7);
  c.fillStyle='#6E5140';c.fillRect(0,860,w,h);rr(540,826,1300,62,8,'#B9835A',8);rr(480,888,1400,70,8,'#A06E48',8);grain(w,h,8000)}),
 recit:mk(1700,1200,(w,h)=>{c.fillStyle='#DDE6BE';c.fillRect(0,0,w,h);c.fillStyle='#E59A5C';c.fillRect(0,590,w,230);c.fillStyle='#B8622E';c.fillRect(0,582,w,12);c.fillStyle='#B9804E';c.fillRect(0,816,w,h);c.fillStyle=O;c.fillRect(0,812,w,6);
  rr(480,90,1000,420,10,'#8A5A2E',8);rr(506,116,948,368,4,'#2F5941',5);txt('Récitation',980,190,72,'#FFFDF0');c.beginPath();c.moveTo(790,236);c.lineTo(1170,236);fs_(null,4,'#EAF2E4');for(let i=0;i<4;i++){c.beginPath();c.moveTo(1180,290+i*42);c.lineTo(1400-(i%2)*50,290+i*42);c.moveTo(560,290+i*42);c.lineTo(770-(i%2)*40,290+i*42);fs_(null,5,'#EAF2E488')}
  for(const x of[90]){rr(x,130,300,330,8,'#BFE3EA',9);c.save();c.beginPath();c.rect(x+5,135,290,320);c.clip();P([[x,400],[x+150,340,x+300,400],[x+300,470],[x,470]],'#9DB55A',0);ell(x+220,200,34,34,'#FBE08A',0);c.restore();c.beginPath();c.moveTo(x+150,130);c.lineTo(x+150,460);c.moveTo(x,295);c.lineTo(x+300,295);fs_(null,7)}
  c.fillStyle='#D39A62';c.fillRect(0,0,0,0);rr(430,800,1100,44,6,'#C98A4A',7);grain(w,h,8000)}),
 baobab:mk(1700,1200,(w,h)=>{c.fillStyle=grad(0,0,0,800,'#F08A4B','#FBBE6E','#FFE9B0');c.fillRect(0,0,w,h);sun(850,560,150,0);P([[0,720],[420,630,850,710],[1300,640,1700,720],[1700,900],[0,900]],'#A9A04E',0);
  at(850,840,1,()=>{const d='#8A5638';P([[-190,0],[-120,-60,-130,-240],[-150,-330,-330,-420],[-320,-450],[-150,-400,-90,-360],[-110,-460,-180,-560],[-150,-570],[-60,-470,-30,-380],[0,-480,20,-600],[52,-600],[50,-470,60,-380],[130,-470,240,-520],[255,-495],[150,-400,110,-320],[240,-380,360,-400],[365,-372],[160,-300,135,-240],[130,-60,200,0]],d,8);for(const[x,y,r]of[[-335,-450,95],[-180,-590,105],[30,-640,115],[255,-540,105],[375,-410,90]]){ell(x,y,r*1.25,r*.66,GD,7);ell(x-10,y-10,r*1.05,r*.48,'#7C9A38',0);ell(x-30,y-22,r*.5,r*.2,'#9DB550',0)}for(const q of[-60,0,60]){c.beginPath();c.moveTo(q,-20);c.quadraticCurveTo(q*.6,-120,q*.9,-230);fs_(null,5,'#6E4129')}});
  c.fillStyle=grad(0,800,0,h,'#DDA055','#C07F42');c.fillRect(0,824,w,h);for(let i=0;i<60;i++)ell(rnd()*w,850+rnd()*330,4+rnd()*9,3+rnd()*4,'#A96D36',0);for(let i=0;i<20;i++){const x=rnd()*w;for(const q of[-.5,0,.5])leaf(x,842,30,7,-1.57+q,GD)}grain(w,h,8000)})});

// genoux d'un personnage assis de face, dessinés par-dessus le vêtement
function genoux(k,hip,o){if(k=='kofi'||k=='yao'){for(const q of[-1,1])ell(q*37,hip+12,26,24,shorts(k,o),6.5);return}
 const f={awa:GR,papi:'#FBEFD0',mamie:'#A8455F',papa:'#6B4A30'}[k],w=k=='papi'?100:84,d=()=>{c.beginPath();c.moveTo(-w+18,hip-20);c.bezierCurveTo(-w-14,hip-8,-w-14,hip+44,-w+22,hip+48);c.quadraticCurveTo(0,hip+34,w-22,hip+48);c.bezierCurveTo(w+14,hip+44,w+14,hip-8,w-18,hip-20);c.closePath()};d();fs_(f,7);if(k=='awa'||k=='mamie')motif([-60,-20,20,60].map(x=>[x,hip+14]),d,[YE,OR]);d();fs_(null,7);c.beginPath();c.moveTo(0,hip+4);c.quadraticCurveTo(5,hip+20,0,hip+36);fs_(null,4,k=='papi'?'#D8C391':O)}
const bulle=(x,y,w,h,s,tx,ty)=>at(x,y,s,()=>{const a=w/2,b=h/2,r=38,m=tx*.6;c.beginPath();c.moveTo(-a+r,-b);c.lineTo(a-r,-b);c.quadraticCurveTo(a,-b,a,-b+r);c.lineTo(a,b-r);c.quadraticCurveTo(a,b,a-r,b);c.lineTo(m+34,b);c.lineTo(tx,ty);c.lineTo(m-34,b);c.lineTo(-a+r,b);c.quadraticCurveTo(-a,b,-a,b-r);c.lineTo(-a,-b+r);c.quadraticCurveTo(-a,-b,-a+r,-b);c.closePath();fs_('#fff',7)});

/* ---------- ajouts du 02/01/2027 : jouets, terrain, véranda ---------- */
function ballon(x,y,r,rot=0,o={}){at(x,y,1,()=>{ell(0,0,r,r,'#FFFDF6',6);c.save();c.beginPath();c.arc(0,0,r-2,0,7);c.clip();at(0,0,r/60,()=>{const pen=(a,b,R,f,q)=>{c.beginPath();for(let i=0;i<5;i++){const z=q+i*Math.PI*.4;c.lineTo(a+Math.cos(z)*R,b+Math.sin(z)*R)}c.closePath();fs_(f,4)};for(let i=0;i<5;i++){const z=-Math.PI/2+i*Math.PI*.4;c.beginPath();c.moveTo(Math.cos(z)*20,Math.sin(z)*20);c.lineTo(Math.cos(z)*40,Math.sin(z)*40);fs_(null,4);pen(Math.cos(z)*56,Math.sin(z)*56,20,i%2?GR:OR,z+Math.PI)}pen(0,0,21,OR,-Math.PI/2)},rot);ell(-r*.3,-r*.38,r*.26,r*.16,'#ffffff88',0,-.5);c.restore()})}
const chiffon=(x,y,r,rot=0)=>at(x,y,r/60,()=>{ell(0,0,60,60,'#E8C79A',6);c.save();c.beginPath();c.arc(0,0,58,0,7);c.clip();for(const[a,f]of[[0,'#A8455F'],[1.05,GR],[2.1,'#3C93B8'],[2.6,YE]])at(0,0,1,()=>{c.beginPath();c.moveTo(-70,-14);c.quadraticCurveTo(0,16,70,-14);c.lineTo(70,10);c.quadraticCurveTo(0,40,-70,10);c.closePath();fs_(f,3.5)},a);c.restore();ell(0,0,60,60,null,6);P([[-8,-6],[10,8]],null,5);P([[10,-8],[-8,8]],null,5)},rot);
function camion(x,y,s,r=0){at(x,y,s,()=>{ell(0,4,120,12,'#4A2A1233',0);P([[-122,-104],[26,-104],[14,-34],[-108,-34]],YE,7);for(let i=0;i<3;i++){c.beginPath();c.moveTo(-88+i*38,-98);c.lineTo(-82+i*35,-40);fs_(null,4,'#C9962B')}P([[30,-112],[78,-112],[104,-70],[108,-30],[30,-30]],OR,7);P([[46,-98],[72,-98],[88,-70],[46,-70]],'#CDE9F1',5);rr(-114,-38,226,18,6,'#6B4A30',6);for(const q of[-70,62]){ell(q,-16,27,27,'#2B1A10',5);ell(q,-16,12,12,'#EAD9B0',4)}},r)}
function cerf(x,y,s,t,fil){if(fil){c.beginPath();c.moveTo(x,y+70*s);c.quadraticCurveTo(lerp(x,fil[0],.5)+30,lerp(y,fil[1],.5)+70,fil[0],fil[1]);fs_(null,4)}at(x,y,s,()=>{for(let i=0;i<4;i++)at(Math.sin(t*3+i)*12*(i+1)*.5,110+i*38,1,()=>{P([[-20,-10],[0,0],[-20,10]],[YE,GR,OR,'#A8455F'][i],4);P([[20,-10],[0,0],[20,10]],[YE,GR,OR,'#A8455F'][i],4)},Math.sin(t*3+i)*.3);P([[0,-100],[72,-10],[0,92],[-72,-10]],'#A8455F',7);P([[0,-100],[72,-10],[0,-10]],YE,5);P([[0,92],[-72,-10],[0,-10]],GR,5)},Math.sin(t*1.6)*.12+.18)}
const tambour=(x,y,s,r=0)=>at(x,y,s,()=>{P([[-58,-92],[58,-92],[40,0],[-40,0]],'#B8622E',7);for(let i=-2;i<3;i++){c.beginPath();c.moveTo(i*26,-88);c.lineTo(i*18+9,-6);fs_(null,4,CR)}ell(0,-92,60,18,'#FFF3D6',7)},r);
const cube=(x,y,s,l,f,r=0)=>at(x,y,s,()=>{rr(-44,-88,88,88,12,f,7);rr(-30,-74,60,60,8,CR,0);txt(l,0,-42,48,f)},r);
const ours=(x,y,s,r=0)=>at(x,y,s,()=>{for(const q of[-1,1]){ell(q*34,-8,26,20,'#C98A4A',6);ell(q*54,-62,18,28,'#C98A4A',6,q*.5);ell(q*36,-164,18,18,'#C98A4A',6)}ell(0,-52,48,52,'#C98A4A',6);ell(0,-46,28,32,'#EBC48A',0);ell(0,-128,52,46,'#C98A4A',6);ell(0,-116,24,18,'#F2D9AE',0);ell(0,-124,8,6,O,0);for(const q of[-1,1])ell(q*20,-138,6,7,O,0);c.beginPath();c.moveTo(-10,-112);c.quadraticCurveTo(0,-102,10,-112);fs_(null,4)},r);
const tabouret=(x,y,s,h=120)=>at(x,y,s,()=>{for(const q of[-1,1])limb([[q*62,-h+10],[q*80,-4]],14,'#8A5A2E');rr(-96,-h-10,192,30,12,'#B5743C',7)});
const eclats=(x,y,r0,r1,n,a=1,col='#FFF6C8',ph=0)=>{c.save();c.globalAlpha=cl(a);for(let i=0;i<n;i++){const z=ph+i/n*Math.PI*2;c.beginPath();c.moveTo(x+Math.cos(z)*r0,y+Math.sin(z)*r0);c.lineTo(x+Math.cos(z)*r1,y+Math.sin(z)*r1);fs_(null,10,col)}c.restore()};
Object.assign(BG,{
 terrain:mk(2900,1200,(w,h)=>{c.fillStyle=grad(0,0,0,760,'#6FBBDD','#BFE4E6','#FDF0C8');c.fillRect(0,0,w,h);for(const[x,y,s]of[[260,150,1.1],[1020,110,.9],[1700,190,1.2],[2500,120,1]])at(x,y,s,()=>{for(const[a,b,r]of[[-60,8,36],[0,-8,52],[60,8,40]])ell(a,b,r*1.3,r*.8,'#ffffffdd',0)});
  P([[0,640],[500,540,1000,640],[1500,540,2000,630],[2500,560,2900,640],[2900,900],[0,900]],'#BFD08A',0);
  for(const[x,y,s]of[[300,700,.8],[1330,700,.9],[2120,700,.85]])palm(x,y,s);
  // mur du quartier, peint
  c.fillStyle='#F0C98C';c.fillRect(0,640,w,170);c.fillStyle='#D98E4F';c.fillRect(0,764,w,46);rr(-10,628,w+20,20,4,'#B8622E',6);for(let i=0;i<15;i++){const x=90+i*200;if(i%3==0)ell(x,706,34,34,OR,0);else if(i%3==1)P([[x-40,738],[x,670],[x+40,738]],GR,0);else for(const q of[-26,0,26])ell(x+q,706+(q?10:-12),12,12,'#3C93B8',0)}
  // petite boutique
  at(820,812,1,()=>{rr(-170,-330,340,330,6,'#3C93B8',8);rr(-130,-220,260,120,6,'#22425A',7);for(let i=0;i<6;i++){rr(-118+i*42,-150,28,46,5,[OR,YE,GR,'#A8455F',CR,OR][i],4)}rr(-146,-104,292,22,5,'#C98A4A',6);for(let i=0;i<8;i++){c.beginPath();c.moveTo(-192+i*48,-250);c.lineTo(-144+i*48,-250);c.lineTo(-144+i*48,-214);c.quadraticCurveTo(-168+i*48,-190,-192+i*48,-214);c.closePath();fs_(i%2?CR:OR,5)}rr(-192,-268,384,24,5,'#8A5A2E',6);rr(-120,-326,240,54,10,CR,6);txt('Boutique',0,-297,38,OR)});
  // sol
  c.fillStyle=grad(0,800,0,h,'#E9BD7B','#D29A58');c.fillRect(0,810,w,h);P([[1000,880],[2900,868],[2900,880],[1000,892]],'#FFF6E0AA',0);c.beginPath();c.ellipse(1750,1010,300,62,0,0,7);fs_(null,11,'#FFF6E099');
  for(let i=0;i<90;i++)ell(rnd()*w,840+rnd()*340,4+rnd()*9,3+rnd()*4,'#BB8245',0);for(let i=0;i<30;i++){const x=rnd()*w;for(const q of[-.5,0,.5])leaf(x,830,32,7,-1.57+q,GR)}
  // but en bois
  at(2420,930,1,()=>{for(let i=0;i<9;i++){c.beginPath();c.moveTo(-180+i*46,-262);c.lineTo(-180+i*46,-60);fs_(null,3,'#FFFDF6CC')}for(let i=0;i<5;i++){c.beginPath();c.moveTo(-190,-250+i*46);c.lineTo(200,-250+i*46);fs_(null,3,'#FFFDF6CC')}for(const x of[-200,200])limb([[x,-270],[x,0]],20,'#A06B38');limb([[-206,-270],[206,-270]],20,'#B5743C')});
  // pneus peints
  for(const[x,k]of[[380,OR],[500,GR],[1260,YE]]){c.save();c.beginPath();c.rect(x-80,700,160,152);c.clip();ell(x,852,56,64,k,7);ell(x,856,30,36,'#E5B873',6);c.restore()}grain(w,h,10000)}),
 veranda:mk(1700,1200,(w,h)=>{c.fillStyle='#8FC4AE';c.fillRect(0,0,w,h);c.fillStyle='#F3E2B4';c.fillRect(0,560,w,270);c.fillStyle='#B8622E';c.fillRect(0,552,w,14);
  P([[0,0],[w,0],[w,70],[0,70]],'#9C5A3C',7);for(let i=0;i<19;i++){rr(i*94-30,58,94,42,[0,0,20,20],i%2?CR:OR,5)}
  rr(120,260,270,552,[14,14,0,0],'#8A5A2E',9);rr(146,290,218,522,8,'#B5743C',6);for(const y of[330,560])rr(176,y,158,190,8,'#A3652F',5);ell(338,560,10,10,YE,4);
  rr(1210,250,300,250,10,'#FBE7B0',9);c.beginPath();c.moveTo(1360,250);c.lineTo(1360,500);c.moveTo(1210,375);c.lineTo(1510,375);fs_(null,8);rr(1190,496,340,26,6,'#B8622E',6);for(const x of[1260,1360,1460]){for(const q of[-.7,0,.7])leaf(x,498,56,14,-1.57+q,GR);ell(x,450,12,12,x==1360?OR:'#A8455F',4)}
  c.fillStyle=grad(0,820,0,h,'#D9824F','#B96339');c.fillRect(0,826,w,h);c.fillStyle=O;c.fillRect(0,822,w,7);for(let i=-8;i<30;i++){c.beginPath();c.moveTo(i*120,826);c.lineTo(i*190-560,h);fs_(null,4,'#8E472666')}for(const y of[880,960,1070]){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);fs_(null,4,'#8E472666')}
  grain(w,h,8000)})});
const potFleur=(x,y,s,t)=>{plant(x,y-76*s,s*1.1,.9,0,t);pot(x,y,s)};

eval(fs.readFileSync(process.env.EP||'episode.js','utf8'));
S.forEach((s,i)=>{if(i<S.length-1)s.t1=S[i+1].t0});
/* ---------- sous-titres ---------- */
CUT=CUT.map(x=>x.replace(/ ([?!:;])/g,'\u00a0$1'));const CAP=[];for(const q of L){const w=q.text.split(' '),ch=[];let cur=[];const fl=()=>{if(cur.length)ch.push(cur.join(' '));cur=[]};
 for(const x of CUT[L.indexOf(q)].split('|'))ch.push(x);
 const tot=ch.reduce((a,s)=>a+s.length+(/[.?!]$/.test(s)?5:/,$/.test(s)?3:0),0);let p=q.t0;for(const s of ch){const d=(q.t1-q.t0)*(s.length+(/[.?!]$/.test(s)?5:/,$/.test(s)?3:0))/tot;CAP.push({a:p,b:p+d,s,who:q.who});p+=d}CAP[CAP.length-1].b+=.25}
function caption(t){const q=CAP.find(k=>t>=k.a-.05&&t<k.b);if(!q)return;const k=.94+.06*back((t-q.a+.05)/.2);at(W/2,1008,k,()=>{let z=52;c.font=z+'px PopB';while(c.measureText(q.s).width>1290)c.font=(--z)+'px PopB';const w=c.measureText(q.s).width+64;rr(-w/2,-42,w,84,26,'#3A1D0CDD',0);txt(q.s,0,4,z,q.who=='nar'?'#FFFDF6':({mam:'#FFC59A',kof:'#FFE07A',ami:'#FFE07A',yao:'#A9E2F7',mami:'#F7B9CB'})[q.who]||'#DDEB9F')})}
function frame(t){let i=S.findIndex(s=>t<s.t1);if(i<0)i=S.length-1;const s=S[i];c.save();s.f(t,cl((t-s.t0)/(Math.min(s.t1,T)-s.t0)),s.t0,s.t1);c.restore();
 const last=i==S.length-1;if(!last)c.drawImage(VIG,0,0);if(!last)c.drawImage(GRAIN,0,0);
 // volet feuille entre les scènes
 for(let j=1;j<S.length;j++){const d=(t-S[j].t0)/.3;if(Math.abs(d)<1){c.save();const x=lerp(-1,1,(d+1)/2)*(W+900);for(const[o,k]of[[0,j%2?OR:GR],[-120,YE],[120,j%2?GR:OR]]){}
   c.translate(W/2+x*1.0,0);for(const[o,k,w]of[[0,YE,W+760],[0,j%2?GR:OR,W+560]]){c.beginPath();c.moveTo(-w/2-160,H+20);c.quadraticCurveTo(-w/2+120,H/2,-w/2+160,-20);c.lineTo(w/2+160,-20);c.quadraticCurveTo(w/2+120,H/2,w/2-160,H+20);c.closePath();fs_(k,0)}c.restore()}}
 if(!last){c.save();c.beginPath();c.roundRect(1300,24,116,116,24);c.clip();c.drawImage(LOGO,1300,24,116,116);c.restore();c.beginPath();c.roundRect(1300,24,116,116,24);fs_(null,4,OR)}
 caption(t)}
(async()=>{LOGO=await loadImage(process.env.LOGO||'../../logos/graine-de-sagesse-logo.jpg');const k=createCanvas(8,8),x=k.getContext('2d');x.drawImage(LOGO,0,0,40,40,0,0,8,8);const d=x.getImageData(4,4,1,1).data;LBG=`rgb(${d[0]},${d[1]},${d[2]})`;
 const m=process.argv[2],cv=createCanvas(W,H);c=cv.getContext('2d');
 if(m=='sheet'){const ts=process.argv[4]?process.argv[4].split(',').map(Number):S.flatMap(s=>[.3,.75].map(q=>lerp(s.t0,Math.min(s.t1,T),q)));const cols=+process.argv[5]||4,w=W/cols*1.4|0,h=w*.75|0,sh=createCanvas(w*cols,h*Math.ceil(ts.length/cols)),y=sh.getContext('2d');const t0=Date.now();ts.forEach((t,i)=>{frame(t);y.drawImage(cv,(i%cols)*w,(i/cols|0)*h,w,h)});console.log('ms/img',(Date.now()-t0)/ts.length,S.map(s=>s.t0.toFixed(1)).join(' '),T);fs.writeFileSync(process.argv[3],sh.toBuffer('image/jpeg',88));return}
 if(m=='still'){frame(+process.argv[4]);fs.writeFileSync(process.argv[3],cv.toBuffer('image/jpeg',92));return}
 const N=Math.round(T*30),a=Math.round(N*process.argv[4]),b=Math.round(N*process.argv[5]);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',W+'x'+H,'-r','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-crf','18','-threads','2',process.argv[3]],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<b;i++){frame(i/30);if(!ff.stdin.write(Buffer.from(cv.data())))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('ok',a,b)})();
