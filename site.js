// Home page: a buried pipe in loose saturated sand, before and after an earthquake.
{
const c=document.getElementById('ground');
if(c){
 const g=c.getContext('2d'),btn=document.getElementById('shake'),say=document.getElementById('say');
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,first=say.innerHTML;
 const R=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
 const grains=Array.from({length:1500},()=>[R(),R(),R()]);
 let W=0,H=0,t=0,run=0,last=0,ru=0,up=0;const T=7;
 const amp=()=>run?Math.sin(Math.min(1,t/T)*Math.PI):0;
 const u=y=>amp()*Math.min(30,W*.03)*(1-y/H*.85)*Math.sin(t*9-(H-y)/H*2.6);
 function band(y0,y1,col){g.fillStyle=col;g.fillRect(0,y0,W,y1-y0+1)}
 function label(s,x,y,col,al='left'){g.fillStyle=col;g.textAlign=al;g.fillText(s,x,y)}
 function draw(){
  const k=devicePixelRatio||1;g.setTransform(k,0,0,k,0,0);
  const y0=H*.3,wt=H*.42,s1=H*.8,b=H*.9,r=Math.max(26,Math.min(46,W*.04)),px=W*.58;
  band(0,y0,'#19a5e0');
  const bump=up*H*.035,sx=u(y0);
  // crust with a bulge above the pipe
  g.fillStyle='#e6b85c';g.beginPath();g.moveTo(0,y0);
  for(let x=0;x<=W;x+=8)g.lineTo(x,y0-bump*Math.exp(-(((x-px)/(r*2.2))**2)));
  g.lineTo(W,y0);g.lineTo(W,wt+1);g.lineTo(0,wt+1);g.fill();
  band(wt,s1,'#0a62a8');band(s1,b,'#0a3f78');band(b,H,'#06284f');
  const n=Math.min(1500,Math.round(W*(s1-wt)/190));
  for(let i=0;i<n;i++){const[a,d,e]=grains[i],y=wt+4+d*(s1-wt-8),j=ru*amp()*5;
   g.fillStyle=e>.5?'#ffe09a':'#a9dcf6';g.beginPath();
   g.arc(a*W+u(y)+Math.sin(t*23+i)*j,y+Math.cos(t*19+i*2)*j,1.6+e*2.2,0,7);g.fill()}
  // instrument lines: they show how the ground bends
  g.strokeStyle='#ffffffc8';g.lineWidth=1.5;
  for(let i=1;i<9;i++){const x=W*i/9;g.beginPath();for(let y=y0+4;y<=b;y+=6)g.lineTo(x+u(y),y);g.stroke();
   for(let q=0;q<4;q++){const y=y0+12+q*(b-y0-20)/3;g.fillStyle='#fff';g.fillRect(x+u(y)-3.5,y-3.5,7,7)}}
  // house
  g.save();g.translate(W*.24+sx,y0+up*5);g.rotate(up*.07+amp()*.03*Math.sin(t*9));const h=Math.max(40,Math.min(78,H*.17));
  g.fillStyle='#fff';g.fillRect(-h*.55,-h*.72,h*1.1,h*.74);g.fillStyle='#06284f';g.beginPath();g.moveTo(-h*.68,-h*.7);g.lineTo(0,-h*1.16);g.lineTo(h*.68,-h*.7);g.fill();
  g.fillRect(-h*.1,-h*.36,h*.2,h*.37);g.fillStyle='#19a5e0';g.fillRect(-h*.42,-h*.5,h*.2,h*.2);g.fillRect(h*.22,-h*.5,h*.2,h*.2);g.restore();
  // pipe
  const p0=wt+(s1-wt)*.62,p1=wt+r*.55,py=p0+(p1-p0)*up,x=px+u(py);
  g.fillStyle='#06284f';g.beginPath();g.arc(x,py,r,0,7);g.fill();g.fillStyle='#ffd166';g.beginPath();g.arc(x,py,r*.8,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,py,r*.66,0,7);g.fill();
  if(up>.03){g.strokeStyle='#ffffffa0';g.setLineDash([5,5]);g.beginPath();g.arc(px,p0,r,0,7);g.stroke();g.setLineDash([])}
  // labels
  g.font='600 '+(W<600?14:16)+'px Figtree,sans-serif';const m=Math.max(16,(W-1200)/2+40);
  const tag=(s,X,Y,al)=>{const w=g.measureText(s).width;g.fillStyle='#06284f';g.fillRect(al=='right'?X-w-8:X-8,Y-17,w+16,25);label(s,X,Y,'#fff',al)};
  tag('Loose saturated sand',m,s1-14);W<600?tag('Pipe',x-r-16,py+5,'right'):tag('Buried pipeline',x+r+16,py+5);tag('Water table',W-m,wt+7,'right');
  if(H-b>26)label('Bedrock',m,H-(H-b)/2+5,'#fff');
 }
 function step(now){
  if(!run)return;const dt=Math.min(.04,(now-last)/1000);last=now;t+=dt;
  ru=Math.min(1,Math.max(ru,(t-.8)/2));if(ru>.6&&t<T)up=Math.min(1,up+dt/4.4);
  if(t>=T)done();draw();if(run)requestAnimationFrame(step)}
 function done(){run=0;up=1;btn.textContent='Reset the ground';btn.disabled=false;
  say.innerHTML='The sand lost its strength and the light, hollow pipe floated up. Stopping this at low cost is one of the questions studied in <a href="'+(self.SPA?'#research':'research.html')+'">my research</a>.'}
 btn.onclick=()=>{if(up){up=ru=t=0;btn.textContent='Shake the ground';say.innerHTML=first;return draw()}
  if(calm){done();return draw()}
  t=0;run=1;last=performance.now();btn.disabled=true;btn.textContent='Shaking…';say.textContent='Shaking squeezes the water between the grains. Pressure rises until the sand behaves like a liquid.';requestAnimationFrame(step)};
 const ro=new ResizeObserver(()=>{W=c.clientWidth;H=c.clientHeight;if(!W)return;const k=devicePixelRatio||1;c.width=W*k;c.height=H*k;draw()});ro.observe(c);
 document.fonts?.ready.then(()=>W&&draw());
}
// Publications: search and topic filter
const q=document.getElementById('q'),s=document.getElementById('topic');
if(q){const f=()=>{let n=0;document.querySelectorAll('.pub').forEach(p=>{const ok=(!s.value||p.dataset.k==s.value)&&q.value.toLowerCase().trim().split(/\s+/).every(w=>p.textContent.toLowerCase().includes(w));p.hidden=!ok;n+=ok});
 document.getElementById('count').textContent=n?n+(n==1?' publication':' publications')+' shown':'No match here. Try a shorter word, or search the full IRIS archive linked above.'};q.oninput=s.onchange=f;f()}
}
