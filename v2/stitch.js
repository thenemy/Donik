/* Нежная вышивка: шёлк, жемчужные узелки, полупрозрачные лепестки */
const TAU=Math.PI*2,{sin,cos,PI,min,max,hypot,atan2,random,round,sqrt,pow}=Math,$=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('wed27n-'+k));v===null?localStorage.removeItem('wed27n-'+k):localStorage.setItem('wed27n-'+k,JSON.stringify(v))}catch{}return null};
const cleanName=v=>v.replace(/\s+/g,' ').trim().slice(0,22);
/* ---------- нитки: у каждого цвета три близких тона ---------- */
const C={red:['#cf8388','#c7777e','#d99297'],wine:['#a65f6a','#9b5460','#b26b76'],saf:['#cba766','#c19b58','#d6b679'],
 iv:['#fffdf9','#fdf4ee','#ffffff'],ind:['#8ea6bd','#829bb4','#9bb1c7'],sky:['#bccfde','#aec4d6','#c9d9e5'],
 gr:['#97aa87','#8a9e7a','#a5b696'],pink:['#efb9b6','#e8aba9','#f4c9c5'],coc:['#8f6469','#80575d','#a0777c'],peach:['#f3c7ab','#eebb9b','#f7d5bf']};
/* стежок, прозрачная ткань лепестка, жемчужный узелок */
const S=(x1,y1,x2,y2,c,w=1.2,a=1)=>({x1,y1,x2,y2,c:C[c][random()*3|0],w,a});
const F=(p,c,a)=>({p,x1:p[0][0],y1:p[0][1],c:(C[c]||[c])[0],a});
const K=(x,y,r,c)=>({r,x1:x,y1:y,c:C[c][random()*3|0]});
function sew(k,s){
 if(s.p){k.globalAlpha=s.a;k.fillStyle=s.c;k.beginPath();s.p.forEach((q,i)=>i?k.lineTo(q[0],q[1]):k.moveTo(q[0],q[1]));k.closePath();k.fill();k.globalAlpha=1;return}
 if(s.r){const c=(x,y,r,f)=>{k.fillStyle=f;k.beginPath();k.arc(x,y,r,0,TAU);k.fill()};c(s.x1+.4,s.y1+.9,s.r+.3,'rgba(130,80,85,.2)');c(s.x1,s.y1,s.r,s.c);c(s.x1-s.r*.3,s.y1-s.r*.35,s.r*.35,'rgba(255,255,255,.65)');return}
 const L=(o,p,w,c)=>{k.lineWidth=w;k.strokeStyle=c;k.beginPath();k.moveTo(s.x1+o,s.y1+p);k.lineTo(s.x2+o,s.y2+p);k.stroke()};
 k.lineCap='round';k.globalAlpha=s.a;if(s.w>=1.1)L(.4,.9,s.w+.3,'rgba(130,80,85,.2)');L(0,0,s.w,s.c);if(s.w>=1.5)L(-s.w*.2,-s.w*.2,s.w*.3,'rgba(255,255,255,.45)');k.globalAlpha=1;
}
/* ---------- фигуры ---------- */
/* лепесток из органзы: слои прозрачной ткани, шёлковые нити от основания, тонкий контур */
function silk(o,x,y,a,len,wid,c,c2,leaf,bend=(random()-.5)*.22){
 const dx=cos(a),dy=sin(a),h=t=>wid*.5*(leaf?sin(PI*pow(t,.85)):pow(t,.62)*sqrt(max(0,1-pow(t,5)))*1.12),
  at=(t,u)=>{const v=u*h(t)+bend*len*t*t,q=len*t*(leaf?1:1-.07*(1-u*u)*(t>.9?1:0));return[x+dx*q-dy*v,y+dy*q+dx*v]};
 for(const z of[.5,.72,.88,1]){const p=[];for(let i=0;i<=12;i++)p.push(at(i/12*z,1));for(let i=12;i>=0;i--)p.push(at(i/12*z,-1));o.push(F(p,c,z==1?.42:.2))}
 const m=max(2,round(wid/(leaf?4.5:3)));
 for(let i=0;i<=m;i++){const u=m?-.78+1.56*i/m:0,e=leaf?.55+random()*.3:.34+random()*.34;let q=at(.05,u);for(let j=1;j<=3;j++){const w=at(.05+(e-.05)*j/3,u);o.push(S(q[0],q[1],w[0],w[1],c2,.8,.8-.17*j));q=w}}
 if(leaf)strand(o,[at(0,0),at(.35,0),at(.7,0),at(.95,0)],c2,.9);
 const n=max(6,round((len+wid*.5)/3.4));for(const u of[-1,1]){let q=at(0,u);for(let i=1;i<=n;i++){const w=at(i/n,u);o.push(S(q[0],q[1],w[0],w[1],leaf||c=='iv'?c2:c,.85,c=='iv'?.75:.9));q=w}}
 return o}
