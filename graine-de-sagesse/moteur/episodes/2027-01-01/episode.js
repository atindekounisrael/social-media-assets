/* Épisode 2027-01-01 : la bénédiction du Nouvel An */
CUT=["Avant les cadeaux,|Papi m'a donné quelque chose|qu'on ne peut pas casser.","Premier janvier.|Toute la famille est réunie dans la cour.|Mais Kofi ne regarde que son paquet.","Viens, mon petit.|D'abord, ta bénédiction.","Une bénédiction ?|Mais Papi, ça ne se mange pas !","Que cette année te trouve courageux.|Que tes mains aident les autres.|Et que ton cœur reste bon.","Puis Kofi ouvre son cadeau :|une belle voiture rouge !","Mais le soir même, elle est déjà cassée.","Ta voiture, oui.|Mais les paroles de Papi,|qui peut les casser ?","À la rentrée, Kofi doit réciter|devant toute la classe.|Ses genoux tremblent.","Que cette année te trouve courageux...|Allez, j'essaie !","Sa voix tremble un peu.|Mais il va jusqu'au bout.","Retenez ceci : un cadeau peut se casser.|Une parole de bénédiction,|l'enfant la garde.","Et vous, quelle bénédiction|vos aînés vous ont-ils laissée ?|Écrivez-la en commentaire."];
const rayons=(t,a,b,y=600)=>{c.fillStyle=a;c.fillRect(0,0,W,H);at(W/2,y,1,()=>{for(let i=0;i<18;i++){P([[0,0],[1400,-100],[1400,100]],b,0);c.rotate(Math.PI/9)}},t*.1)};
const table=(x,y)=>{at(x,y,1,()=>{for(const q of[-230,230])rr(q-12,-150,24,150,4,'#8A5A2E',6);c.beginPath();c.moveTo(-290,-170);c.lineTo(290,-170);c.lineTo(300,-70);for(let i=0;i<6;i++)c.quadraticCurveTo(250-i*100,-40,200-i*100,-70);c.closePath();fs_(GR,7);for(let i=0;i<8;i++){ell(-245+i*70,-120,13,13,YE,0);ell(-245+i*70,-120,6,6,OR,0)}rr(-300,-186,600,24,8,CR,6);
 at(-180,-186,1,()=>{ell(0,-26,72,34,'#F7EBC8',0);c.beginPath();c.moveTo(-72,-26);c.quadraticCurveTo(0,40,72,-26);c.closePath();fs_('#B5743C',6);ell(0,-28,72,18,'#FFF6DF',6);for(const[a,b]of[[-30,-32],[0,-38],[30,-32],[-12,-26],[16,-26]])ell(a,b,15,8,'#E8A23A',3)});
 at(0,-186,1,()=>{ell(0,-14,86,16,'#FFFDF6',6);P([[-50,-20],[-40,-70,10,-66],[64,-60,58,-20]],'#B8622E',6);limb([[50,-34],[82,-58]],10,'#F7EBC8')});
 at(180,-186,1,()=>{for(const[a,f]of[[-44,'#C73B4E'],[0,'#E8A23A'],[44,'#C73B4E']]){P([[a-16,-62],[a+16,-62],[a+12,0],[a-12,0]],f,5);ell(a,-62,16,5,'#ffffff99',3)}})})};
