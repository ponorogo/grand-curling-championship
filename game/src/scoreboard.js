import { CONFIG } from './config.js';

/**
 * Draws the single clean top sports-style scoreboard bar:
 * FROSTHAVEN vs RIVALS, End X/6, stone-left icons, hammer indicator, scores.
 */
export function drawScoreboard(ctx, state) {
  ctx.save();
  
  const width = CONFIG.width;
  const barHeight = 65;

  // Background banner
  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.fillRect(0, 0, width, barHeight);
  
  // Bottom accent line
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, barHeight);
  ctx.lineTo(width, barHeight);
  ctx.stroke();

  // Team 1: Frosthaven (Red)
  const redScore = state.scores ? state.scores.red : 0;
  const redStonesLeft = CONFIG.stonesPerTeam - (state.stonesThrown ? state.stonesThrown.red : 0);
  const redHasHammer = state.hammer === 'red' || (!state.hammer && (state.currentEnd || 1) % 2 === 1);

  ctx.fillStyle = CONFIG.teams.red.stoneColor;
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('FROSTHAVEN', 30, 38);

  // Red Hammer
  if (redHasHammer) {
    ctx.fillStyle = '#facc15';
    ctx.font = '15px sans-serif';
    ctx.fillText('🔨', 150, 38);
  }

  // Red stones left icons
  for (let i = 0; i < CONFIG.stonesPerTeam; i++) {
    ctx.beginPath();
    ctx.arc(182 + i * 14, 35, 5, 0, Math.PI * 2);
    ctx.fillStyle = i < redStonesLeft ? CONFIG.teams.red.stoneColor : 'rgba(255,255,255,0.2)';
    ctx.fill();
  }

  // Red Score Big Box
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(315, 12, 48, 42);
  ctx.strokeStyle = CONFIG.teams.red.stoneColor;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(315, 12, 48, 42);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(redScore, 339, 41);

  // Center: End & Match Status
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('END / TOTAL', CONFIG.width / 2, 22);
  
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(`${state.currentEnd || 1} / ${CONFIG.totalEnds}`, CONFIG.width / 2, 48);

  // Gold Score Big Box
  const goldScore = state.scores ? state.scores.gold : 0;
  const goldStonesLeft = CONFIG.stonesPerTeam - (state.stonesThrown ? state.stonesThrown.gold : 0);
  const goldHasHammer = state.hammer === 'gold' || (!state.hammer && (state.currentEnd || 1) % 2 === 0);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(CONFIG.width - 363, 12, 48, 42);
  ctx.strokeStyle = CONFIG.teams.gold.stoneColor;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(CONFIG.width - 363, 12, 48, 42);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(goldScore, CONFIG.width - 339, 41);

  // Team 2: Rivals (Gold)
  ctx.textAlign = 'right';
  ctx.fillStyle = CONFIG.teams.gold.stoneColor;
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('RIVALS', CONFIG.width - 30, 38);

  // Gold Hammer
  if (goldHasHammer) {
    ctx.fillStyle = '#facc15';
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('🔨', CONFIG.width - 150, 38);
  }

  // Gold stones left icons
  for (let i = 0; i < CONFIG.stonesPerTeam; i++) {
    ctx.beginPath();
    ctx.arc(CONFIG.width - 175 - i * 14, 35, 5, 0, Math.PI * 2);
    ctx.fillStyle = i < goldStonesLeft ? CONFIG.teams.gold.stoneColor : 'rgba(255,255,255,0.2)';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draws the bottom weight meter with shot banner (e.g. DRAW TO THE BUTTON).
 */
export function drawWeightMeter(ctx, state) {
  ctx.save();

  const width = CONFIG.width;
  const height = CONFIG.height;
  const meterWidth = 420;
  const meterHeight = 36;
  const mx = (width - meterWidth) / 2;
  const my = height - 55;

  // Background container
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(mx - 12, my - 28, meterWidth + 24, meterHeight + 38);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(mx - 12, my - 28, meterWidth + 24, meterHeight + 38);

  // Shot banner text / message above meter
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  const power = state.aimPower || 50;
  let bannerText = state.shotBanner || (power > 70 ? 'TAKE-OUT SHOT' : (power < 35 ? 'DRAW TO THE BUTTON' : 'GUARD SHOT'));

  ctx.fillText(`SHOT: ${bannerText}  |  POWER: ${Math.round(power)}%  |  CURL: ${Math.round((state.currentCurl || 0) * 100)}%`, width / 2, my - 11);

  // Meter zones
  const zoneWidth = meterWidth / 3;

  ctx.fillStyle = 'rgba(234, 179, 8, 0.4)';
  ctx.fillRect(mx, my, zoneWidth, meterHeight);
  ctx.strokeStyle = '#eab308';
  ctx.strokeRect(mx, my, zoneWidth, meterHeight);

  ctx.fillStyle = 'rgba(56, 189, 248, 0.4)';
  ctx.fillRect(mx + zoneWidth, my, zoneWidth, meterHeight);
  ctx.strokeStyle = '#38bdf8';
  ctx.strokeRect(mx + zoneWidth, my, zoneWidth, meterHeight);

  ctx.fillStyle = 'rgba(239, 68, 68, 0.4)';
  ctx.fillRect(mx + zoneWidth * 2, my, zoneWidth, meterHeight);
  ctx.strokeStyle = '#ef4444';
  ctx.strokeRect(mx + zoneWidth * 2, my, zoneWidth, meterHeight);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('GUARD', mx + zoneWidth * 0.5, my + 22);
  ctx.fillText('DRAW', mx + zoneWidth * 1.5, my + 22);
  ctx.fillText('TAKE-OUT', mx + zoneWidth * 2.5, my + 22);

  // Power Marker Needle
  const markerX = mx + (power / 100) * meterWidth;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(markerX, my - 4);
  ctx.lineTo(markerX - 7, my - 13);
  ctx.lineTo(markerX + 7, my - 13);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws the per-end scoreboard table modal when end/game complete (keeping sheet/stones visible behind it).
 */
export function drawEndTable(ctx, state) {
  if (state.gameState !== 'END_COMPLETE' && state.gameState !== 'GAME_OVER') return;

  ctx.save();
  const width = CONFIG.width;
  const height = CONFIG.height;

  // Semi-transparent backdrop overlay (sheet/stones visible behind)
  ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
  ctx.fillRect(0, 0, width, height);

  // Table container box
  const boxWidth = 720;
  const boxHeight = 340;
  const bx = (width - boxWidth) / 2;
  const by = (height - boxHeight) / 2;

  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.fillRect(bx, by, boxWidth, boxHeight);
  ctx.strokeRect(bx, by, boxWidth, boxHeight);

  // Header Banner
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(bx, by, boxWidth, 60);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bx, by + 60);
  ctx.lineTo(bx + boxWidth, by + 60);
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  const titleText = state.gameState === 'GAME_OVER' ? 'GAME OVER — FINAL RESULTS' : `END ${state.currentEnd} COMPLETED`;
  ctx.fillText(titleText, bx + boxWidth / 2, by + 36);

  // Message banner
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText(state.message || '', bx + boxWidth / 2, by + 92);

  // Score Table grid
  const tableX = bx + 35;
  const tableY = by + 120;
  const colWidth = 72;
  const rowHeight = 38;

  // Headers
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(tableX, tableY, boxWidth - 70, rowHeight);
  ctx.strokeStyle = '#475569';
  ctx.strokeRect(tableX, tableY, boxWidth - 70, rowHeight);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TEAM', tableX + 15, tableY + 24);

  for (let i = 1; i <= CONFIG.totalEnds; i++) {
    ctx.textAlign = 'center';
    ctx.fillText(`${i}`, tableX + 145 + (i - 1) * colWidth, tableY + 24);
  }
  ctx.textAlign = 'center';
  ctx.fillText('TOT', tableX + 145 + CONFIG.totalEnds * colWidth + 25, tableY + 24);

  // Red Row
  const redY = tableY + rowHeight;
  ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
  ctx.fillRect(tableX, redY, boxWidth - 70, rowHeight);
  ctx.strokeRect(tableX, redY, boxWidth - 70, rowHeight);

  ctx.fillStyle = CONFIG.teams.red.stoneColor;
  ctx.textAlign = 'left';
  ctx.fillText('FROSTHAVEN', tableX + 15, redY + 24);

  const endScoresRed = state.endScoresRed || [2, 1, 0, 2, 0, 2];
  for (let i = 1; i <= CONFIG.totalEnds; i++) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    const val = i <= (state.currentEnd || 1) ? (endScoresRed[i - 1] || 0) : '-';
    ctx.fillText(val, tableX + 145 + (i - 1) * colWidth, redY + 24);
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = CONFIG.teams.red.stoneColor;
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText(state.scores ? state.scores.red : 0, tableX + 145 + CONFIG.totalEnds * colWidth + 25, redY + 24);

  // Gold Row
  const goldY = tableY + rowHeight * 2;
  ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
  ctx.fillRect(tableX, goldY, boxWidth - 70, rowHeight);
  ctx.strokeRect(tableX, goldY, boxWidth - 70, rowHeight);

  ctx.fillStyle = CONFIG.teams.gold.stoneColor;
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('RIVALS', tableX + 15, goldY + 24);

  const endScoresGold = state.endScoresGold || [0, 0, 2, 0, 4, 0];
  for (let i = 1; i <= CONFIG.totalEnds; i++) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    const val = i <= (state.currentEnd || 1) ? (endScoresGold[i - 1] || 0) : '-';
    ctx.fillText(val, tableX + 145 + (i - 1) * colWidth, goldY + 24);
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = CONFIG.teams.gold.stoneColor;
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText(state.scores ? state.scores.gold : 0, tableX + 145 + CONFIG.totalEnds * colWidth + 25, goldY + 24);

  ctx.restore();
}