function knots(o,x,y,r,n,c){for(let i=0;i<n;i++){const a=i*2.4,d=r*sqrt(i/n);o.push(K(x+cos(a)*d,y+sin(a)*d,max(.9,r*.24),c))}return o}
/* p: лепесток, его тень, серединка */
function blossom(o,x,y,r,n,p,rot=random()*TAU){
 for(let i=0;i<n;i++)silk(o,x,y,rot+i*TAU/n,r,r*(n<7?1.12:6.2/n),p[0],p[1]);
 const m=n*2+2;for(let i=0;i<m;i++){const a=rot+(i+.5)*TAU/m,d=r*(.3+.14*(i%2)),X=x+cos(a)*d,Y=y+sin(a)*d;o.push(S(x+cos(a)*r*.08,y+sin(a)*r*.08,X,Y,p[2],.75,.9),K(X,Y,max(.9,r*.036),p[2]))}
 return knots(o,x,y,r*.11,r>20?7:4,p[3]||'gr')}
function peony(o,x,y,r,p,rot=random()*TAU){
 [[8,1,.86],[7,.78,.72],[6,.56,.56],[5,.36,.4]].forEach(([n,z,w],j)=>{for(let i=0;i<n;i++)silk(o,x,y,rot+j*.45+i*TAU/n,r*z,r*w,j%2?p[1]:p[0],j%2?p[0]:p[1])});
 return knots(o,x,y,r*.12,9,p[2])}
function bud(o,x,y,r,a,p){for(const d of[-.38,.38,0])silk(o,x,y,a+d,r*(d?1:1.12),r*.62,p[0],p[1]);for(const d of[-.6,.6])silk(o,x,y,a+d,r*.55,r*.2,'gr','gr',1);return o}
/* веточка: leaf — листья, euc — круглые листья, gyp — гипсофила с жемчужинами */
function sprig(o,x,y,a,len,kind,side=random()<.5?1:-1){
 const pts=[],n=max(6,len/5|0),b=side*.5,pos=t=>[x+cos(a+b*t)*len*t,y+sin(a+b*t)*len*t];for(let i=0;i<=n;i++)pts.push(pos(i/n));strand(o,pts,'gr',1.1);
 const m=min(kind=='gyp'?8:10,max(3,round(len/(kind=='gyp'?15:11))));
 for(let i=1;i<=m;i++){const t=.14+.86*i/m,[X,Y]=pos(t),q=i%2?1:-1,z=1-.5*t,A=a+b*t*2;
  if(kind=='gyp'){const L=len*.2*z,B=A+q*.75,e=[X+cos(B)*L,Y+sin(B)*L];strand(o,[[X,Y],e],'gr',.8);for(const d of[-.6,0,.6]){const g=[e[0]+cos(B+d)*L*.4,e[1]+sin(B+d)*L*.4];strand(o,[e,g],'gr',.6);o.push(K(g[0],g[1],max(1.2,len*.017),i%3?'iv':'pink'))}}
  else if(kind=='euc')silk(o,X,Y,A+q*1.05,len*.17*z,len*.15*z,'gr','gr',0);
  else silk(o,X,Y,i==m?A:A+q*.62,len*.25*z,len*.085*z,'gr','gr',1)}
 return o}
const ROSE=['pink','red','saf'],CREAM=['iv','peach','saf'],PEACH=['peach','pink','saf'],BLUE=['sky','ind','saf'],DUST=['red','wine','saf'];
function spray(o,x,y,a,L){
 sprig(o,x,y,a-.42,L,'leaf',-1);sprig(o,x,y,a+.06,L*1.08,'gyp',1);sprig(o,x,y,a+.55,L*.86,'euc',1);
 const at=(d,b)=>[x+cos(a+b)*L*d,y+sin(a+b)*L*d];let q=at(.62,-.12);bud(o,q[0],q[1],L*.13,a-.1,ROSE);
 q=at(.4,.42);blossom(o,q[0],q[1],L*.16,5,CREAM);q=at(.38,-.5);blossom(o,q[0],q[1],L*.14,5,BLUE);q=at(.17,0);return peony(o,q[0],q[1],L*.24,ROSE)}
