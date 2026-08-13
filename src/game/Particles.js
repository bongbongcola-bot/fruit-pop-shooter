import { FRUIT_COLORS,MAX_PARTICLES } from './constants.js';
export class Particles {
 constructor(){this.items=[];this.popups=[];}
 burst(x,y,type,count=14){for(let i=0;i<count&&this.items.length<MAX_PARTICLES;i++){const a=Math.random()*Math.PI*2,s=50+Math.random()*150;this.items.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-50,life:1,color:FRUIT_COLORS[type]});}}
 score(x,y,text){this.popups.push({x,y,text,life:1});}
 update(dt){for(const p of this.items){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=240*dt;p.life-=dt*1.6;}this.items=this.items.filter(p=>p.life>0);for(const p of this.popups){p.y-=35*dt;p.life-=dt;}this.popups=this.popups.filter(p=>p.life>0);}
 draw(ctx){for(const p of this.items){ctx.globalAlpha=p.life;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,4,0,7);ctx.fill();}for(const p of this.popups){ctx.globalAlpha=p.life;ctx.fillStyle='#fff';ctx.strokeStyle='#15234b';ctx.lineWidth=4;ctx.font='bold 22px sans-serif';ctx.strokeText(p.text,p.x,p.y);ctx.fillText(p.text,p.x,p.y);}ctx.globalAlpha=1;}
}
