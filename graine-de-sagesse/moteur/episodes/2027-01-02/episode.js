/* Épisode 2027-01-02 : le petit garçon qui ne voulait jamais partager (Yao) */
CUT=["Il avait tous les jouets...|et personne pour jouer.","Voici Yao.|Un ballon, un camion, un cerf-volant...|Tout est à lui !","Yao ! On joue ensemble ?","Non ! C'est mon ballon.|Ne touche pas !","Alors Kofi et Aminata s'en vont.|Avec de vieux tissus,|ils fabriquent leur propre ballon.","Là-bas, tout le monde s'amuse !|Mais Yao tape tout seul dans son ballon.|Personne ne le renvoie.","Mamie, j'ai tous les jouets.|Pourquoi je m'ennuie ?","Un ballon, mon petit,|c'est fait pour revenir.|Mais il faut quelqu'un en face.","Le petit garçon sourit.|Il prend son ballon, et il court !","Kofi ! Aminata !|Vous voulez jouer avec moi ?","D'accord !|Je tire, et après, c'est ton tour !","Ce jour-là, Yao a prêté un ballon.|Et il a gagné deux amis.","Chers parents, ne forcez pas.|Montrez l'exemple,|proposez chacun son tour,|et félicitez le geste.","Et chez vous, quel jouet|est le plus difficile à prêter ?|Dites-le en commentaire."];
const arc=(x0,y0,x1,y1,h,q)=>[lerp(x0,x1,q),lerp(y0,y1,q)-Math.sin(q*Math.PI)*h];
const tas=(x,y,s)=>at(x,y,s,()=>{ell(0,6,430,30,'#4A2A1233',0);tambour(-285,0,1.15,-.06);cube(-170,0,1.25,'A',GR);cube(-60,0,1.25,'B','#3C93B8',.02);cube(55,0,1.25,'C',OR);cube(165,0,1.25,'D','#A8455F',-.02);camion(330,2,1.02);cube(-118,-110,1.15,'1',OR,-.05);cube(112,-110,1.15,'2',GR,.05);rr(-62,-196,124,92,10,'#C98A4A',7);ballon(-212,-152,46,.4);ours(212,-106,.72,.1)});
const planchers=(s,x=0,y=0)=>c.drawImage(BG[s],x,y);
// 0. accroche : le roi des jouets… tout seul
S.push({t0:0,t1:mid(0,1),f(t){const h=frac(0,.5),q=pr(t,h-.3,.7);cam(lerp(1560,1560,q),lerp(672,583,q),lerp(1.45,.93,q),()=>{planchers('terrain');
 tas(1560,1055,1.12);cerf(1180,470+Math.sin(t*2)*10,.9,t);
 person('yao',1560,921,1.12,{t,pose:'assis',legs:62,noShadow:1,mood:lerp(1,-.7,q),open:0,lx:q<.6?0:Math.sin(t*3.2)*.9,ly:lerp(0,.1,q),tilt:Math.sin(t*2)*.03,hl:[lerp(-128,-46,q),lerp(-205,-108,q)],bl:q<.5?1:-1,hr:[lerp(128,46,q),lerp(-205,-108,q)],br:q<.5?-1:1,blink:blk(t,1)});
 if(q>.3){const d=(t-h)*330;at(900+d,1120-Math.abs(Math.sin(t*6))*30,1,()=>{for(let i=0;i<7;i++){ell(0,0,46-i*3,20+i*4,null,4,i*.9,'#9C7A3A')}},t*5)}});
 const a=back((t-.12)/.35),b=back((t-h-.16)/.4);at(650,120,a,()=>{rr(-430,-78,860,156,34,CR,9);txt('Tous les jouets…',0,4,80,OR)},-.015);if(b>0)at(690,300,b,()=>{rr(-480,-72,960,144,34,'#2C4F6B',9);txt('PERSONNE pour jouer',0,4,72,'#FFF6E0')},.012)}});
