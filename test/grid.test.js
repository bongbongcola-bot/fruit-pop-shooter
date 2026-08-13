import test from 'node:test';
import assert from 'node:assert/strict';
import { Grid } from '../src/game/Grid.js';

test('홀수 행은 반 칸 오른쪽으로 오프셋된다', () => {
  const grid = new Grid({ rows: 4, cols: 5, radius: 20, originX: 10, originY: 20 });
  assert.equal(grid.cellCenter(1, 0).x - grid.cellCenter(0, 0).x, 20);
  assert.equal(grid.cellCenter(0, 0).y, 40);
});

test('육각형 중앙 셀은 6개 이웃, 모서리는 경계 밖을 제외한다', () => {
  const grid = new Grid({ rows: 4, cols: 5 });
  assert.equal(grid.neighbors(1, 2).length, 6);
  assert.equal(grid.neighbors(0, 0).length, 2);
});

test('가장 가까운 빈 셀을 거리순으로 찾는다', () => {
  const grid = new Grid({ rows: 3, cols: 3, radius: 20 });
  grid.set(0, 0, 'apple');
  const target = grid.cellCenter(0, 0);
  const empty = grid.findNearestEmpty(target.x, target.y, [{ row: 0, col: 0 }, ...grid.neighbors(0, 0)]);
  assert.deepEqual(empty, { row: 1, col: 0 });
});
