/* Вышивка: общий код для открытки и страницы гостей */
const TAU=Math.PI*2,{sin,cos,PI,min,max,hypot,atan2,random,round}=Math,$=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* память браузера гостя */
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('wed27-'+k));v===null?localStorage.removeItem('wed27-'+k):localStorage.setItem('wed27-'+k,JSON.stringify(v))}catch{}return null};
const cleanName=v=>v.replace(/\s+/g,' ').trim().slice(0,22);
/* ---------- нитки: у каждого цвета три близких тона ---------- */
const C={red:['#c5342b','#b52a24','#d3443a'],wine:['#7c1719','#6b1215','#8b1f20'],saf:['#f0a92e','#e59a1c','#f7b94a'],
 iv:['#f5ead3','#eadcbe','#fdf5e4'],ind:['#22386f','#1b2e5e','#2d4682'],sky:['#7fa9c9','#6d99bb','#95bad5'],
 gr:['#5f8148','#53733e','#6f9355'],pink:['#eb8f86','#e17d75','#f3a59c']};
const S=(x1,y1,x2,y2,c,w=2)=>({x1,y1,x2,y2,c:C[c][random()*3|0],w});
function sew(k,s){
 k.lineCap='round';
 k.lineWidth=s.w+.5;k.strokeStyle='rgba(20,5,5,.3)';k.beginPath();k.moveTo(s.x1+.6,s.y1+1.1);k.lineTo(s.x2+.6,s.y2+1.1);k.stroke();
 k.lineWidth=s.w;k.strokeStyle=s.c;k.beginPath();k.moveTo(s.x1,s.y1);k.lineTo(s.x2,s.y2);k.stroke();
 const dx=s.x2-s.x1,dy=s.y2-s.y1,o=-s.w*.22;
 k.lineWidth=s.w*.32;k.strokeStyle='rgba(255,255,255,.3)';k.beginPath();k.moveTo(s.x1+dx*.2+o,s.y1+dy*.2+o);k.lineTo(s.x1+dx*.72+o,s.y1+dy*.72+o);k.stroke();
}
/* ---------- фигуры ---------- */
function petal(o,x,y,a,len,wid,c,c2){
 const dx=cos(a),dy=sin(a),n=max(5,len/2.1|0);
 for(let i=0;i<=n;i++){const t=i/n,h=wid*.5*sin(PI*Math.pow(t*.94+.03,.8)),px=x+dx*t*len,py=y+dy*t*len,f=min(h*.7,len*(1-t)+1);
  for(const q of[-1,1]){const ex=px+dx*f-dy*h*q,ey=py+dy*f+dx*h*q;
   if(c2&&h>5){const m=.5;o.push(S(px+(ex-px)*m,py+(ey-py)*m,ex,ey,c),S(px,py,px+(ex-px)*(m+.06),py+(ey-py)*(m+.06),c2))}
   else o.push(S(px,py,ex,ey,c))}}
 return o}
function ring(o,x,y,r1,r2,c,a0=0,a1=TAU,gap=2.3){
 const n=max(6,Math.abs(a1-a0)*r2/gap|0),k=(r2-r1)/r2*.35;
 for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n;o.push(S(x+cos(a)*r1,y+sin(a)*r1,x+cos(a+k)*r2,y+sin(a+k)*r2,c))}return o}
function disc(o,x,y,r,c){for(let v=-r;v<=r;v+=1.9){const h=Math.sqrt(max(0,r*r-v*v));o.push(S(x-h,y+v+h*.25,x+h,y+v-h*.25,c))}return o}
function flower(o,x,y,r,n,p,rot=0){
 for(let i=0;i<n;i++)petal(o,x,y,rot+i*TAU/n,r,r*2.5/n*1.05,p[0],p[1]);
 ring(o,x,y,r*.2,r*.34,p[2]);disc(o,x,y,r*.2,p[3]||p[1]);return o}
function rosette(o,x,y,r,p){
 const n=max(10,r/7|0);
 disc(o,x,y,r*.16,p[2]);ring(o,x,y,r*.18,r*.3,p[1]);ring(o,x,y,r*.33,r*.52,p[0]);ring(o,x,y,r*.55,r*.61,p[2]);
 for(let i=0;i<n;i++){const a=i*TAU/n;petal(o,x+cos(a)*r*.64,y+sin(a)*r*.64,a,r*.36,r*3.2/n,i%2?p[0]:p[1])}return o}