const banniere=(x,y,t)=>at(x,y,1,()=>{rr(-330,-50,660,100,16,CR,7);txt('Bonne année 2027 !',0,3,60,OR)},Math.sin(t*1.5)*.012);
const fam=(t,dx=0)=>{person('papa',430+dx,960,.94,{t,mood:.9,open:.15,lx:.4,hl:[-84,-270],hr:[90,-270],blink:blk(t,.7)});person('mamie',650+dx,965,.94,{t,mood:.9,lx:.3,hl:[-60,-270],bl:-1,hr:[40,-268],br:1,tilt:Math.sin(t*2)*.03,blink:blk(t,2.2)});person('awa',1010+dx,965,.94,{t,mood:1,lx:-.3,hl:[-88,-262],hr:[88,-262],blink:blk(t,1.1)})};
// 0. accroche
S.push({t0:0,t1:mid(0,1),f(t){const h=frac(0,.36),q=pr(t,h,.4),b=back((t-h-.3)/.4),m=frac(0,.66);rayons(t,q>.5?'#5C7A2A':'#E8702A',q>.5?'#6E8F32':'#F0853E',640);
 const hit=t>m?Math.exp(-(t-m)*5)*Math.sin((t-m)*45):0;
 if(q<1)cadeau(1060+q*900,760-Math.abs(Math.sin(t*6))*26,2.1);
 person('kofi',470,1310,2.0,{t,fete:1,noShadow:1,mood:1,open:spk(t,'kof'),lx:lerp(.5,.35,q),ly:lerp(.1,-.1,q),tilt:Math.sin(t*3)*.04,blink:blk(t,1.2),hl:[-76,-130],hr:[lerp(70,140,q),lerp(-130,-215,q)],br:q>.3?-1:1});
 if(q>0){const sc=Math.max(.01,b);halo(1050,690,420*sc,.9);graine(1050+hit*6,690,3.5*sc*(1+hit*.05),t);
  const sw=pr(t,m-.28,.28),bk=pr(t,m,.35);if(t>m-.35)at(1330-sw*70+bk*120,610-bk*230,1.5,()=>{rr(-14,-20,28,190,8,'#8A5A2E',6);rr(-70,-62,140,66,10,'#9AA3A8',7)},lerp(.7,-.75,sw)+bk*1.6);
  if(t>m){for(let i=0;i<7;i++){const a=-2.6+i*.55,d=150+pr(t,m,.3)*110;c.beginPath();c.moveTo(1050+Math.cos(a)*d,660+Math.sin(a)*d);c.lineTo(1050+Math.cos(a)*(d+46),660+Math.sin(a)*(d+46));c.save();c.globalAlpha=1-pr(t,m+.25,.4);fs_(null,11,'#FFF6C8');c.restore()}}
  const k=back((t-h-.32)/.4);if(k>0)at(700,165,k,()=>{rr(-540,-95,1080,190,36,CR,9);txt('Le cadeau INCASSABLE',0,4,82,OR)},-.02)}}});
// 1. la fête
S.push({t0:mid(0,1),t1:mid(1,2),f(t,u,a){const q=pr(t,frac(1,.52),1.1);cam(lerp(lerp(690,790,u),1210,q),lerp(590,660,q),lerp(1.02,1.35,q),()=>{c.drawImage(BG.fete,0,0);fanions(500,250,1290,250,13,t);fanions(1290,250,2000,300,11,t);banniere(800,200,t);fam(t);table(800,985);
 person('aminata',225,1030,1.05,{t,mood:1,open:.35,lx:.2,hl:[-130,-290+Math.sin(t*7)*12],hr:[130,-290-Math.sin(t*7)*12],bl:-1,br:1,blink:blk(t,.3)});
 const j=Math.abs(Math.sin(t*5))*14;cadeau(1390,1000,.98);person('kofi',1190,1035-j,1.1,{t,fete:1,mood:1,open:.25,lx:.9,ly:.35,tilt:.09,hl:[-40,-150],bl:-1,hr:[92,-190+Math.sin(t*9)*6],blink:blk(t,1.8)})})}});
// 2. Papi appelle
const papiAssis=(t,o)=>{fauteuil(560,1015,1.08);person('papi',560,1010,1.08,{t,legs:165,pose:'assis',...o})};
S.push({t0:mid(1,2),t1:mid(3,4),f(t,u,a){const k=pr(t,l(3).t0-.25,.7),ap=pr(t,a+.9,1.5),o=spk(t,'pap'),ok=spk(t,'kof');cam(lerp(780,850,k),lerp(600,670,k),lerp(1.1,1.42,k),()=>{at(0,0,1,()=>{c.drawImage(BG.fete,-900,0)});fanions(-100,210,900,230,13,t);fanions(900,230,1700,200,11,t);
 cadeau(1330,985,.9);
 papiAssis(t,{mood:.7,open:o,lx:.7,ly:.15,tilt:.04+o*.03,hl:[-95,-190],hr:[lerp(235,104,k),lerp(-345+Math.sin(t*7)*16,-190,k)],br:k<.5?-1:1,blink:blk(t,2.1)});
 person('kofi',lerp(1210,960,ap),1015,1.1,{t,fete:1,walk:ap>0&&ap<1?(t-a)*8:null,mood:lerp(.3,.7,k),open:ok,ang:0,lx:-.7,ly:-.3,tilt:-.05+ok*.05,hl:[lerp(-60,-34,k),lerp(-120,-148,k)],bl:-1,hr:k>.3?[lerp(60,132,k),lerp(-120,-215,k)-ok*16]:[60,-120],br:k>.3?-1:1,blink:blk(t,1)});
 if(k>.9){const b=back((t-frac(3,.5))/.4);if(b>0)at(1185,455,b,()=>{for(const[x,y,r]of[[-82,98,13],[-60,72,18]])ell(x,y,r,r,'#fff',5);ell(0,0,104,78,'#fff',7);at(0,24,.72,()=>{ell(0,-14,86,16,'#FFFDF6',6);P([[-50,-20],[-40,-70,10,-66],[64,-60,58,-20]],'#B8622E',6);limb([[50,-34],[82,-58]],10,'#F7EBC8')})})}})}});
