import { CONFIG } from './config.js';

export function makeAIMove(state, stones, callback) {
  setTimeout(() => {
    if (state.gameState !== 'AIMING' || state.currentTeam !== 'gold') return;

    let activeStone = state.activeStone;
    if (!activeStone) return;

    let houseStones = stones.filter(s => s !== activeStone && Math.hypot(s.x - CONFIG.sheet.houseX, s.y - CONFIG.sheet.houseY) < 150);
    
    let targetX, targetY, power, spin;

    if (houseStones.length > 0 && Math.random() > 0.35) {
      let target = houseStones[Math.floor(Math.random() * houseStones.length)];
      targetX = target.x;
      targetY = target.y;
      power = 85 + Math.random() * 15;
      spin = (Math.random() > 0.5 ? 1 : -1) * 0.45;
    } else {
      targetX = CONFIG.sheet.houseX + (Math.random() - 0.5) * 50;
      targetY = CONFIG.sheet.houseY + (Math.random() - 0.5) * 50;
      let dist = Math.hypot(targetX - activeStone.x, targetY - activeStone.y);
      power = Math.min(85, Math.max(35, (dist / CONFIG.sheet.xEnd) * 105));
      spin = (Math.random() > 0.5 ? 1 : -1) * 0.6;
    }

    let angle = Math.atan2(targetY - activeStone.y, targetX - activeStone.x);
    activeStone.vx = Math.cos(angle) * (power / 5.2);
    activeStone.vy = Math.sin(angle) * (power / 5.2);
    activeStone.spin = spin;
    activeStone.moving = true;
    state.gameState = 'SLIDING';

    if (callback) callback();
  }, 1000);
}