// 1. voici Yao
S.push({t0:mid(0,1),t1:mid(1,2),f(t,u,a){const z=frac(1,.74),k=pr(t,z,.5);cam(lerp(560,560,u),lerp(640,660,u),lerp(1.16,1.3,u),()=>{planchers('terrain',-40);
 const A=back((t-frac(1,.27))/.4),B=back((t-frac(1,.43))/.4),C=back((t-frac(1,.56))/.4);
 if(k>0){tambour(190,940,1.1*k);cube(300,900,1.1*k,'A',GR,-.05);ours(905,905,1.0*k,.05)}
 if(C>0){const p=[800,330+Math.sin(t*2)*14];cerf(p[0],p[1],C*.95,t,[692,790])}
 person('yao',560,1010,1.25,{t,mood:1,open:.12,lx:Math.sin(t*1.4)*.5,ly:-.05,tilt:Math.sin(t*3)*.04,mid:top=>{if(A>0)ballon(0,-168,62*Math.max(.02,A),0)},hl:k>.5?[-52,-150]:[-50,-148],bl:-1,hr:C>.2?[106,-176]:[52,-150],br:1,blink:blk(t,2)});
 if(B>0)camion(300,1030,1.25*Math.max(.02,B));if(k>0){cube(880,1020,1.3*k,'B',OR,.04)}
 for(const[q,x,y]of[[1,560,800],[2,300,960],[3,800,330]]){const s=frac(1,[0,.27,.43,.56][q]);if(t>s&&t<s+.45)eclats(x,y,120+pr(t,s,.4)*40,160+pr(t,s,.4)*70,9,1-pr(t,s+.1,.35))}})}});
// 2-3. « Ne touche pas ! »
S.push({t0:mid(1,2),t1:mid(3,4),f(t,u,a){const no=pr(t,l(3).t0-.1,.25),e=pr(t,a+.1,.9),o=spk(t,'yao'),ok=spk(t,'kof'),sh=no*Math.exp(-(t-l(3).t0)*2.5)*Math.sin(t*50)*8;cam(lerp(850,760,no),lerp(640,660,no),lerp(1.18,1.5,no),()=>{planchers('terrain',-900);
 person('aminata',lerp(1560,1190,e),1000,1.16,{t,walk:e<1?t*9:null,mood:lerp(.9,-.5,no),open:0,lx:-.7,ly:0,tilt:lerp(-.03,.04,no),hl:[-44,-120],bl:-1,hr:[lerp(110,44,no),lerp(-240+Math.sin(t*8)*10,-120,no)],br:1,blink:blk(t,.3)});
 person('kofi',lerp(1330,955,e)+no*26,1012,1.18,{t,walk:e<1?t*9:null,mood:lerp(.95,-.65,no),open:ok,lx:-.75,ly:.1,tilt:lerp(-.05,.05,no),hl:[lerp(-168,-50,no),lerp(-196,-150,no)],bl:-1,hr:[54,-118],br:1,blink:blk(t,1.2)});
 person('yao',600-no*26+sh,1012,1.2,{t,mood:lerp(.2,-.45,no),ang:no*1.0,open:o,lx:lerp(.75,.6,no),ly:.05,tilt:lerp(.02,-.09,no)+(no>.5?Math.sin((t-l(3).t0)*13)*.05*(1-pr(t,l(3).t0+.9,.5)):0),mid:()=>ballon(0,-164,62,.2),hl:[lerp(-52,-8,no),lerp(-146,-150,no)],bl:-1,hr:[lerp(52,10,no),lerp(-146,-182,no)],br:1,blink:blk(t,2)});
 if(no>0&&t<l(3).t0+.9)eclats(600-26,620,215,265,11,1-pr(t,l(3).t0+.4,.4),'#FFE3A0',.2)})}});
// 4a. ils s'en vont
S.push({t0:mid(3,4),t1:frac(4,.34),f(t,u,a){const d=(t-a)*95;cam(1380+d*.5,640,1.16,()=>{planchers('terrain');
 person('yao',1010,960,.92,{t,mood:-.1,ang:.3,lx:.9,mid:()=>ballon(0,-164,62,.2),hl:[-20,-150],bl:-1,hr:[20,-170],br:1,blink:blk(t,2)});
 person('aminata',1660+d,1030,1.18,{t,walk:t*8,mood:-.35,lx:.6,ly:.15,tilt:.04,hl:[-48+Math.sin(t*8)*16,-118],bl:-1,hr:[48+Math.sin(t*8)*16,-118],br:1,blink:blk(t,.3)});
 person('kofi',1400+d,1040,1.2,{t,walk:t*8+1.5,mood:-.5,lx:.5,ly:.35,tilt:.07,hl:[-54-Math.sin(t*8)*16,-118],bl:-1,hr:[54-Math.sin(t*8)*16,-118],br:1,blink:blk(t,1)})})}});
