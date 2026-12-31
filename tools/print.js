// Grow a fingerprint: noise, combed again and again along the ridge directions of a whorl
const fs=require('fs'),{execFileSync}=require('child_process');const W=440,H=560,L=11.5,R=10,A=32;let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const th=new Float32Array(W*H),C=[[0,.16],[.015,-.02]],D=[[-.62,-.62],[.60,-.66]];
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=(i-W/2)/(W/2),y=-(j-H*.47)/(W/2);let t=0;for(const c of C)t+=.5*Math.atan2(y-c[1],x-c[0]);for(const d of D)t-=.5*Math.atan2(y-d[1],x-d[0]);th[j*W+i]=t+.07*Math.sin(x*4+y*3)}
const ker=[];for(let a=0;a<A;a++){const t=a/A*Math.PI,k=[];let m=0;for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++){const p=-u*Math.sin(t)-v*Math.cos(t)*-1*-1,q=u*Math.cos(t)-v*Math.sin(t);const g=Math.exp(-(p*p/(2*3.4*3.4)+q*q/(2*4.6*4.6)))*Math.cos(2*Math.PI*p/L);k.push(g);m+=g}ker.push(k.map(g=>g-m/k.length))}
let f=new Float32Array(W*H);for(let i=0;i<f.length;i++)f[i]=rnd()<.02?1:rnd()*.1-.05;
for(let it=0;it<16;it++){const o=new Float32Array(W*H);for(let j=R;j<H-R;j++)for(let i=R;i<W-R;i++){let a=Math.round(((th[j*W+i]%Math.PI+Math.PI)%Math.PI)/Math.PI*A)%A;const k=ker[a];let s=0,n=0;for(let v=-R;v<=R;v++){const b=(j+v)*W+i;for(let u=-R;u<=R;u++)s+=k[n++]*f[b+u]}o[j*W+i]=Math.tanh(s*(it<3?3:.5))}f=o}
const g=Buffer.alloc(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=(i-W/2)/(W*.47),y=(j-H*.49)/(H*.47),r=Math.pow(Math.abs(x),2.3)+Math.pow(Math.abs(y),2.3),m=Math.max(0,Math.min(1,(1-r)/.16)),e=m*m*(3-2*m);g[j*W+i]=Math.round(255*(f[j*W+i]*.5+.5)*e)}
fs.writeFileSync('p.gray',g);execFileSync('ffmpeg',['-y','-v','error','-f','rawvideo','-pix_fmt','gray','-s',`${W}x${H}`,'-i','p.gray','-vf','scale=1100:1400:flags=bicubic,gblur=sigma=2.2','print.png']);
