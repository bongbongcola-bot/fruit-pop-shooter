import { FRUIT_COLORS } from './constants.js';

function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
export function drawFruit(ctx,x,y,r,type,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.shadowColor='rgba(22,35,75,.24)';ctx.shadowBlur=8;ctx.shadowOffsetY=5;
 const grad=ctx.createRadialGradient(-r*.35,-r*.4,2,0,0,r);grad.addColorStop(0,'#fff');grad.addColorStop(.12,FRUIT_COLORS[type]);grad.addColorStop(1,shade(FRUIT_COLORS[type],-.18));ctx.fillStyle=grad;ctx.strokeStyle='#21305c';ctx.lineWidth=Math.max(2,r*.09);ctx.beginPath();ctx.arc(0,0,r*.88,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.shadowColor='transparent';
 if(type==='grape'){ctx.fillStyle='rgba(255,255,255,.18)';for(const [gx,gy] of [[-8,-10],[5,-12],[-12,2],[3,2],[11,10],[-5,12]]){ctx.beginPath();ctx.arc(gx*r/22,gy*r/22,r*.28,0,7);ctx.fill();}}
 ctx.fillStyle='#48a85c';ctx.strokeStyle='#21305c';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(r*.18,-r*.87,r*.32,r*.14,-.35,0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle='#1f3156';ctx.beginPath();ctx.arc(-r*.27,-r*.08,r*.075,0,7);ctx.arc(r*.27,-r*.08,r*.075,0,7);ctx.fill();ctx.strokeStyle='#1f3156';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,r*.08,r*.17,.15,Math.PI-.15);ctx.stroke();ctx.fillStyle='rgba(255,160,170,.8)';ctx.beginPath();ctx.arc(-r*.48,r*.16,r*.11,0,7);ctx.arc(r*.48,r*.16,r*.11,0,7);ctx.fill();ctx.restore();
}
function shade(hex,amount){const n=parseInt(hex.slice(1),16),r=Math.max(0,Math.min(255,(n>>16)+amount*255)),g=Math.max(0,Math.min(255,((n>>8)&255)+amount*255)),b=Math.max(0,Math.min(255,(n&255)+amount*255));return `rgb(${r},${g},${b})`;}

export class Renderer{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');}
 resize(w,h,dpr=window.devicePixelRatio||1){this.canvas.width=w*dpr;this.canvas.height=h*dpr;this.canvas.style.width=`${w}px`;this.canvas.style.height=`${h}px`;this.ctx.setTransform(dpr,0,0,dpr,0,0);}
 draw(game){const {ctx}=this,w=game.width,h=game.height;ctx.clearRect(0,0,w,h);this.background(w,h);this.grid(game);this.aim(game);if(game.projectile)drawFruit(ctx,game.projectile.x,game.projectile.y,game.radius,game.projectile.type);this.launcher(game);this.falling(game);game.particles.draw(ctx);}
 background(w,h){const {ctx}=this,g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#83dcf1');g.addColorStop(.56,'#d9f2e8');g.addColorStop(1,'#fff0bd');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.fillStyle='rgba(255,255,255,.23)';for(let y=70;y<h;y+=90)for(let x=(y/90%2)*40;x<w;x+=90){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}}
 grid(game){const {ctx}=this;for(const c of game.grid.occupied()){const p=game.grid.cellCenter(c.row,c.col);drawFruit(ctx,p.x,p.y,game.radius,c.type);}ctx.setLineDash([8,8]);ctx.strokeStyle='rgba(255,75,103,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(12,game.dangerY);ctx.lineTo(game.width-12,game.dangerY);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#d94a65';ctx.font='800 11px sans-serif';ctx.fillText('⚠ 위험선',18,game.dangerY-8);}
 aim(game){if(game.projectile||game.state!=='playing')return;const {ctx}=this,pts=game.aimPath;ctx.save();ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=5;ctx.lineCap='round';ctx.setLineDash([2,13]);ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();ctx.restore();}
 launcher(game){const {ctx}=this,{x,y}=game.launcher;ctx.save();ctx.translate(x,y);ctx.fillStyle='#7a492c';ctx.strokeStyle='#26335b';ctx.lineWidth=4;roundRect(ctx,-50,12,100,42,16);ctx.fill();ctx.stroke();ctx.fillStyle='#d89345';for(let i=-38;i<40;i+=20){roundRect(ctx,i,17,13,32,5);ctx.fill();}ctx.restore();drawFruit(ctx,x,y,game.radius,game.current);ctx.fillStyle='#26335b';ctx.font='800 12px sans-serif';ctx.textAlign='center';ctx.fillText('다음',x+72,y+16);drawFruit(ctx,x+72,y+42,game.radius*.58,game.next);ctx.textAlign='start';}
 falling(game){for(const f of game.falling)drawFruit(this.ctx,f.x,f.y,game.radius,f.type,Math.max(.25,f.life));}
}
