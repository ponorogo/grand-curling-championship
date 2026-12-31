import { CONFIG } from './config.js';
import { updatePhysics } from './physics.js';
import { initInput } from './input.js';
import { drawPlayers } from './players.js';
import { makeAIMove } from './ai.js';
import { drawSheet, drawHouse, drawStone, drawAim, drawBrushTrail, drawStartScreen } from './render.js';
import { drawScoreboard, drawWeightMeter, drawEndTable } from './scoreboard.js';
import { shotScene } from './shots.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const urlParams = new URLSearchParams(window.location.search);
const shotParam = urlParams.get('shot');

let state = shotParam ? shotScene(shotParam) : {
  currentEnd: 1,
  scores: { red: 0, gold: 0 },
  currentTeam: 'red',
  stonesThrown: { red: 0, gold: 0 },
  gameState: 'AIMING',
  isDragging: false,
  dragStart: { x: 0, y: 0 },
  mouseX: 0,
  mouseY: 0,
  aimAngle: 0,
  aimPower: 50,
  currentCurl: 0,
  isSweeping: false,
  activeStone: null,
  message: '',
  stones: []
};

let stones = state.stones || [];
state.stones = stones;

// If state has an activeStone or we need one in aiming mode
if (!state.activeStone && stones.length > 0) {
  state.activeStone = stones[stones.length - 1];
}

function initEnd() {
  if (!shotParam) {
    stones = [];
    state.stones = stones;
    state.stonesThrown = { red: 0, gold: 0 };
    state.currentTeam = 'red';
    spawnNewStone();
    state.gameState = 'AIMING';
  }
}

function spawnNewStone() {
  const startX = CONFIG.sheet.hackX;
  const startY = CONFIG.sheet.hackY;
  const stone = {
    x: startX,
    y: startY,
    vx: 0,
    vy: 0,
    spin: state.currentCurl,
    team: state.currentTeam,
    moving: false,
    stopped: true
  };
  stones.push(stone);
  state.activeStone = stone;
}

initInput(state, canvas, {
  onRelease: () => {
    if (state.gameState !== 'AIMING' || state.currentTeam !== 'red') return;
    const stone = state.activeStone;
    if (!stone) return;

    let power = state.aimPower / 5.2;
    stone.vx = Math.cos(state.aimAngle) * power;
    stone.vy = Math.sin(state.aimAngle) * power;
    stone.spin = state.currentCurl;
    stone.moving = true;
    stone.stopped = false;
    state.gameState = 'SLIDING';
    state.aimPower = 0;
  }
});

function updateHUD() {
  const scoreBadge = document.getElementById('scoreBadge');
  const turnBadge = document.getElementById('turnBadge');
  const sweepBadge = document.getElementById('sweepBadge');

  if (scoreBadge) {
    scoreBadge.innerText = `End ${state.currentEnd} / ${CONFIG.totalEnds} | Red: ${state.scores.red} - Gold: ${state.scores.gold}`;
  }
  
  if (turnBadge) {
    if (state.gameState === 'AIMING') {
      turnBadge.innerText = `Turn: ${CONFIG.teams[state.currentTeam].name} (${state.currentTeam === 'red' ? 'Aiming' : 'AI Thinking'})`;
    } else if (state.gameState === 'SLIDING') {
      turnBadge.innerText = state.isSweeping ? 'SWEEPING! (Friction reduced)' : 'Stones in motion...';
    } else if (state.gameState === 'START') {
      turnBadge.innerText = 'Frosthaven Curling Club - Championship Bonspiel';
    } else if (state.gameState === 'END_COMPLETE' || state.gameState === 'GAME_OVER') {
      turnBadge.innerText = state.message;
    }
  }

  if (sweepBadge) {
    sweepBadge.style.borderColor = state.isSweeping ? '#ef4444' : 'rgba(255,255,255,0.2)';
    sweepBadge.style.color = state.isSweeping ? '#ef4444' : '#ffffff';
  }
}

function checkTurnEnd() {
  if (state.gameState === 'SLIDING') {
    let allStopped = stones.every(s => !s.moving);
    if (allStopped) {
      state.stonesThrown[state.currentTeam]++;

      // Check if end is complete
      if (state.stonesThrown.red >= CONFIG.stonesPerTeam && state.stonesThrown.gold >= CONFIG.stonesPerTeam) {
        calculateEndScore();
      } else {
        // Switch team
        state.currentTeam = state.currentTeam === 'red' ? 'gold' : 'red';
        spawnNewStone();
        state.gameState = 'AIMING';

        if (state.currentTeam === 'gold') {
          makeAIMove(state, stones, () => {
            // AI shot released
          });
        }
      }
    }
  }
}

function calculateEndScore() {
  state.gameState = 'END_COMPLETE';
  const hx = CONFIG.sheet.houseX;
  const hy = CONFIG.sheet.houseY;

  let closestRed = Infinity;
  let closestGold = Infinity;

  for (let s of stones) {
    let dist = Math.hypot(s.x - hx, s.y - hy);
    if (dist <= CONFIG.sheet.houseRadii.outer) {
      if (s.team === 'red' && dist < closestRed) closestRed = dist;
      if (s.team === 'gold' && dist < closestGold) closestGold = dist;
    }
  }

  let scoringTeam = null;
  let points = 0;

  if (closestRed < closestGold) {
    scoringTeam = 'red';
    points = stones.filter(s => s.team === 'red' && Math.hypot(s.x - hx, s.y - hy) < closestGold && Math.hypot(s.x - hx, s.y - hy) <= CONFIG.sheet.houseRadii.outer).length;
    if (points === 0) points = 1;
  } else if (closestGold < closestRed) {
    scoringTeam = 'gold';
    points = stones.filter(s => s.team === 'gold' && Math.hypot(s.x - hx, s.y - hy) < closestRed && Math.hypot(s.x - hx, s.y - hy) <= CONFIG.sheet.houseRadii.outer).length;
    if (points === 0) points = 1;
  }

  if (scoringTeam) {
    state.scores[scoringTeam] += points;
    state.message = `${CONFIG.teams[scoringTeam].name} scores ${points} point(s)!`;
  } else {
    state.message = `End blanked (0 points).`;
  }

  setTimeout(() => {
    state.currentEnd++;
    if (state.currentEnd > CONFIG.totalEnds) {
      state.gameState = 'GAME_OVER';
      let winner = state.scores.red > state.scores.gold ? 'Red Team' : (state.scores.gold > state.scores.red ? 'Gold Team' : 'Tie Game');
      state.message = `GAME OVER! Winner: ${winner}`;
    } else {
      stones = [];
      state.stones = stones;
      state.stonesThrown = { red: 0, gold: 0 };
      state.currentTeam = 'red';
      spawnNewStone();
      state.gameState = 'AIMING';
    }
  }, 3500);
}

function gameLoop() {
  updatePhysics(stones, state);
  checkTurnEnd();

  ctx.clearRect(0, 0, CONFIG.width, CONFIG.height);
  drawSheet(ctx, state);
  drawHouse(ctx, state);
  for (let s of stones) {
    drawStone(ctx, state, s);
  }
  drawBrushTrail(ctx, state);
  drawPlayers(ctx, state, state.activeStone);
  drawAim(ctx, state);

  // Render scoreboard, weight meter, end table, and start screen overlay
  drawScoreboard(ctx, state);
  drawWeightMeter(ctx, state);
  drawEndTable(ctx, state);
  drawStartScreen(ctx, state);

  updateHUD();

  requestAnimationFrame(gameLoop);
}

if (!shotParam && stones.length === 0) {
  initEnd();
}
requestAnimationFrame(gameLoop);
