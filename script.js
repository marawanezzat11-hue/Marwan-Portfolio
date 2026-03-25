
const c=document.getElementById('bg'),x=c.getContext('2d');
c.width=innerWidth;c.height=innerHeight;
let p=[...Array(100)].map(()=>({x:Math.random()*c.width,y:Math.random()*c.height,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}));
function a(){
x.clearRect(0,0,c.width,c.height);
p.forEach(i=>{
i.x+=i.vx;i.y+=i.vy;
if(i.x<0||i.x>c.width)i.vx*=-1;
if(i.y<0||i.y>c.height)i.vy*=-1;
p.forEach(j=>{
let d=Math.hypot(i.x-j.x,i.y-j.y);
if(d<120){x.strokeStyle='rgba(34,211,238,.15)';x.beginPath();x.moveTo(i.x,i.y);x.lineTo(j.x,j.y);x.stroke();}
});
x.fillStyle='#22d3ee';x.fillRect(i.x,i.y,2,2);
});
requestAnimationFrame(a);
}
a();