// 3. la bénédiction
S.push({t0:mid(3,4),t1:mid(4,5),f(t,u,a){const o=spk(t,'pap');cam(lerp(760,790,u),lerp(640,650,u),lerp(1.18,1.26,u),()=>{c.drawImage(BG.fete,-900,0);c.fillStyle='#5A2A0A77';c.fillRect(0,0,1700,1200);halo(820,620,760,.55);
 for(let i=0;i<18;i++){const y=980-((t*46+i*53)%760);ell(330+(i*97)%980+Math.sin(t+i)*14,y,4+i%3,4+i%3,'#FFE9A0',0)}
 person('kofi',915,1010,1.12,{t,fete:1,pose:'genoux',legs:55,mood:lerp(.25,.9,u),lid:.94,lx:-.3,ly:.3,tilt:-.05,hl:[-16,-92],bl:-1,hr:[16,-92],br:1});
 papiAssis(t,{mood:.55,open:o,lx:.75,ly:.45,lid:.15,tilt:.07+o*.02,hl:[-95,-190],hr:[244,-371+Math.sin(t*1.5)*3],blink:blk(t,2)});
 [[.02,'courage'],[.38,'entraide'],[.72,'bonté']].forEach(([f,s],i)=>{const st=frac(4,f)+.25,p=pr(t,st,.9),e=pr(t,st+1.15,.5),x0=715,y0=560,x1=1075,y1=430;if(p<=0)return;const x=lerp(lerp(x0,x1,p),915,e),y=lerp(lerp(y0,y1,p)-Math.sin(p*Math.PI)*90,905,e),z=lerp(.95,.35,e);if(e<1){graine(x,y,z,t+i);if(p>.4&&e<.4){c.save();c.globalAlpha=Math.min(1,(p-.4)/.3)*(1-e/.4);txt(s,x+44,y+4,46,'#FFF3C4',{a:'left',lw:10});c.restore()}}});
 const n=[.02,.38,.72].filter(f=>t>frac(4,f)+1.9).length;if(n)halo(915,905,70+n*26,.75)})}});
// 4. le cadeau
S.push({t0:mid(4,5),t1:mid(5,6),f(t,u,a){const op=pr(t,frac(5,.42),.45),v=back((t-frac(5,.5))/.5);cam(770,620,lerp(1.1,1.2,u),()=>{c.drawImage(BG.fete,-760,0);fanions(-60,190,800,240,11,t);fanions(800,240,1700,200,12,t);if(v>0)halo(800,690,380*v,.9);
 person('mamie',330,985,1.0,{t,mood:1,lx:.6,ly:.2,hl:[-20+Math.sin(t*12)*9,-300],bl:-1,hr:[20-Math.sin(t*12)*9,-300],br:1,blink:blk(t,.4)});person('papa',1210,985,.98,{t,mood:1,open:.25,lx:-.6,ly:.3,hl:[-84,-270],hr:[84,-270],blink:blk(t,1.3)});
 const hop=op>.5?Math.abs(Math.sin(t*6))*22:0;person('kofi',560,1030-hop,1.14,{t,fete:1,mood:1,open:op*.75,lx:.7,ly:lerp(.4,-.1,op),hl:[lerp(-50,-120,op),lerp(-130,-320,op)],bl:-1,hr:[lerp(150,128,op),lerp(-170,-320,op)],br:1,blink:blk(t,1)});person('aminata',1030,1030,1.05,{t,mood:1,open:.4,lx:-.6,ly:.1,hl:[-16+Math.sin(t*13)*9,-190],bl:-1,hr:[16-Math.sin(t*13)*9,-190],br:1,blink:blk(t,2.5)});
 if(v>0){voiture(800,lerp(960,735,v),Math.max(.05,v)*1.35,{vole:1,rot:t*9,r:Math.sin(t*5)*.07})}cadeau(800,1020,1.05,op)});if(op>0)conf(t,46)}});
