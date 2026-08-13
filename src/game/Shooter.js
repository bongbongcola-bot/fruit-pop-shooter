export function aimVelocity(sx,sy,tx,ty,speed=700){
  let dx=tx-sx,dy=ty-sy; const minUp=Math.abs(dx)*0.18+1; if(dy>-minUp)dy=-minUp;
  const len=Math.hypot(dx,dy)||1; return {vx:dx/len*speed,vy:dy/len*speed};
}
export function stepProjectile(p,dt,bounds){
  p.x+=p.vx*dt;p.y+=p.vy*dt;let bounced=false;
  if(p.x-p.radius<bounds.left){p.x=bounds.left+p.radius;p.vx=Math.abs(p.vx);bounced=true;}
  if(p.x+p.radius>bounds.right){p.x=bounds.right-p.radius;p.vx=-Math.abs(p.vx);bounced=true;}
  return {bounced,ceiling:p.y-p.radius<=bounds.top};
}
export function circlesCollide(a,b){return Math.hypot(a.x-b.x,a.y-b.y)<=a.radius+b.radius;}
export function snapCell(grid,x,y,hitRow=null,hitCol=null){
  let candidates=null;
  if(hitRow!=null){candidates=[{row:hitRow,col:hitCol},...grid.neighbors(hitRow,hitCol)];}
  return grid.findNearestEmpty(x,y,candidates) ?? grid.findNearestEmpty(x,y);
}
export function traceAim(start,velocity,bounds,maxSegments=2,maxLength=900){
  const points=[{x:start.x,y:start.y}];let x=start.x,y=start.y,vx=velocity.vx,vy=velocity.vy,remaining=maxLength;
  for(let i=0;i<maxSegments&&remaining>0;i++){
    const wallX=vx<0?bounds.left:bounds.right; const tWall=(wallX-x)/vx; const tTop=(bounds.top-y)/vy;
    const t=Math.max(0,Math.min(tWall>0?tWall:Infinity,tTop>0?tTop:Infinity,remaining/Math.hypot(vx,vy)));
    x+=vx*t;y+=vy*t;points.push({x,y});remaining-=Math.hypot(vx*t,vy*t);if(t===tTop)break;vx=-vx;
  } return points;
}