// 4b. le ballon de chiffon
S.push({t0:frac(4,.34),t1:mid(4,5),f(t,u,a){const g=pr(t,a+.35,(frac(4,.9)-a)-.35),fin=back((t-frac(4,.9))/.35);cam(850,lerp(690,670,u),lerp(1.3,1.42,u),()=>{planchers('terrain',-330);halo(850,800,330*(.5+g*.5),.7);
 rr(590,962,520,40,18,'#7E9B3A',7);for(let i=0;i<9;i++)ell(625+i*56,982,8,8,YE,0);
 const up=fin>0?cl(fin):0;
 for(let i=0;i<9;i++){const q=cl((g*9-i)/1.6);if(q>=1)continue;const an=i*2.4+t*2.2,R=lerp(250+(i%3)*30,20,ez(q)),x=850+Math.cos(an)*R*1.1,y=lerp(560+(i%4)*40,850,ez(q))+Math.sin(an)*R*.35;at(x,y,1-q*.5,()=>{c.beginPath();c.moveTo(-52,-10);c.quadraticCurveTo(-20,-34+Math.sin(t*5+i)*10,0,-8);c.quadraticCurveTo(24,16,54,-8);c.lineTo(50,20);c.quadraticCurveTo(22,44,-2,20);c.quadraticCurveTo(-22,-2,-50,18);c.closePath();fs_(['#A8455F',GR,'#3C93B8',YE,OR][i%5],5)},an*.5)}
 person('kofi',610,1000,1.2,{t,pose:'genoux',legs:55,mood:lerp(.5,1,up),open:up*.6,lx:.7,ly:.35-up*.4,tilt:.05,hl:[lerp(20,-120,up),lerp(-96,-250,up)],bl:up>.5?1:-1,hr:[lerp(118+Math.sin(t*9)*10,120,up),lerp(-112,-240,up)],br:up>.5?-1:1,blink:blk(t,1)});
 person('aminata',1090,1000,1.2,{t,pose:'genoux',legs:55,mood:lerp(.6,1,up),open:up*.6,lx:-.7,ly:.35-up*.4,tilt:-.05,hl:[lerp(-112-Math.sin(t*9)*10,-116,up),lerp(-104,-236,up)],bl:up>.5?1:-1,hr:[lerp(-20,116,up),lerp(-92,-236,up)],br:up>.5?-1:1,blink:blk(t,.5)});
 const by=905-Math.abs(Math.sin((t-frac(4,.9))*7))*90*up;chiffon(850,by,lerp(14,62,g),t*2.4*(1-up));if(up>0)eclats(850,by,92,130,10,1-pr(t,frac(4,.9)+.3,.4))})}});
