import { Grid } from './Grid.js';
import { findMatch } from './Matcher.js';
import { findFloating } from './Cluster.js';
import { aimVelocity,stepProjectile,circlesCollide,snapCell,traceAim } from './Shooter.js';
import { scoreShot,shouldAddRow } from './scoring.js';
import { FRUITS,INITIAL_ROWS,DANGER_ROW } from './constants.js';
import { Renderer } from './Renderer.js';
import { Particles } from './Particles.js';
import { AudioFX } from './Audio.js';

export class Game{
 constructor(canvas,hud,events={}){this.canvas=canvas;this.hud=hud;this.events=events;this.renderer=new Renderer(canvas);this.audio=new AudioFX();this.particles=new Particles();this.pointer={x:0,y:0};this.boundFrame=t=>this.frame(t);this.setupInput();this.resize();}
 randomFruit(){const available=[...new Set(this.grid?.occupied().map(c=>c.type))];const pool=available.length?available:FRUITS;return pool[Math.floor(Math.random()*pool.length)];}
 start(){this.score=0;this.combo=0;this.maxCombo=0;this.popped=0;this.misses=0;this.falling=[];this.projectile=null;this.current=FRUITS[Math.floor(Math.random()*FRUITS.length)];this.next=FRUITS[Math.floor(Math.random()*FRUITS.length)];this.state='playing';this.createGrid();this.last=performance.now();cancelAnimationFrame(this.raf);this.raf=requestAnimationFrame(this.boundFrame);this.updateHud();}
 createGrid(){const cols=this.width<500?8:10;this.radius=Math.min(23,(this.width-28)/(cols*2+1));this.grid=new Grid({rows:14,cols,radius:this.radius,originX:(this.width-(cols*2+1)*this.radius)/2,originY:68});for(let r=0;r<INITIAL_ROWS;r++)for(let c=0;c<cols-(r%2);c++)this.grid.set(r,c,FRUITS[Math.floor(Math.random()*FRUITS.length)]);this.dangerY=this.grid.cellCenter(DANGER_ROW,0).y+this.radius;this.launcher={x:this.width/2,y:this.height-92};this.pointer={x:this.width/2,y:this.height*.35};}
 resize(){const rect=this.canvas.parentElement.getBoundingClientRect();this.width=Math.max(300,rect.width);this.height=Math.max(500,rect.height);this.renderer.resize(this.width,this.height);if(this.grid){const cells=this.grid.occupied();this.createGrid();this.grid.cells.forEach(r=>r.fill(null));for(const c of cells)if(this.grid.isValid(c.row,c.col))this.grid.set(c.row,c.col,c.type);}}
 get aimPath(){const v=aimVelocity(this.launcher.x,this.launcher.y,this.pointer.x,this.pointer.y,1);return traceAim(this.launcher,v,{left:this.radius,right:this.width-this.radius,top:68},3,900);}
 aim(x,y){if(this.state!=='playing'||this.projectile)return;this.pointer={x,y:Math.min(y,this.launcher.y-50)};}
 shoot(){if(this.state!=='playing'||this.projectile)return;this.audio.unlock();const v=aimVelocity(this.launcher.x,this.launcher.y,this.pointer.x,this.pointer.y,720);this.projectile={x:this.launcher.x,y:this.launcher.y,type:this.current,radius:this.radius,...v};this.current=this.next;this.next=this.randomFruit();this.audio.play('shoot');}
 setupInput(){const pos=e=>{const r=this.canvas.getBoundingClientRect(),p=e.touches?.[0]||e.changedTouches?.[0]||e;return{x:(p.clientX-r.left)*this.width/r.width,y:(p.clientY-r.top)*this.height/r.height};};this.canvas.addEventListener('pointermove',e=>{const p=pos(e);this.aim(p.x,p.y)});this.canvas.addEventListener('pointerdown',e=>{e.preventDefault();const p=pos(e);this.aim(p.x,p.y)});this.canvas.addEventListener('pointerup',e=>{e.preventDefault();const p=pos(e);this.aim(p.x,p.y);this.shoot()});}
 frame(now){if(this.state==='playing'){const dt=Math.min(.025,(now-this.last)/1000);this.update(dt);this.renderer.draw(this);}this.last=now;if(this.state!=='ended')this.raf=requestAnimationFrame(this.boundFrame);}
 update(dt){this.particles.update(dt);for(const f of this.falling){f.vy+=500*dt;f.y+=f.vy*dt;f.life-=dt*.42;}this.falling=this.falling.filter(f=>f.y<this.height+80&&f.life>0);if(!this.projectile)return;const hit=stepProjectile(this.projectile,dt,{left:0,right:this.width,top:66});if(hit.bounced)this.audio.play('bounce');let target=null,contact=hit.ceiling;if(hit.ceiling)target=snapCell(this.grid,this.projectile.x,this.projectile.y);else for(const c of this.grid.occupied()){const p=this.grid.cellCenter(c.row,c.col);if(circlesCollide(this.projectile,{...p,radius:this.radius*.9})){contact=true;target=snapCell(this.grid,this.projectile.x,this.projectile.y,c.row,c.col);break;}}if(contact)this.land(target);}
 land(cell){if(!cell){this.end();return;}const type=this.projectile.type;this.grid.set(cell.row,cell.col,type);this.projectile=null;const match=findMatch(this.grid,cell.row,cell.col);let dropped=[];if(match.length){for(const c of match){const p=this.grid.cellCenter(c.row,c.col);this.particles.burst(p.x,p.y,type);this.grid.clear(c.row,c.col);}dropped=findFloating(this.grid);for(const c of dropped){const p=this.grid.cellCenter(c.row,c.col),t=this.grid.get(c.row,c.col);this.falling.push({...p,type:t,vy:40+Math.random()*80,life:1});this.grid.clear(c.row,c.col);}const result=scoreShot({matched:match.length,dropped:dropped.length,combo:this.combo});this.score+=result.points;this.combo=result.combo;this.maxCombo=Math.max(this.maxCombo,this.combo);this.popped+=match.length+dropped.length;this.misses=0;this.particles.score(this.launcher.x,this.launcher.y-90,`+${result.points}`);this.audio.play(dropped.length?'drop':'pop');}else{this.combo=0;this.misses++;if(shouldAddRow(this.misses)){this.addRow();this.misses=0;}}this.updateHud();if(this.isGameOver())this.end();}
 addRow(){this.grid.addTopRow(Array.from({length:this.grid.cols},()=>FRUITS[Math.floor(Math.random()*FRUITS.length)]));}
 isGameOver(){return this.grid.occupied().some(c=>this.grid.cellCenter(c.row,c.col).y+this.radius>=this.dangerY);}
 pause(){if(this.state==='playing'){this.state='paused';this.events.pause?.();}else if(this.state==='paused')this.resume();}
 resume(){this.state='playing';this.last=performance.now();this.events.resume?.();}
 end(){this.state='ended';this.audio.play('gameover');this.events.end?.({score:this.score,maxCombo:this.maxCombo,popped:this.popped});}
 updateHud(){this.hud.score.textContent=this.score.toLocaleString();this.hud.combo.textContent=this.combo?`×${this.combo}`:'—';this.hud.misses.textContent=`${this.misses}/6`;}
 destroy(){cancelAnimationFrame(this.raf);}
}
