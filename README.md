# 과일 팡! — Fruit Pop Shooter

Canvas와 육각형 오프셋 격자로 만든 모바일 친화형 버블 슈터 MVP입니다. 외부 이미지·음원 없이 과일 캐릭터와 효과음을 직접 생성합니다.

## 실행

```bash
npm install
npm run dev
```

프로덕션 빌드 및 테스트:

```bash
npm test
npm run build
npm run preview
```

## 조작

- 데스크톱: 마우스로 조준, 클릭해 발사
- 모바일: 터치로 조준, 손을 떼어 발사
- `P` 또는 `Esc`: 일시정지/재개
- `R`: 재시작
- HUD의 스피커 버튼: 음소거

## 규칙

같은 과일을 육각 격자의 6방향으로 3개 이상 연결하면 제거됩니다. 천장과 연결이 끊긴 과일은 낙하하며 더 높은 점수를 줍니다. 매치 실패 6회마다 새 줄이 추가되고, 과일이 위험선에 닿으면 게임 오버입니다. 최고 점수는 브라우저 `localStorage`에 저장됩니다.

## 구조

- `src/game/Grid.js`: 좌표·이웃·빈 셀 탐색
- `Matcher.js` / `Cluster.js`: 매치 및 낙하 판정
- `Shooter.js`: 조준·벽 반사·원형 충돌·스냅
- `Game.js`: 상태, 점수, 콤보, 새 줄, 게임 오버
- `Renderer.js`, `Particles.js`, `Audio.js`: Canvas 그래픽과 합성 효과음
- `test/`: Node `node:test` 기반 핵심 엔진 테스트

## 기술

Vite · Vanilla JavaScript · Canvas 2D · Web Audio API · Node test runner
