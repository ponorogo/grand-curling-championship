import { CONFIG } from './config.js';

export function drawPlayers(ctx, state, activeStone) {
  ctx.save();

  // 1. Skip beside house (right side near house)
  const houseX = CONFIG.sheet.houseX;
  const houseY = CONFIG.sheet.houseY;
  drawCurler(ctx, houseX - 50, houseY - 100, CONFIG.teams.red.color, 'Skip (Red)', false, true);

  // 2. Thrower at hack (left side at start)
  const hackX = CONFIG.sheet.hackX;
  const hackY = CONFIG.sheet.hackY;
  if (state.gameState === 'AIMING' || state.gameState === 'START') {
    drawCurler(ctx, hackX - 45, hackY, CONFIG.teams.red.color, 'Thrower', false, false);
  }

  // 3. Two sweepers with brooms flanking sliding stone / active stone
  if (activeStone) {
    const sx = activeStone.x;
    const sy = activeStone.y;
    const teamColor = CONFIG.teams[activeStone.team].color;
    const isSweeping = activeStone.moving && state.isSweeping;

    drawSweeper(ctx, sx - 35, sy - 45, teamColor, 'Sweeper 1', isSweeping);
    drawSweeper(ctx, sx - 35, sy + 45, teamColor, 'Sweeper 2', isSweeping);
  }

  ctx.restore();
}

function drawCurler(ctx, x, y, jacketColor, role, isSweeping, isSkip) {
  ctx.save();

  // Drop shadow
  ctx.beginPath();
  ctx.ellipse(x, y + 25, 12, 6, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.fill();

  // Legs / pants
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 5, y + 8);
  ctx.lineTo(x - 8, y + 24);
  ctx.moveTo(x + 5, y + 8);
  ctx.lineTo(x + 8, y + 24);
  ctx.stroke();

  // Jacket / Torso
  ctx.beginPath();
  ctx.arc(x, y, 14, 0, Math.PI * 2);
  ctx.fillStyle = jacketColor;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  // Head & Helmet / Cap
  ctx.beginPath();
  ctx.arc(x, y - 16, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#fde68a'; // skin
  ctx.fill();
  ctx.stroke();

  // Cap
  ctx.beginPath();
  ctx.arc(x - 2, y - 20, 7, Math.PI, Math.PI * 2);
  ctx.fillStyle = jacketColor;
  ctx.fill();

  // Broom / Arm
  ctx.beginPath();
  let broomAngle = isSweeping ? (Date.now() * 0.02 % (Math.PI * 0.5)) - 0.25 : (isSkip ? -0.5 : 0.3);
  let bx = x + Math.cos(broomAngle) * 35;
  let by = y + Math.sin(broomAngle) * 35 + 10;
  ctx.moveTo(x, y);
  ctx.lineTo(bx, by);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Broom head touching ice
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(bx - 8, by - 4, 16, 8);

  // Role Label tag
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(x - 30, y - 38, 60, 16);
  ctx.strokeStyle = jacketColor;
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 30, y - 38, 60, 16);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(role, x, y - 26);

  ctx.restore();
}

function drawSweeper(ctx, x, y, jacketColor, role, isSweeping) {
  ctx.save();

  // Drop shadow
  ctx.beginPath();
  ctx.ellipse(x, y + 25, 12, 6, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.fill();

  // Sweeping posture (crouched legs)
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 6);
  ctx.lineTo(x - 14, y + 22);
  ctx.moveTo(x + 6, y + 6);
  ctx.lineTo(x + 2, y + 22);
  ctx.stroke();

  // Jacket
  ctx.beginPath();
  ctx.arc(x, y, 13, 0, Math.PI * 2);
  ctx.fillStyle = jacketColor;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.arc(x, y - 14, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#fde68a';
  ctx.fill();
  ctx.stroke();

  // Broom sweeping vigorously on ice
  const sweepMotion = isSweeping ? Math.sin(Date.now() * 0.04) * 18 : 0;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 28 + sweepMotion, y + 24);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Broom head touching ice
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x - 38 + sweepMotion, y + 20, 22, 9);

  // Role tag
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(x - 30, y - 32, 60, 16);
  ctx.strokeStyle = jacketColor;
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 30, y - 32, 60, 16);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(role, x, y - 20);

  ctx.restore();
}
