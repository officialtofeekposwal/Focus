import { THEME } from './theme.js';

/* Painted landscape: s={p progress 0..1, m mood 1..5, w water 0..1, z sleep hours or null, g trained, f focus minutes, r reading goal reached, k seed} */
export const SCENE=(()=>{
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join('')},al=(c,a)=>c+Math.round(Math.max(0,Math.min(1,a))*255).toString(16).padStart(2,'0');
const rnd=k=>()=>{k=Math.imul(k^k>>>15,k|1);k^=k+Math.imul(k^k>>>7,k|61);return((k^k>>>14)>>>0)/4294967296};
/* the sky of the current theme for a mood of 1 to 5: top, middle, horizon */
const sky=m=>{const[T,M,H,A,,,,F]=THEME.sc(),q=((m||3)-3)/2,f=c=>q<0?mix(c,F,-q*.34):mix(c,A,q*.17);return[f(T),f(M),f(H)]};
let grain;const paper=()=>{if(!grain){grain=document.createElement('canvas');grain.width=grain.height=160;const g=grain.getContext('2d'),d=g.createImageData(160,160),r=rnd(99);for(let i=0;i<d.data.length;i+=4){const v=r()>.5?255:0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r()*9}g.putImageData(d,0,0)}return grain};
function ridge(c,w,h,y,a,k,col,mist,d){const g=c.createLinearGradient(0,y-a*.9,0,y+a*.55);g.addColorStop(0,col);g.addColorStop(1,mist);c.fillStyle=g;c.beginPath();c.moveTo(-w*.05,h);for(let i=0;i<=120;i++){const x=i/120*6+k;c.lineTo((i/120*1.1-.05)*w+d,y-a*(.42+.34*Math.sin(x*.9)+.16*Math.sin(x*2.1+k)+.05*Math.sin(x*4.6+k*2)))}c.lineTo(w*1.05,h);c.fill()}
const draw=(c,w,h,s,t=0)=>{
 const[,,,A,B,FAR,NEAR,F]=THEME.sc(),p=s.raw?s.p:.4+.6*s.p,m=s.m||3,u=Math.min(w,h),small=u<150&&!s.live,X=s.x||0,r=rnd((s.k||7)*7919+13),K=sky(m),d=(1-p)*.66,top=mix(K[0],F,d*.8),mid=mix(K[1],K[0],d*.85),hor=mix(K[2],K[1],d*.7),hy=h*.655,L=w>h*1.25;
 let g=c.createLinearGradient(0,0,0,hy);g.addColorStop(0,top);g.addColorStop(.56,mid);g.addColorStop(1,hor);c.fillStyle=g;c.fillRect(0,0,w,h);
 if(!small)for(let i=0;i<(s.r?46:20);i++){const x=r()*w,y=r()*h*.42,q=r();c.globalAlpha=Math.max(0,(s.r?.75:.42)-p*.3)*(.4+.6*Math.abs(Math.sin(t*.5+q*9)));c.fillStyle=A;c.beginPath();c.arc(x,y,.5+q*.9,0,7);c.fill()}c.globalAlpha=1;
 const R=u*(L?.145:.155),sx=w*(L?.735:.64)-X*w*.006,sy=hy+R*.5+(h*.335-hy-R*.5)*p,glow=1+(s.f>0?.22:0)+Math.sin(t*.6)*.02;
 g=c.createRadialGradient(sx,sy,R*.6,sx,sy,R*6.2*glow);g.addColorStop(0,al(B,.5+.35*p));g.addColorStop(.28,al(B,.22+.12*p));g.addColorStop(1,al(B,0));c.fillStyle=g;c.fillRect(0,0,w,h);
 g=c.createRadialGradient(sx,sy,R*.94,sx,sy,R*1.9*glow);g.addColorStop(0,al(A,.5));g.addColorStop(1,al(A,0));c.fillStyle=g;c.fillRect(0,0,w,h);
 g=c.createLinearGradient(0,sy-R,0,sy+R);g.addColorStop(0,A);g.addColorStop(1,B);c.fillStyle=g;c.beginPath();c.arc(sx,sy,R,0,7);c.fill();
 const n=s.z==null?2:s.z<6?6:s.z<7?4:2;for(let i=0;i<n;i++){const kx=u*(.34+r()*.42),cx=((r()*1.5*w+t*(s.live?w*.03:4+i))%(w*1.6))-w*.3,cy=h*(.13+r()*.34);c.save();c.translate(cx,cy);c.scale(1,.075+r()*.04);g=c.createRadialGradient(0,0,0,0,0,kx);g.addColorStop(0,al(mix(hor,A,.45),.55));g.addColorStop(1,al(hor,0));c.fillStyle=g;c.beginPath();c.arc(0,0,kx,0,7);c.fill();c.restore()}
 if(s.g){c.strokeStyle=al(F,.72);c.lineWidth=Math.max(s.live?1.4:.9,u*.0038);c.lineCap='round';for(let i=0;i<5;i++){const x=(((.42+i*(s.live?.075:.04)+t*(s.live?.07:.009))%1.3+1.3)%1.3-.15)*w,y=h*(.235+[.045,.018,0,.03,.062][i]*(s.live?1.5:1)+Math.sin(t*.8+i)*.01),b=u*(s.live?.045:.0155),fl=Math.sin(t*(s.live?7:4.2)+i*1.3)*b*.7;c.beginPath();c.moveTo(x-b,y-fl);c.quadraticCurveTo(x-b*.45,y-b*.38,x,y);c.quadraticCurveTo(x+b*.45,y-b*.38,x+b,y-fl);c.stroke()}}
 const hh=Math.min(h,w*.8),k=(s.k||0)%17*.61;ridge(c,w,h,hy+h*.015,hh*.2,k+1,mix(FAR,hor,.5),mix(hor,A,.12),X*w*.005);ridge(c,w,h,hy+h*.05,hh*.17,k+4.2,mix(FAR,hor,.16),mix(FAR,hor,.55),X*w*.01);ridge(c,w,h,hy+h*.085,hh*.11,k+7.7,mix(NEAR,FAR,.3),mix(FAR,hor,.3),X*w*.016);
 const ly=h*(.79-.07*(s.w||0));g=c.createLinearGradient(0,ly,0,h);g.addColorStop(0,mix(hor,FAR,.42));g.addColorStop(.35,mix(FAR,NEAR,.45));g.addColorStop(1,mix(NEAR,F,.6));c.fillStyle=g;c.fillRect(0,ly,w,h-ly);
 c.save();c.beginPath();c.rect(0,ly,w,h-ly);c.clip();c.translate(sx,ly);c.scale(1,(h-ly)/(R*2.1));g=c.createRadialGradient(0,0,0,0,0,R*2.1);g.addColorStop(0,al(B,.55));g.addColorStop(1,al(B,0));c.fillStyle=g;c.fillRect(-R*2.2,0,R*4.4,R*2.2);c.restore();
 c.fillStyle=A;for(let i=0;i<11;i++){const y=ly+(i+.5)*(h-ly)/11.5,l=R*(1.15-i*.07)*(.6+.4*Math.sin(t*1.1+i*2.3));c.globalAlpha=(.16+.4*p)*(1-i*.075);c.beginPath();c.ellipse(sx+Math.sin(t*.7+i*1.4)*R*.1,y,Math.max(1,l),Math.max(.5,h*.0021),0,0,7);c.fill()}c.globalAlpha=1;
 if(s.rip>=0&&s.rip<2){c.strokeStyle=A;c.lineWidth=1.5;for(let i=0;i<3;i++){const q=s.rip-i*.22;if(q<0||q>1.5)continue;c.globalAlpha=(1-q/1.5)*.7;c.beginPath();c.ellipse(w*.5,ly+(h-ly)*.3,u*.24*q+2,u*.04*q+1,0,0,7);c.stroke()}c.globalAlpha=1}
 g=c.createLinearGradient(0,h*.8,0,h);g.addColorStop(0,mix(NEAR,F,.55));g.addColorStop(1,F);c.fillStyle=g;c.beginPath();c.moveTo(0,h*.845);c.bezierCurveTo(w*.2,h*.825,w*.36,h*.95,w*.62,h*1.01);c.lineTo(0,h*1.01);c.fill();
 if(!small&&t){for(let i=0;i<(s.live?9:16);i++){const a=r(),b=r(),q=r(),y=(1-(b+t*.008*(1+q))%1)*h*.9,x=((a+Math.sin(t*.12+i)*.02)%1)*w;c.globalAlpha=(.1+.34*Math.abs(Math.sin(t*.5+i*1.7)))*p;c.fillStyle=A;c.beginPath();c.arc(x,y,.7+q*1.5,0,7);c.fill()}c.globalAlpha=1}
 if(!small){const f=c.createPattern(paper(),'repeat');c.fillStyle=f;c.fillRect(0,0,w,h)}};
return{sky,draw:(...a)=>THEME.hold(()=>draw(...a))}})();