function pome(o,x,y,r,a){
 for(const d of[-.5,0,.5])silk(o,x+cos(a)*r*.8,y+sin(a)*r*.8,a+d,r*.55,r*.26,'red','wine',1);
 const circ=z=>Array.from({length:33},(_,i)=>[x+cos(i*TAU/32)*r*z,y+sin(i*TAU/32)*r*z]);
 for(const z of[.55,.78,1])o.push(F(circ(z),'pink',.42));
 for(const u of[-.8,-.5,-.2,.2,.5,.8]){const p=[];for(let i=1;i<10;i++){const b=PI*i/10;p.push([x-cos(a)*cos(b)*r*.96-sin(a)*u*sin(b)*r,y-sin(a)*cos(b)*r*.96+cos(a)*u*sin(b)*r])}strand(o,p,'red',.75)}
 strand(o,circ(1),'red',1.1);o.push(F(circ(.46),'iv',.9));return knots(o,x,y,r*.4,11,'wine')}
function strand(o,pts,c,w=1.2){for(let i=1;i<pts.length;i++)o.push(S(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],c,w));return o}
/* сердце из двух нитей */
function heart(o,x,y,r){const h=(q,c)=>{const p=[];for(let i=0;i<=22;i++){const t=PI*i/22;p.push([x+q*r*pow(sin(t),3),y-r*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/16])}strand(o,p,c,1.5)};h(-1,'red');h(1,'saf');return o}
function smooth(P,step){
 const r=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c,n=max(2,hypot(c[0]-b[0],c[1]-b[1])/step|0);
  for(let j=0;j<n;j++){const t=j/n,u=t*t,v=u*t;r.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(3*b[k]-a[k]-3*c[k]+d[k])*v)))}}
 r.push(P[P.length-1]);return r}