// 5. écran partagé : la joie d'un côté, l'ennui de l'autre
S.push({t0:mid(4,5),t1:mid(5,6),f(t,u,a){const s=pr(t,frac(5,.34),.45),z=lerp(1.28,1.02,s),per=.72,ph=(t-l(5).t0-.05)/per,n=Math.floor(ph),q=ph-n,R=n%2!=0;
 cam(1750+s*355/z,lerp(660,620,s),z,()=>{planchers('terrain');const kx=1540,ax=1960,p=arc(R?ax-70:kx+70,965,R?kx+70:ax-70,965,230,q);
 const kk=Math.max(0,1-Math.min(q,1-q)*5);
 person('kofi',kx,1030-(R?0:kk*16),1.15,{t,walk:kk*(R?0:1.3),mood:1,open:.5+.2*Math.sin(t*7),lx:.7,ly:-.1+.3*Math.sin(q*3.14)*-1,tilt:.04*Math.sin(t*6),hl:[-112,-215+Math.sin(t*9)*18],bl:1,hr:[112,-215-Math.sin(t*9)*18],br:-1,blink:blk(t,1)});
 person('aminata',ax,1030-(R?kk*16:0),1.15,{t,walk:kk*(R?1.3:0),mood:1,open:.55+.2*Math.sin(t*6+1),lx:-.7,ly:-.3*Math.sin(q*3.14),tilt:-.04*Math.sin(t*6),hl:[-110,-215-Math.sin(t*9)*18],bl:1,hr:[110,-215+Math.sin(t*9)*18],br:-1,blink:blk(t,.4)});chiffon(p[0],p[1],44,t*7*(R?-1:1))});
 if(s>0){const o=(1-s)*900,cl1=()=>{c.beginPath();c.moveTo(790+o,-20);c.lineTo(1500+o,-20);c.lineTo(1500+o,1100);c.lineTo(650+o,1100);c.closePath()};c.save();cl1();c.clip();c.translate(o*.5,0);
  const kt=frac(5,.5),r=pr(t,kt,1.5),kk=Math.exp(-Math.pow((t-kt)*6,2));cam(560-(1060-W/2)/1.05,620,1.05,()=>{planchers('terrain',-60);tas(300,905,.62);
   const yx=500;person('yao',yx,1040,1.2,{t,walk:kk*1.5,mood:lerp(-.15,-.8,r),lid:r*.25,lx:lerp(.3,.9,r),ly:lerp(.7,.35,r),tilt:lerp(.03,.1,r),hl:[-52,-118],bl:-1,hr:[52,-118],br:1,blink:blk(t,2)});ballon(lerp(yx+90,yx+318,1-(1-cl((t-kt)/1.5))**3),1000-Math.abs(Math.sin(cl((t-kt)/1.5)*9))*60*(1-r),48,r*9)});
  c.fillStyle='#16345A55';c.fillRect(0,0,W*1.5,H);c.restore();c.beginPath();c.moveTo(790+o,-20);c.lineTo(650+o,1100);fs_(null,26,CR);c.beginPath();c.moveTo(777+o,-20);c.lineTo(637+o,1100);fs_(null,5,O);c.beginPath();c.moveTo(803+o,-20);c.lineTo(663+o,1100);fs_(null,5,O)}}});
// 6-7. Mamie et le ballon qui revient, puis le sourire de Yao
S.push({t0:mid(5,6),t1:frac(8,.36),f(t,u,a){const o=spk(t,'mami'),oy=spk(t,'yao'),s7=l(7).t0,r1=pr(t,frac(7,.10),.75),r2=pr(t,frac(7,.38),.75),th=back((t-frac(7,.62))/.45),sm=pr(t,l(8).t0-.25,.5),k=pr(t,s7-.3,.7);
 cam(lerp(lerp(780,850,k),600,sm),lerp(lerp(665,655,k),700,sm),lerp(lerp(1.34,1.16,k),2.0,sm),()=>{planchers('veranda');potFleur(1500,950,1.25,t);potFleur(470,880,.8,t);
 tabouret(1130,1000,1.15,118);person('mamie',1130,1000,1.13,{t,pose:'assis',legs:128,mood:.85,open:o,lx:-.7,ly:.2,tilt:-.05+o*.02,hl:[lerp(-64,-190,Math.max(0,Math.sin(cl((t-frac(7,.04))/.5)*3.14))),lerp(-172,-120,Math.max(0,Math.sin(cl((t-frac(7,.04))/.5)*3.14)))],bl:-1,hr:[72,-172],br:1,blink:blk(t,1)});
 tabouret(600,1010,.95,66);const hop=r1>.95&&r2<1?Math.sin(cl((t-frac(7,.34))/.4)*3.14):0;
 person('yao',600,1010,1.16,{t,pose:'assis',legs:66,mood:lerp(lerp(-.75,.1,r1),1,Math.max(sm,0)),open:oy,lid:lerp(.15,0,k),lx:lerp(.75,sm>.5?.1:.6,sm),ly:lerp(lerp(.05,.45,r1)-cl(th)*.75,0,sm),tilt:lerp(.07,0,sm),hl:[-46,-112],bl:-1,hr:[lerp(46,150,hop),lerp(-112,-96,hop)],br:1,blink:blk(t,2)});
 const bx=lerp(lerp(905,745,r1),905,r2);ballon(bx,968,46,-(905-bx)/46);
 if(th>0&&sm<1){c.save();c.globalAlpha=1-sm;at(775,385,th*.94,()=>{for(const[x,y,r]of[[-120,190,16],[-90,150,23]])ell(x,y,r,r,'#fff',5);ell(0,0,262,142,'#fff',8);c.save();c.beginPath();c.ellipse(0,0,256,136,0,0,7);c.clip();c.fillStyle='#FDF0C8';c.fillRect(-270,-150,540,300);c.fillStyle='#E9BD7B';c.fillRect(-270,62,540,100);person('kofi',-135,120,.56,{t,mood:1,open:.4,lx:.6,hl:[-100,-220],bl:1,hr:[100,-230+Math.sin(t*9)*16],br:-1});person('aminata',135,120,.56,{t,mood:1,open:.4,lx:-.6,hl:[-100,-225-Math.sin(t*9)*16],bl:1,hr:[100,-220],br:-1});const w=(t*1.3)%2,q=w<1?w:2-w,p=arc(-80,60,80,60,90,q);chiffon(p[0],p[1],20,t*6);c.restore()});c.restore()}})}});