function pome(o,x,y,r,a){
 for(const d of[-.42,0,.42])petal(o,x+cos(a)*r*.86,y+sin(a)*r*.86,a+d,r*.62,r*.34,'red');
 ring(o,x,y,r*.66,r,'red');ring(o,x,y,r*.56,r*.65,'saf');disc(o,x,y,r*.55,'wine');
 for(let i=0;i<6;i++){const b=a+i*TAU/6;disc(o,x+cos(b)*r*.33,y+sin(b)*r*.33,r*.12,'pink')}disc(o,x,y,r*.12,'iv');return o}
function strand(o,pts,c,w=2.6){for(let i=1;i<pts.length;i++)o.push(S(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],c,w));return o}
function smooth(P,step){
 const r=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c,n=max(2,hypot(c[0]-b[0],c[1]-b[1])/step|0);
  for(let j=0;j<n;j++){const t=j/n,u=t*t,v=u*t;r.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(3*b[k]-a[k]-3*c[k]+d[k])*v)))}}
 r.push(P[P.length-1]);return r}
/* равный шаг стежка по всей длине */
function even(p,step){const r=[p[0]];let acc=0;for(let i=1;i<p.length;i++){let[a,b]=p[i-1],L=hypot(p[i][0]-a,p[i][1]-b),d=step-acc;for(;d<=L;d+=step)r.push([a+(p[i][0]-a)*d/L,b+(p[i][1]-b)*d/L]);acc=L-(d-step)}return r}
/* гладь по буквам: рисуем слово в памяти и заполняем его косыми стежками */
function lettering(o,str,x,y,w,h,c,fit){
 const q=2,cv=document.createElement('canvas'),k=cv.getContext('2d',{willReadFrequently:true}),F=s=>`${s}px "Yeseva One",Georgia,serif`;
 let fs=fit||h*1.25;k.font=F(100);fs=min(fs,w/(k.measureText(str).width/100));
 cv.width=max(1,w*q);cv.height=max(1,h*q);k.scale(q,q);k.font=F(fs);k.textAlign='center';k.textBaseline='alphabetic';
 const m=k.measureText(str);k.fillText(str,w/2,h/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
 const D=k.getImageData(0,0,cv.width,cv.height).data,hit=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&D[((b*q|0)*cv.width+(a*q|0))*4+3]>110;
 const gap=max(1.05,min(2.3,fs/52)),lw=gap*1.18,mx=max(7,min(17,fs/7)),A=-.5,dx=cos(A),dy=sin(A),L=w/dx,t=[];
 for(let b=0;b<h+w*.55;b+=gap/dx){let s=-1,lim=mx;
  for(let d=0;d<=L;d+=.5){const X=d*dx,Y=b+d*dy,on=hit(X,Y);
   if(on&&s<0){s=d;lim=mx*(.55+random()*.45)}
   if(s>=0&&(!on||d-s>lim)){if(d-s>.8)t.push(S(x+s*dx,y+b+s*dy,x+X,y+Y,c,lw));s=on?d:-1;lim=mx}}}
 t.sort((a,b)=>a.x1-b.x1);o.push(...t);return fs}

function rng(s){let h=2166136261;for(const c of s.toLowerCase())h=Math.imul(h^c.codePointAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
/* одно имя всегда даёт один и тот же цветок */
const PALS=[['iv','pink','saf','ind'],['saf','iv','ind','iv'],['pink','iv','ind','saf'],['ind','sky','saf','iv'],['sky','iv','saf','ind']];
function guestFlower(o,name,x,y,fr){
 const q=rng(name),pick=a=>a[q()*a.length|0],pal=pick(PALS),n=6+(q()*7|0),out=pick(['gr','saf','ind']);
 for(let i=0;i<n;i++){const a=(i+.5)*TAU/n;petal(o,x+cos(a)*fr*.4,y+sin(a)*fr*.4,a,fr*.72,fr*1.5/n,out)}
 flower(o,x,y,fr,n,pal);if(q()>.4)ring(o,x,y,fr*.4,fr*.47,'red');return o}