/* равный шаг стежка по всей длине */
function even(p,step){const r=[p[0]];let acc=0;for(let i=1;i<p.length;i++){let[a,b]=p[i-1],L=hypot(p[i][0]-a,p[i][1]-b),d=step-acc;for(;d<=L;d+=step)r.push([a+(p[i][0]-a)*d/L,b+(p[i][1]-b)*d/L]);acc=L-(d-step)}return r}
/* силуэт пары: линии обведены по их снимку, в открытке только нить. Рисунок в поле 810×850 */
function couple(x,y,w){
 const k=w/810,P=p=>p.map(([a,b])=>[x+(a+20)*k,y+(b-85)*k]),step=max(2.2,3.2*k),
  line=(o,p,c,z=1.3)=>strand(o,even(smooth(P(p),1.2),step),c,z),
  area=(o,p,c,a)=>o.push(F(smooth(P(p.concat([p[0]])),4),c,a)),
  along=(p,m)=>{const e=even(smooth(P(p),1),1);return Array.from({length:m+1},(_,i)=>e[round(i*(e.length-1)/m)])},
  /* прядь к пряди между двумя краями */
  hair=(o,A,B,n,cs,gap)=>{const m=max(8,round(46*k*2)),a=along(A,m),b=along(B,m);for(let i=0;i<=n;i++){const u=i/n,c=cs[i%cs.length];let skip=0;for(let j=0;j<m;j++){if(skip-->0)continue;if(i&&i<n&&random()<gap){skip=1;continue}
   const q=t=>[a[t][0]+(b[t][0]-a[t][0])*u,a[t][1]+(b[t][1]-a[t][1])*u],[s,e]=[q(j),q(j+1)];o.push(S(s[0],s[1],e[0],e[1],c,i&&i<n?1:1.3,i&&i<n?.8:1))}}},
  at=(a,b)=>P([[a,b]])[0];
 const hisFace=[[284,188],[297,222],[306,258],[311,286],[303,312],[305,334],[312,357],[309,369],[297,375],[293,390],[296,400],[288,407],[292,417],[284,431],[285,450],[272,466],[242,474],[205,468],[168,440],[140,400],[131,352]],
  hisTop=[[291,172],[272,144],[205,121],[140,119],[78,148],[40,200],[27,262],[40,318],[68,380]],hisIn=[[285,190],[250,181],[212,187],[197,222],[176,290],[150,306],[136,290],[96,276],[84,330],[72,381]],
  herFace=[[420,300],[412,326],[409,346],[404,364],[393,382],[380,398],[381,410],[395,417],[402,428],[396,437],[404,445],[400,455],[405,464],[407,473],[400,488],[405,501],[424,511],[452,510],[474,494]],
  herOut=[[422,246],[450,216],[505,203],[565,208],[628,238],[678,305],[694,390],[708,480],[728,600],[728,730],[700,866]],herIn=[[424,252],[428,300],[452,352],[478,412],[480,476],[500,545],[560,606],[632,656],[678,740],[684,860]];
 return[
  [0,1500,o=>{area(o,[[131,352],[90,362],[70,384],[64,432],[190,520],[218,520],[212,474],[205,468]],'peach',.3);area(o,hisFace.concat([[84,330],[96,276],[136,290],[150,306],[176,290],[197,222],[212,187],[250,181]]),'peach',.36);area(o,herFace.concat([[484,553],[520,549],[492,500],[480,430],[455,360],[428,300]]),'peach',.36);line(o,hisFace,'coc',1.4)}],
  [300,1500,o=>line(o,herFace,'red',1.4)],
  [1300,700,o=>{line(o,[[134,292],[112,278],[92,284],[83,305],[89,335],[106,358],[124,354],[133,338]],'coc');line(o,[[122,302],[104,300],[101,320],[113,336]],'coc',1);
   line(o,[[230,293],[262,281],[290,285],[310,294]],'coc',1.7);line(o,[[262,312],[282,318],[301,315]],'coc',1.3);line(o,[[260,403],[276,406],[291,404]],'red',1.2);
   line(o,[[411,350],[424,361],[441,365]],'coc',1.4);line(o,[[409,356],[404,362]],'coc',1);line(o,[[414,338],[426,331],[440,337]],'coc',1.3);line(o,[[398,445],[412,449],[428,442]],'red',1.2)}],
  [1500,1900,o=>{area(o,hisTop.concat(hisIn.slice().reverse()),'coc',.36);hair(o,hisTop,hisIn,13,['coc','wine','coc'],.1)}],
  /* фата за волосами */
  [1500,1500,o=>{const v=[[520,206],[620,212],[706,290],[744,430],[768,600],[774,760],[756,870]];area(o,v.concat([[690,880],[640,600],[560,300]]),'sky',.3);for(const z of[.3,.62])line(o,v.map(([a,b],i)=>[a-(a-560)*z*.35*min(1,i/2),b]),'sky',.8);line(o,v,'ind',1);for(const p of along(v,24))o.push(K(p[0],p[1],max(1.1,3.4*k),'iv'))}],
  [1900,2300,o=>{area(o,herOut.concat(herIn.slice().reverse()),'coc',.36);hair(o,herOut,herIn,26,['wine','coc','coc','wine'],.07)}],
  [2100,1300,o=>{area(o,[[62,430],[100,450],[195,520],[213,478],[240,478],[271,503],[272,545],[302,592],[324,660],[338,760],[342,840],[342,872],[250,872],[120,872],[20,872],[-6,868],[-10,840],[-14,770],[-14,700],[-8,560],[14,502],[50,474],[48,428]],'red',.2);
   line(o,[[68,380],[62,428]],'coc');line(o,[[211,472],[212,500],[234,560]],'coc',1.1);line(o,[[48,428],[62,428],[120,464],[195,522]],'red');line(o,[[48,428],[58,484],[96,528],[140,562],[195,522]],'red');line(o,[[212,478],[240,478],[270,502],[272,532],[258,548]],'red');
   line(o,[[50,474],[14,502],[-8,560],[-14,700],[-6,880]],'red');line(o,[[262,545],[300,590],[324,660],[338,760],[344,870]],'red');line(o,[[236,562],[266,650],[292,760],[306,880]],'red',1);line(o,[[0,604],[90,640],[140,720],[160,880]],'red',1);
   for(const p of[[247,604],[272,680],[291,756]]){const q=at(...p);o.push(K(q[0],q[1],max(1.5,5*k),'saf'))}}],
  [2300,1300,o=>{area(o,[[484,553],[545,548],[600,620],[668,700],[690,880],[356,880],[344,840],[360,790],[400,720],[450,650],[492,600]],'iv',.9);area(o,[[484,553],[545,548],[600,620],[668,700],[690,870],[540,870],[560,700]],'pink',.16);line(o,[[472,512],[478,535],[484,553]],'red',1.1);line(o,[[484,553],[512,547],[544,549]],'red');line(o,[[484,553],[488,580],[496,600]],'red',1);
   line(o,[[496,598],[450,650],[400,720],[360,790],[344,840],[352,880]],'red');line(o,[[566,624],[524,680],[498,760],[474,880]],'pink',1);line(o,[[520,600],[500,660],[455,730]],'pink',1)}],
  [3100,700,o=>heart(o,...at(352,176),30*k)],
  /* букет закрывает нижний край */
  [3000,2200,o=>{const g=(a,b,c,l,t,s)=>{const q=at(a,b);sprig(o,q[0],q[1],c,l*k,t,s)};g(150,845,PI+.55,150,'leaf',1);g(140,865,PI-.1,150,'gyp',-1);g(610,845,-.55,150,'leaf',-1);g(620,865,.1,150,'gyp',1);g(270,820,-PI/2-.5,120,'euc',-1);g(480,820,-PI/2+.5,120,'gyp',1);g(370,820,-PI/2,110,'leaf',1);
   const b=(a,c,r,p,n)=>{const q=at(a,c);n?blossom(o,q[0],q[1],r*k,n,p):peony(o,q[0],q[1],r*k,p)}; b(74,838,30,BLUE,5);b(692,838,30,BLUE,5);b(142,856,46,CREAM,6);b(622,856,46,PEACH,6);b(470,868,64,PEACH);b(214,874,34,DUST,5);b(556,880,40,CREAM,5);b(286,868,60,ROSE);b(420,902,32,BLUE,5);b(340,904,30,CREAM,5);b(380,858,78,ROSE)}],
  [4300,700,o=>{const q=at(546,214),r=at(588,226),t=at(508,212);blossom(o,q[0],q[1],24*k,5,CREAM);blossom(o,r[0],r[1],19*k,5,ROSE);blossom(o,t[0],t[1],17*k,5,ROSE)}]]}