// 8. il court
S.push({t0:frac(8,.36),t1:mid(8,9),f(t,u,a){const d=(t-a)*560;c.save();cam(720+d,640,1.12,()=>{planchers('terrain')});c.restore();
 for(let i=0;i<9;i++){const x=1500-((t*1500+i*377)%1900),y=250+(i*149)%600;c.beginPath();c.moveTo(x,y);c.lineTo(x+150+(i%3)*50,y);fs_(null,9,'#FFFDF6AA')}
 for(let i=0;i<5;i++){const q=(t*2.2+i/5)%1;c.save();c.globalAlpha=(1-q)*.8;ell(600-q*330,985-q*60-(i%2)*14,18+q*36,14+q*26,'#F3DDB2',0);c.restore()}
 person('yao',lerp(560,800,u),985-Math.abs(Math.sin(t*12))*20,1.5,{t,walk:t*12,mood:1,open:.55,lx:.8,ly:-.1,tilt:.09,mid:()=>ballon(0,-164,62,Math.sin(t*12)*.2),hl:[-54,-150],bl:-1,hr:[54,-150],br:1,blink:blk(t,1)})}});
// 9-10. il prête, puis la passe
S.push({t0:mid(8,9),t1:l(11).t0-.25,f(t,u,a){const o=spk(t,'yao'),ok=spk(t,'kof'),of=pr(t,frac(9,.35),.5),gv=pr(t,l(10).t0-.1,.55),w=pr(t,l(10).t1-.55,.6),k1=l(10).t1+.15,k2=k1+.7,q1=cl((t-k1)/.6),q2=cl((t-k2)/.6);
 const yx=lerp(560,330,w),kx=lerp(930,800,w),ax=lerp(1200,1290,w),b1=Math.exp(-Math.pow((t-k1)*7,2)),b2=Math.exp(-Math.pow((t-k2)*7,2));
 cam(lerp(850,810,w),lerp(650,622,w),lerp(1.26,1.02,w),()=>{planchers('terrain',-1230);
 person('aminata',ax,1000,1.14,{t,walk:w>0&&w<1?t*9:null,mood:lerp(.1,1,of),open:lerp(0,.45,w),lx:-.7,ly:q2>0?-.2:.05,tilt:-.03,hl:[lerp(-46,-112,Math.max(w,gv)),lerp(-120,-225+Math.sin(t*8)*12,Math.max(w,gv))],bl:w>.2||gv>.2?1:-1,hr:[lerp(46,112,Math.max(w,gv)),lerp(-120,-225-Math.sin(t*8)*12,Math.max(w,gv))],br:w>.2||gv>.2?-1:1,blink:blk(t,.3)});
 const held=gv<1;
 person('yao',yx,1015,1.18,{t,walk:w>0&&w<1?t*9:b2*1.5,mood:lerp(.25,1,Math.max(gv,pr(t,l(9).t1,.3))),open:Math.max(o,w*.5*(q1>0?1:0)),lx:.75,ly:.05,tilt:.03+o*.02,hl:held?[lerp(-50,80,of),lerp(-150,-214,of)+gv*0]:[lerp(-54,-110,w),lerp(-122,-210,w)],bl:held?-1:w>.2?1:-1,hr:held?[lerp(54,150,of),lerp(-150,-178,of)]:[lerp(60,112,w),lerp(-122,-214,w)],br:held?1:w>.2?-1:1,mid:()=>{if(of<=0)ballon(0,-164,62,.1)},blink:blk(t,2)});
 person('kofi',kx,1018,1.18,{t,walk:w>0&&w<1?t*9:b1*1.5,mood:lerp(.1,1,Math.max(of*.8,gv)),open:Math.max(ok,q1>0?.5:0),lx:lerp(-.7,q2>0?.6:-.7,w),ly:.05,tilt:-.03,hl:[lerp(-52,-130,gv*(1-w))-(w*52),lerp(-120,-176,gv*(1-w))-w*95],bl:w>.3?1:-1,hr:[lerp(52,104,w),lerp(-120,-214,w)],br:w>.3?-1:1,blink:blk(t,1)});
 if(of>0){let x,y,r=70;const hx=yx+lerp(0,142,of)*1.18,hy=1015-lerp(164,186,of)*1.18;if(t<l(10).t0-.1){x=hx;y=hy;r=lerp(73,62,of)}else{const p=arc(hx,hy,kx-90,815,30,gv);x=p[0];y=p[1];r=62;if(w>0){x=lerp(x,kx-95,w);y=lerp(815,975,w*w)-Math.sin(w*3.14)*30;r=lerp(62,50,w)}if(q1>0){const p=arc(kx-95,975,yx+100,975,330,q1);x=p[0];y=p[1]}if(q2>0){const p=arc(yx+100,975,ax-95,900,520,q2);x=p[0];y=p[1]}}
  ballon(x,y,r,q1*-7+q2*9);if(gv>0&&gv<1)eclats(x,y,90,125,9,1-gv)}})}});
