import './style.css';
import { Game } from './game/Game.js';
import { screenMarkup,pauseMarkup,resultMarkup } from './ui/screens.js';
import { getBest,saveBest } from './ui/storage.js';

const app=document.querySelector('#app');let game=null;
function home(){game?.destroy();app.innerHTML=screenMarkup(getBest());document.querySelector('#start').onclick=play;document.querySelector('#how').onclick=()=>{const g=document.querySelector('#guide');g.hidden=!g.hidden;};}
function play(){app.innerHTML=`<section class="game-shell"><header class="hud"><div class="brand">과일 <b>팡!</b></div><div class="hud-chip"><small>점수</small><strong id="score">0</strong></div><div class="hud-chip"><small>콤보</small><strong id="combo">—</strong></div><div class="hud-chip misses"><small>새 줄</small><strong id="misses">0/6</strong></div><button id="mute" class="icon-btn" aria-label="음소거">🔊</button><button id="pause" class="icon-btn" aria-label="일시정지">Ⅱ</button></header><div class="canvas-wrap"><canvas id="game" aria-label="과일 팡 게임 화면"></canvas></div><div id="overlay"></div></section>`;
 const canvas=document.querySelector('#game'),overlay=document.querySelector('#overlay'),hud={score:document.querySelector('#score'),combo:document.querySelector('#combo'),misses:document.querySelector('#misses')};
 game=new Game(canvas,hud,{pause:showPause,resume:()=>overlay.innerHTML='',end:showResult});game.start();document.querySelector('#pause').onclick=()=>game.pause();document.querySelector('#mute').onclick=e=>{e.currentTarget.textContent=game.audio.toggle()?'🔇':'🔊';};
}
function showPause(){const overlay=document.querySelector('#overlay');overlay.innerHTML=pauseMarkup();document.querySelector('#resume').onclick=()=>game.resume();document.querySelector('#restart').onclick=play;document.querySelector('#home').onclick=home;}
function showResult(stats){const old=getBest(),best=saveBest(stats.score),overlay=document.querySelector('#overlay');overlay.innerHTML=resultMarkup({...stats,isBest:stats.score>old&&best===stats.score});document.querySelector('#again').onclick=play;document.querySelector('#home').onclick=home;}
window.addEventListener('resize',()=>game?.resize());window.addEventListener('keydown',e=>{if(!game)return;if(e.key.toLowerCase()==='r')play();if(e.key.toLowerCase()==='p'||e.key==='Escape')game.pause();});home();