// 5. cassée, puis maman
S.push({t0:mid(5,6),t1:mid(7,8),f(t,u,a){const k=pr(t,l(7).t0-.5,.8),w=pr(t,a+.3,1.3),o=spk(t,'mam'),g=pr(t,frac(7,.36),.7),x=lerp(330,815,pr(t,l(6).t1-.9,1.2));cam(lerp(960,930,k),lerp(650,640,k),1.3,()=>{c.drawImage(BG.nuit,0,0);halo(875,440,260,.35);
 const kn={t,fete:1,pose:'assis',legs:62,mood:lerp(-.85,.75,g),lid:lerp(.3,0,g),lx:lerp(.5,-.5,k),ly:lerp(.7,-.25,k),tilt:lerp(.1,-.06,k),hl:g>.3?[lerp(-50,-8,g),-150]:[-50,-112],bl:-1,hr:[52,-108],blink:blk(t,1)};
 person('kofi',1060,906,1.14,kn);if(g>0)for(let i=0;i<3;i++)graine(1060+(i-1)*36,808-(i==1?14:0),.4*g,t+i);
 person('awa',x,930,1.06,{t,legs:k>.9?130:lerp(275,130,ez((k-.5)*2.5)),pose:k>.9?'assis':'',walk:k<.95?t*7:null,mood:lerp(0,.8,k),open:o,lx:.7,ly:.25,tilt:.06+o*.02,hl:[-70,-175],bl:-1,hr:k>.9?[lerp(80,150,g),lerp(-170,-216,g)]:[78,-262],blink:blk(t,.4)},k<.9);
 voiture(1290,944,.86,{casse:1,r:-.07});roue(lerp(1230,1420,w),922+w*12,.86,w*7)});c.fillStyle='#1B224022';c.fillRect(0,0,W,H)}});
// 6. la classe, vue du fond
const classe=(t,lev)=>{[['ami',260,1060,1.15],['fille',640,1090,1.15],['ami',1290,1090,1.15],['aminata',1600,1060,1.15]].forEach(([k,x,y,s],i)=>dos(k,x,y-62+Math.sin(t*1.5+i)*3,s,t,lev))};
S.push({t0:mid(7,8),t1:mid(8,9),f(t,u,a){const z=pr(t,frac(8,.64),.7);cam(lerp(880,960,z),lerp(590,690,z),lerp(1.05,1.75,z),()=>{c.drawImage(BG.recit,0,0);const tr=Math.sin(t*34)*3*(.35+z);ell(0,0,0,0,null,0);
 at(0,0,1,()=>{person('kofi',970+tr*.5,815,1.02,{t,mood:-.55,open:0,lx:Math.sin(t*2.6)*.7,ly:.15,walk:Math.sin(t*30)*.22*(.5+z),hl:[-20,-116],bl:-1,hr:[20,-116],br:1,blink:blk(t,1)})});
 for(const i of[0,2]){const q=(t*.9+i/3)%1;c.save();c.globalAlpha=1-q;ell(970+(i-1)*112,450+q*60,7,11,'#8FD0EE',3,0,'#4B93B8');c.restore()}
 if(z<.98){c.save();c.translate(0,z*420);classe(t,0);c.restore()}})}});
// 7. il se souvient
S.push({t0:mid(8,9),t1:mid(9,10),f(t,u,a){const o=spk(t,'kof'),e=pr(t,frac(9,.66),.35);rayons(t,'#3F5E2A','#4B6D32',620);halo(760,900,620,.6+.1*Math.sin(t*3));
 c.save();c.globalAlpha=lerp(0,1,pr(t,a+.2,.4))*(1-e*.75);ell(1085,330,262,222,'#FFF1C8',9,0,YE);for(const[x,y,r]of[[862,520,24],[820,574,14]])ell(x,y,r,r,'#FFF1C8',7,0,YE);c.save();c.beginPath();c.ellipse(1085,330,256,216,0,0,7);c.clip();person('papi',1085,990,1.28,{t,noShadow:1,mood:.7,open:0,lx:-.5,ly:.2,hl:[-95,-190],hr:[95,-190],blink:blk(t,2)});c.restore();c.restore();
 person('kofi',520,1325,2.0,{t,noShadow:1,mood:lerp(.2,1,e),open:o,lid:lerp(.94,0,e),lx:lerp(.1,.2,e),ly:lerp(.15,-.15,e),tilt:lerp(.03,-.03,e),hy:-e*10,hl:[-64,-120],hr:[lerp(6,80,0),-128],br:1,bag:0});for(let i=0;i<3;i++)graine(520+(i-1)*64,1006-44-(i==1?22:0),.72+.1*Math.sin(t*5+i),t+i)}});
