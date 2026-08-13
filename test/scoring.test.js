import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreShot, shouldAddRow, isDangerous } from '../src/game/scoring.js';

test('3개 폭발은 개당 100점이다', () => assert.equal(scoreShot({matched:3,dropped:0,combo:0}).points,300));
test('낙하는 개당 200점이고 4개 이상 폭발 보너스가 붙는다', () => assert.equal(scoreShot({matched:4,dropped:2,combo:0}).points,900));
test('연속 성공은 콤보와 배율을 올린다', () => { const r=scoreShot({matched:3,dropped:0,combo:2}); assert.equal(r.combo,3); assert.equal(r.points,450); });
test('실패는 콤보를 초기화한다', () => assert.equal(scoreShot({matched:0,dropped:0,combo:4}).combo,0));
test('실패 6회마다 새 줄을 추가한다', () => { assert.equal(shouldAddRow(5),false); assert.equal(shouldAddRow(6),true); });
test('과일 중심이 위험선에 닿으면 게임 오버다', () => assert.equal(isDangerous([{y:500,radius:20}],480),true));