// 11. un ballon prêté, deux amis gagnés
S.push({t0:l(11).t0-.25,t1:mid(11,12),f(t,u,a){const A=back((t-frac(11,.30))/.45),B=back((t-frac(11,.70))/.45);cam(1750,lerp(590,580,u),lerp(1.14,1.08,u),()=>{planchers('terrain');c.fillStyle='#F0782A44';c.fillRect(0,0,2900,1200);halo(1750,640,720,.75);
 for(let i=0;i<16;i++){const y=1000-((t*40+i*61)%700);ell(1180+(i*131)%1150+Math.sin(t+i)*16,y,5+i%3,5+i%3,'#FFF0B0',0)}
 const j=Math.abs(Math.sin(t*4.5))*12;
 person('yao',1750,1025-j*.6,1.3,{t,mood:1,open:.4,lx:Math.sin(t*1.8)*.6,ly:-.05,tilt:Math.sin(t*2.6)*.05,mid:()=>ballon(0,-164,62,.1),hl:[-52,-146],bl:-1,hr:[52,-146],br:1,blink:blk(t,2)});
 person('kofi',1500,1030-j,1.24,{t,mood:1,open:.25,lx:.5,tilt:.07,hl:[-112,-225+Math.sin(t*8)*12],bl:1,hr:[lerp(60,142,pr(t,a+.2,.4)),-206],br:-1,blink:blk(t,1)});
 person('aminata',1995,1030-j,1.24,{t,mood:1,open:.25,lx:-.5,tilt:-.07,hl:[-134,-196],bl:1,hr:[112,-225-Math.sin(t*8)*12],br:-1,blink:blk(t,.3)})});
 if(A>0)at(430,150,A,()=>{rr(-330,-72,660,144,34,CR,9);ballon(-240,0,44,t);txt('1 ballon prêté',60,4,62,OR)},-.015);if(B>0)at(900,300,B,()=>{rr(-330,-66,660,132,34,GD,9);txt('2 amis gagnés !',0,4,68,'#FFF6E0')},.015)}});