// 8. il récite
S.push({t0:mid(9,10),t1:mid(10,11),f(t,u,a){const f=pr(t,frac(10,.42),.5),ap=pr(t,frac(10,.74),.35),op=(.25+.4*Math.abs(Math.sin(t*8.5)))*(1-ap*.5);cam(lerp(940,900,ap),lerp(620,590,ap),lerp(1.35,1.1,ap),()=>{c.drawImage(BG.recit,0,0);halo(970,640,lerp(120,430,f),.75);
 person('kofi',970,815,1.05,{t,mood:lerp(.05,1,f),open:op,lx:lerp(-.3,0,f),ly:-.1,tilt:Math.sin(t*2.5)*.04,hl:[lerp(-56,-128,f),lerp(-124,-225,f)],bl:f>.3?1:-1,hr:[lerp(56,128,f),lerp(-124,-225,f)],br:f>.3?-1:1,blink:blk(t,1)});for(let i=0;i<3;i++)graine(970+(i-1)*34,660-(i==1?12:0),.38*f,t+i);
 classe(t,ap)});if(ap>0)conf(t,28*ap|0)}});
// 9. la leçon
S.push({t0:mid(10,11),t1:mid(11,12),f(t,u,a){cam(850,612,lerp(1.02,1.07,u),()=>{c.drawImage(BG.baobab,0,0);
 person('papa',400,1000,.9,{t,mood:.9,lx:.4,hl:[-84,-270],hr:[84,-270],blink:blk(t,.7)});person('mamie',1155,1005,.92,{t,mood:.9,lx:-.5,hl:[-60,-270],bl:-1,hr:[60,-268],br:1,blink:blk(t,2.2)});person('papi',620,1010,.93,{t,mood:.9,lx:.5,ly:.3,hl:[-90,-228],hr:[210,-385],blink:blk(t,2)});person('awa',1340,1005,.9,{t,mood:1,lx:-.5,hl:[-80,-262],hr:[88,-262],blink:blk(t,1.1)});
 person('aminata',1010,1040,1.02,{t,mood:1,open:.2,lx:-.4,hl:[-50,-120],hr:[125,-280+Math.sin(t*8)*10],br:1,blink:blk(t,.3)});
 person('kofi',810,1045,1.08,{t,fete:1,mood:1,lx:0,ly:-.1,hl:[-14,-122],bl:-1,hr:[56,-120],blink:blk(t,1.3)});for(let i=0;i<3;i++)graine(810+(i-1)*34,1045-205-(i==1?12:0),.4+.04*Math.sin(t*4+i),t+i)});
 const k=back((t-a-.35)/.5);at(665,150,k,()=>{rr(-585,-120,1170,240,40,CR,9);txt('Un cadeau peut se casser.',0,-54,64,O);txt("Une bénédiction, l'enfant la garde.",0,48,58,OR)},-.01)}});
// 10. question + logo
S.push({t0:mid(11,12),t1:T+1,f(t,u,a){const e=l(12).t1+.35,q=ez((t-e)/.5);c.fillStyle=LBG;c.fillRect(0,0,W,H);
 if(q<1){c.save();c.globalAlpha=1-q;for(let i=0;i<12;i++){const y=((i*191-(t-a)*60)%1200+1200)%1200-60;graine((i*263+40)%W,y,.5,t+i)}
  fauteuil(300,1010,1.05);person('papi',300,1005,1.05,{t,legs:165,pose:'assis',mood:.9,lx:.6,hl:[-95,-190],br:-1,hr:[220,-330+Math.sin(t*6)*12],blink:blk(t,2)});
  person('mamie',1200,1085,1.1,{t,mood:1,open:.15,lx:-.5,ly:.05,tilt:-.04,hl:[-60,-280],bl:-1,hr:[40,-276],br:1,blink:blk(t,1.5)});
  const k=back((t-a-.25)/.5);bulle(690,200,980,320,k,-250,270);if(k>.3)at(690,200,k,()=>{txt('Quelle bénédiction',0,-88,64,O);txt('vos aînés vous ont-ils laissée ?',0,-6,54,OR);txt('Écrivez-la en commentaire',0,90,44,GD)});c.restore()}
 if(q>0){c.save();c.globalAlpha=q;const s=900*lerp(.92,1,back((t-e)/.6))*(1+.012*Math.sin(t));c.drawImage(LOGO,W/2-s/2,H/2-s/2,s,s);c.restore()}}});
