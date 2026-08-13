import test from 'node:test';
import assert from 'node:assert/strict';
import { aimVelocity, stepProjectile, circlesCollide, snapCell } from '../src/game/Shooter.js';
import { Grid } from '../src/game/Grid.js';

test('아래 조준은 위쪽 최소 각도로 제한한다', () => assert.ok(aimVelocity(0,0,0,100,10).vy < 0));
test('좌우 벽에서 수평 속도가 반전된다', () => {
 const p={x:9,y:50,vx:5,vy:-1,radius:2}; stepProjectile(p,1,{left:0,right:10,top:0}); assert.ok(p.vx<0);
});
test('천장 충돌을 알린다', () => assert.equal(stepProjectile({x:5,y:3,vx:0,vy:-5,radius:2},1,{left:0,right:10,top:0}).ceiling,true));
test('원형 과일 충돌을 거리로 판정한다', () => { assert.equal(circlesCollide({x:0,y:0,radius:10},{x:19,y:0,radius:10}),true); assert.equal(circlesCollide({x:0,y:0,radius:10},{x:21,y:0,radius:10}),false); });
test('충돌 후 점유 셀 대신 가장 가까운 빈 셀에 스냅한다', () => {
 const g=new Grid({rows:3,cols:3,radius:20}); g.set(0,0,'a'); const c=g.cellCenter(0,0); assert.deepEqual(snapCell(g,c.x,c.y,0,0),{row:1,col:0});
});