/* буквы: рисуем слово в памяти и заполняем тонкими косыми стежками */
function lettering(o,str,x,y,w,h,c,fit,face='Great Vibes'){
 const q=3,cv=document.createElement('canvas'),k=cv.getContext('2d',{willReadFrequently:true}),T=s=>s+'px "'+face+'",Georgia,serif',box=m=>[m.actualBoundingBoxLeft+m.actualBoundingBoxRight,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent];
 k.font=T(100);const[bw,bh]=box(k.measureText(str)),fs=min(fit||1e4,(w-4)/bw*100,(h-4)/bh*100);
 cv.width=max(1,w*q);cv.height=max(1,h*q);k.scale(q,q);k.font=T(fs);const m=k.measureText(str),[mw,mh]=box(m),X0=(w-mw)/2+m.actualBoundingBoxLeft,Y0=(h-mh)/2+m.actualBoundingBoxAscent;
 k.fillText(str,X0,Y0);k.lineWidth=fs*.003;k.strokeText(str,X0,Y0);
 const D=k.getImageData(0,0,cv.width,cv.height).data,hit=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&D[((b*q|0)*cv.width+(a*q|0))*4+3]>90;
 const gap=max(.8,min(1.7,fs/95)),lw=gap*1.15,mx=max(6,min(15,fs/8)),A=-.6,dx=cos(A),dy=sin(A),L=w/dx,t=[];
 for(let b=0;b<h+w*.7;b+=gap/dx){let s=-1,lim=mx;
  for(let d=0;d<=L;d+=.34){const X=d*dx,Y=b+d*dy,on=hit(X,Y);if(on&&s<0){s=d;lim=mx*(.55+random()*.45)}
   if(s>=0&&(!on||d-s>lim)){t.push(S(x+s*dx,y+b+s*dy,x+X,y+Y,c,lw));s=on?d:-1}}}
 t.sort((a,b)=>a.x1-b.x1);for(const z of t)o.push(z);return fs}

function rng(s){let h=2166136261;for(const c of s.toLowerCase())h=Math.imul(h^c.codePointAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
/* одно имя всегда даёт один и тот же цветок */
function guestFlower(o,name,x,y,fr){
 const q=rng(name),pick=a=>a[q()*a.length|0],p=pick([ROSE,CREAM,PEACH,BLUE,DUST]),k=pick(['leaf','euc','gyp']),n=4+(q()*3|0),a0=q()*TAU;
 for(let i=0;i<n;i++)sprig(o,x,y,a0+i*TAU/n,fr*1.12,i%2?k:'leaf',1);
 return q()<.5?peony(o,x,y,fr*.66,p,a0):blossom(o,x,y,fr*.72,5+(q()*3|0),p,a0)}
