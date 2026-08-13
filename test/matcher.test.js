import test from 'node:test';
import assert from 'node:assert/strict';
import { Grid } from '../src/game/Grid.js';
import { findMatch } from '../src/game/Matcher.js';

const build = (cells) => { const g = new Grid({ rows: 5, cols: 5 }); cells.forEach(([r,c,t]) => g.set(r,c,t)); return g; };

test('2개 연결은 매치가 아니다', () => assert.deepEqual(findMatch(build([[0,0,'a'],[0,1,'a']]),0,0), []));
test('3개 육각 연결은 모두 반환한다', () => assert.equal(findMatch(build([[0,0,'a'],[0,1,'a'],[1,0,'a']]),0,0).length, 3));
test('굽은 4개 연결을 찾고 다른 종류는 넘지 않는다', () => {
  const g=build([[0,0,'a'],[0,1,'a'],[1,0,'a'],[2,1,'a'],[1,1,'b'],[4,4,'a']]);
  assert.equal(findMatch(g,0,0).length,4);
});
test('빈 셀은 안전하게 빈 결과를 반환한다', () => assert.deepEqual(findMatch(build([]),2,2), []));
