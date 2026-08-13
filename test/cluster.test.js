import test from 'node:test';
import assert from 'node:assert/strict';
import { Grid } from '../src/game/Grid.js';
import { findFloating } from '../src/game/Cluster.js';

const grid = (cells) => { const g=new Grid({rows:6,cols:5}); cells.forEach(([r,c])=>g.set(r,c,'x')); return g; };
test('첫 행과 이어진 과일은 유지한다', () => assert.equal(findFloating(grid([[0,0],[1,0],[2,0]])).length,0));
test('중간 연결 고리가 제거되면 아래 그룹이 낙하한다', () => assert.equal(findFloating(grid([[0,0],[2,0],[2,1]])).length,2));
test('여러 갈래 중 하나라도 천장에 이어지면 유지한다', () => assert.equal(findFloating(grid([[0,0],[0,2],[1,0],[1,1],[2,0]])).length,0));