// 12. pour les parents
const coeur=(x,y,s,f)=>at(x,y,s,()=>{c.beginPath();c.moveTo(0,40);c.bezierCurveTo(-70,-4,-46,-58,0,-24);c.bezierCurveTo(46,-58,70,-4,0,40);c.closePath();fs_(f,6)});
S.push({t0:mid(11,12),t1:mid(12,13),f(t,u,a){cam(850,640,1.1,()=>{planchers('salon');c.fillStyle='#FFF6E055';c.fillRect(0,0,1700,1200)});
 person('awa',250,1075,1.22,{t,mood:.9,open:.1,lx:.8,ly:-.1,tilt:.03,hl:[-70,-262],bl:-1,hr:[lerp(80,150,pr(t,frac(12,.2),.5)),lerp(-262,-395,pr(t,frac(12,.2),.5))],br:-1,blink:blk(t,1)});
 const H0=back((t-a-.3)/.4);at(840,122,H0,()=>{rr(-410,-76,820,152,34,OR,9);txt('Sans jamais forcer',0,4,70,'#FFF6E0')},-.01);
 [[.22,"Montrer l'exemple",OR],[.43,'Chacun son tour',GD],[.74,'Féliciter le geste','#A8455F']].forEach(([f,s,k],i)=>{const b=back((t-frac(12,f))/.4);if(b<=0)return;at(930,310+i*212,b,()=>{rr(-430,-92,860,184,36,'#FFFDF6',9);ell(-325,0,72,72,k+'33',0);
  if(i==0){at(-325,20,.9,()=>{for(const q of[-1,1]){ell(q*34,0,40,30,q<0?'#F2A33A':'#F2A33A',5.5,q*.4);P([[q*8,-26],[q*8+q*6,-44]],null,6)}leaf(0,-34,46,12,-.5,GR)})}
  else if(i==1){ballon(-325,0,32,t*.8);for(const q of[0,1])at(-325,0,1,()=>{c.beginPath();c.arc(0,0,56,-.35,1.75);fs_(null,9,k);at(Math.cos(1.85)*56,Math.sin(1.85)*56,1,()=>P([[0,-18],[-22,0],[0,18]],k,3),-.2)},q*Math.PI)}
  else coeur(-325,4,1.05+.07*Math.sin(t*6),k);
  txt(s,-225,4,62,O,{a:'left'})})})}});
// 13. question + logo
S.push({t0:mid(12,13),t1:T+1,f(t,u,a){const e=l(13).t1+.35,q=ez((t-e)/.5);c.fillStyle=LBG;c.fillRect(0,0,W,H);
 if(q<1){c.save();c.globalAlpha=1-q;const b=Math.sin(t*2)*12;cerf(150,330+b,.72,t);cube(1310,420-b,.9,'A',GR,.15+b*.005);ballon(800,620+b,48,t);
  person('kofi',1215,1085,1.3,{t,mood:1,open:.2,lx:-.6,ly:-.1,tilt:-.04,hl:[-112,-226+Math.sin(t*7)*12],bl:1,hr:[54,-120],br:1,blink:blk(t,1.5)});camion(790,930,1.0);
  person('yao',330,1085,1.35,{t,mood:1,open:.3,lx:.6,ly:-.1,tilt:.05,mid:()=>ours(0,-118,.62,0),hl:[-42,-142],bl:-1,hr:[42,-142],br:1,blink:blk(t,2)});
  const k=back((t-a-.25)/.5);bulle(690,205,1000,330,k,-270,255);if(k>.3)at(690,205,k,()=>{txt('Quel jouet est le plus',0,-92,62,O);txt('difficile à prêter ?',0,-12,66,OR);txt('Dites-le en commentaire',0,90,44,GD)});c.restore()}
 if(q>0){c.save();c.globalAlpha=q;const s=900*lerp(.92,1,back((t-e)/.6))*(1+.012*Math.sin(t));c.drawImage(LOGO,W/2-s/2,H/2-s/2,s,s);c.restore()}}});
