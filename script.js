const canvas=document.getElementById('roses');
const ctx=canvas.getContext('2d');
let w,h,dpr,started=performance.now();
function resize(){
  const r=canvas.getBoundingClientRect(); dpr=Math.min(devicePixelRatio||1,2);
  w=r.width;h=r.height;canvas.width=w*dpr;canvas.height=h*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
window.addEventListener('resize',resize);resize();

const flowers=[
  {x:0,y:-125,s:1.0,delay:0},
  {x:-90,y:-65,s:.78,delay:.35},
  {x:90,y:-65,s:.78,delay:.55},
  {x:-48,y:5,s:.68,delay:.8},
  {x:48,y:5,s:.68,delay:1}
];
function ease(t){return 1-Math.pow(1-t,3)}
function rose(x,y,size,elapsed,delay){
  let bloom=ease(Math.max(0,Math.min(1,(elapsed-delay)/1.7)));
  ctx.save();ctx.translate(x,y);ctx.scale(size*bloom,size*bloom);
  // Curled rose petals: layered bezier petals form a recognizable rose silhouette.
  for(let layer=0;layer<6;layer++){
    const count=7-layer, radius=5+layer*5;
    for(let i=0;i<count;i++){
      const a=i/count*Math.PI*2+layer*.43;
      ctx.save();ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.bezierCurveTo(-radius-9,-radius-18,-radius+8,-radius-29,2,-radius-23);
      ctx.bezierCurveTo(radius+18,-radius-17,radius+12,-radius+3,0,0);
      ctx.fillStyle=['#7e1237','#a51b49','#c52b5c','#e13b70','#f04b83','#ff719d'][layer];
      ctx.globalAlpha=.88;ctx.fill();
      ctx.strokeStyle='#ff9fbd';ctx.globalAlpha=.32;ctx.lineWidth=1.1;ctx.stroke();
      ctx.restore();
    }
  }
  // Spiral of tiny terminal/code glyphs adds the digital animation aesthetic.
  const symbols='{}<>[]01/*LOVE';
  ctx.font='7px monospace';ctx.fillStyle='#ff83ad';ctx.globalAlpha=.7;
  for(let i=0;i<100;i++){
    const a=i*.31+elapsed*.28,rr=2+i*.17;
    ctx.fillText(symbols[i%symbols.length],Math.cos(a)*rr,Math.sin(a)*rr*.75);
  }
  ctx.restore();
}
function leaf(x,y,rot,scale){
 ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(scale,scale);
 ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-35,-25,-54,-7,-48,5);ctx.bezierCurveTo(-30,18,-8,9,0,0);
 ctx.fillStyle='#1d593c';ctx.fill();ctx.strokeStyle='#4b9368';ctx.lineWidth=1;ctx.stroke();ctx.restore();
}
function draw(now){
 const elapsed=(now-started)/1000;ctx.clearRect(0,0,w,h);
 const unit=Math.min(w/400,1.12),cx=w/2,cy=h*.44;
 // stems draw upward gradually
 ctx.lineCap='round';ctx.lineWidth=3.5;ctx.strokeStyle='#276644';
 flowers.forEach((f,i)=>{let p=ease(Math.max(0,Math.min(1,(elapsed-1.1)/1.5)));
   ctx.beginPath();ctx.moveTo(cx,cy+145*unit);ctx.lineTo(cx+f.x*.22*unit,cy+f.y*unit+15*unit);ctx.stroke();
   if(i%2===0)leaf(cx+f.x*.12*unit,cy+70*unit,i?-.8:.8,.8*unit);
 });
 flowers.forEach(f=>rose(cx+f.x*unit,cy+f.y*unit, f.s*unit,elapsed,f.delay));
 // Elegant wrapping paper and ribbon
 let p=ease(Math.max(0,Math.min(1,(elapsed-1.8)/1.1)));
 ctx.globalAlpha=p;ctx.fillStyle='#7c1c42';
 ctx.beginPath();ctx.moveTo(cx-112*unit,cy+125*unit);ctx.lineTo(cx+112*unit,cy+125*unit);ctx.lineTo(cx+15*unit,cy+235*unit);ctx.lineTo(cx,cy+260*unit);ctx.lineTo(cx-15*unit,cy+235*unit);ctx.closePath();ctx.fill();
 ctx.fillStyle='#bd3a69';ctx.beginPath();ctx.moveTo(cx-78*unit,cy+125*unit);ctx.lineTo(cx+78*unit,cy+125*unit);ctx.lineTo(cx,cy+218*unit);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(cx-15*unit,cy+165*unit);ctx.quadraticCurveTo(cx-65*unit,cy+180*unit,cx-78*unit,cy+205*unit);ctx.quadraticCurveTo(cx-35*unit,cy+203*unit,cx,cy+185*unit);ctx.quadraticCurveTo(cx+35*unit,cy+203*unit,cx+78*unit,cy+205*unit);ctx.quadraticCurveTo(cx+65*unit,cy+180*unit,cx+15*unit,cy+165*unit);ctx.fillStyle='#e35a8a';ctx.fill();
 ctx.globalAlpha=1;requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
document.getElementById('loveBtn').addEventListener('click',()=>{
 document.getElementById('surprise').textContent='Seni her geçen gün daha çok seviyorum. İyi ki varsın, güzelim 🌹';
});
