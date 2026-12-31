import { CONFIG } from './config.js';

const cfg = CONFIG;

/**
 * Draws the pebbled ice sheet, wooden boards, ad boards, string lights, crowd silhouettes, rink lines,
 * faint left delivery house, stone rack, team benches, flags/banners, and scoreboard clock.
 */
export function drawSheet(ctx, state) {
  const width = cfg.width;
  const height = cfg.height;
  const sheet = cfg.sheet;

  // 1. Ice background & pebbled texture / scratches
  ctx.save();
  const iceGrad = ctx.createLinearGradient(0, 0, 0, height);
  iceGrad.addColorStop(0, '#e2e8f0');
  iceGrad.addColorStop(0.5, '#f1f5f9');
  iceGrad.addColorStop(1, '#cbd5e1');
  ctx.fillStyle = iceGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle pebbled texture / grain dots
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  for (let i = 0; i < 500; i++) {
    const rx = (i * 137.5) % width;
    const ry = 85 + ((i * 93.1) % (635 - 85));
    ctx.fillRect(rx, ry, 1.8, 1.8);
  }

  // Ice scratches
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 30; i++) {
    const sx = (i * 311) % width;
    const sy = 90 + ((i * 173) % 520);
    const length = 50 + (i * 23) % 140;
    const angle = ((i * 45) % 360) * (Math.PI / 180);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(angle) * length, sy + Math.sin(angle) * length);
    ctx.stroke();
  }

  // 1.5. FILL EMPTY LEFT ICE (Faint delivery house rings, stone rack, team benches)
  ctx.save();
  ctx.globalAlpha = 0.18;
  // Faint left house rings (delivery end house)
  const leftHx = 280;
  const leftHy = sheet.houseY;
  const radii = sheet.houseRadii;
  
  ctx.beginPath();
  ctx.arc(leftHx, leftHy, radii.outer, 0, Math.PI * 2);
  ctx.fillStyle = '#2563eb';
  ctx.fill();
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(leftHx, leftHy, radii.middle, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(leftHx, leftHy, radii.inner, 0, Math.PI * 2);
  ctx.fillStyle = '#dc2626';
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(leftHx, leftHy, radii.button, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Stone Rack bottom-left holding red & gold stones
  ctx.save();
  ctx.fillStyle = '#451a03'; // Wooden rack frame
  ctx.fillRect(70, height - 130, 150, 36);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2;
  ctx.strokeRect(70, height - 130, 150, 36);

  // Stones resting on rack
  for (let ri = 0; ri < 5; ri++) {
    const rx = 90 + ri * 26;
    const ry = height - 112;
    ctx.beginPath();
    ctx.arc(rx, ry, 10, 0, Math.PI * 2);
    ctx.fillStyle = ri % 2 === 0 ? '#ef4444' : '#facc15';
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.restore();

  // Team Benches bottom-left
  ctx.save();
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(240, height - 125, 180, 28);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(240, height - 125, 180, 28);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TEAM BENCH — FROSTHAVEN & RIVALS', 330, height - 107);
  ctx.restore();

  // 2. Rink lines (Centre line, Hog line, Back line, Tee line)
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sheet.xStart, sheet.centreLineY);
  ctx.lineTo(sheet.xEnd, sheet.centreLineY);
  ctx.stroke();

  // Hog Line (red vertical line)
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(sheet.hogX, 85);
  ctx.lineTo(sheet.hogX, 635);
  ctx.stroke();
  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('HOG LINE', sheet.hogX - 32, 102);

  // Back Line (blue vertical line)
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sheet.backLineX, 85);
  ctx.lineTo(sheet.backLineX, 635);
  ctx.stroke();

  // Hack area (left side start)
  ctx.fillStyle = '#64748b';
  ctx.fillRect(sheet.hackX - 12, sheet.hackY - 35, 24, 70);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(sheet.hackX - 12, sheet.hackY - 35, 24, 70);

  // 3. Wooden boards (Top & bottom perimeter)
  const boardHeight = 85;
  ctx.fillStyle = '#3a1700'; // Deep wood brown
  ctx.fillRect(0, 0, width, boardHeight);
  ctx.fillRect(0, height - boardHeight, width, boardHeight);

  // Wood grain lines
  ctx.strokeStyle = '#5c2602';
  ctx.lineWidth = 2;
  for (let x = 0; x < width; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, boardHeight);
    ctx.moveTo(x, height - boardHeight);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Glass partition line
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.7)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, boardHeight);
  ctx.lineTo(width, boardHeight);
  ctx.moveTo(0, height - boardHeight);
  ctx.lineTo(width, height - boardHeight);
  ctx.stroke();

  // 4. Lantern string lights hanging across top
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, boardHeight);
  for (let lx = 0; lx <= width; lx += 80) {
    const ly = boardHeight + Math.sin(lx * 0.05) * 12 + 10;
    ctx.lineTo(lx, ly);
  }
  ctx.stroke();

  // Lantern bulbs
  for (let lx = 40; lx < width; lx += 80) {
    const ly = boardHeight + Math.sin(lx * 0.05) * 12 + 10;
    ctx.beginPath();
    ctx.arc(lx, ly, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // 5. Crowd silhouettes behind glass at top
  ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
  for (let cx = 30; cx < width - 30; cx += 32) {
    const headRadius = 8 + (cx % 3);
    const headY = 32 + ((cx * 7) % 10);
    ctx.beginPath();
    ctx.arc(cx, headY, headRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, headY + 18, headRadius * 1.9, 13, 0, Math.PI, 0, true);
    ctx.fill();
  }

  // 6. Ad Boards along top board & Flags/Banners
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(140, 12, 230, 48);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(140, 12, 230, 48);
  ctx.fillStyle = '#facc15';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NORTHERN FROST BREWERY', 255, 42);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(490, 12, 210, 48);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(490, 12, 210, 48);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('APEX GRANITE CO.', 595, 42);

  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(830, 12, 250, 48);
  ctx.strokeStyle = '#f87171';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(830, 12, 250, 48);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('CURLING PRO SHOP', 955, 42);

  // Hanging Flags / Banners on top board (left & right ends)
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.moveTo(50, 0); ctx.lineTo(80, 0); ctx.lineTo(65, 35); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.moveTo(90, 0); ctx.lineTo(120, 0); ctx.lineTo(105, 35); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.moveTo(1120, 0); ctx.lineTo(1150, 0); ctx.lineTo(1135, 35); ctx.closePath();
  ctx.fill();

  // Scoreboard Clock / Arena Time on top board right
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(width - 150, 14, 130, 44);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(width - 150, 14, 130, 44);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('⏱ 12:45', width - 85, 42);

  // Club Name badge on bottom left
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(20, height - 42, 340, 32);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, height - 42, 340, 32);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('FROSTHAVEN CURLING CLUB — SHEET 1', 32, height - 21);

  ctx.restore();
}

/**
 * Draws the curling house (target rings: blue, white, red, button) on the right side.
 */
export function drawHouse(ctx, state) {
  const sheet = cfg.sheet;
  const hx = sheet.houseX;
  const hy = sheet.houseY;
  const radii = sheet.houseRadii;

  ctx.save();

  // Tee line across house (vertical)
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(hx, 85);
  ctx.lineTo(hx, 635);
  ctx.stroke();

  // Outer Circle (Blue)
  ctx.beginPath();
  ctx.arc(hx, hy, radii.outer, 0, Math.PI * 2);
  const blueGrad = ctx.createRadialGradient(hx, hy, radii.button, hx, hy, radii.outer);
  blueGrad.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
  blueGrad.addColorStop(1, 'rgba(37, 99, 235, 0.4)');
  ctx.fillStyle = blueGrad;
  ctx.fill();
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Middle Circle (White)
  ctx.beginPath();
  ctx.arc(hx, hy, radii.middle, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Inner Circle (Red)
  ctx.beginPath();
  ctx.arc(hx, hy, radii.inner, 0, Math.PI * 2);
  const redGrad = ctx.createRadialGradient(hx, hy, radii.button, hx, hy, radii.inner);
  redGrad.addColorStop(0, 'rgba(239, 68, 68, 0.25)');
  redGrad.addColorStop(1, 'rgba(220, 38, 38, 0.45)');
  ctx.fillStyle = redGrad;
  ctx.fill();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Button (Center White / Tee)
  ctx.beginPath();
  ctx.arc(hx, hy, radii.button, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Center pin dot
  ctx.beginPath();
  ctx.arc(hx, hy, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#dc2626';
  ctx.fill();

  ctx.restore();
}

/**
 * Draws an individual curling stone with speckled granite texture, shadow, running ring,
 * and a thick coloured arc bar handle across top of granite (no concentric target circles).
 */
export function drawStone(ctx, state, stone) {
  if (!stone) return;
  const radius = cfg.stoneRadius;
  const teamCfg = cfg.teams[stone.team] || cfg.teams.red;

  ctx.save();

  // Drop shadow
  ctx.beginPath();
  ctx.arc(stone.x + 4, stone.y + 6, radius, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.fill();

  // Granite Stone Base (Speckled Granite)
  ctx.beginPath();
  ctx.arc(stone.x, stone.y, radius, 0, Math.PI * 2);
  const stoneGrad = ctx.createRadialGradient(stone.x - 6, stone.y - 6, 3, stone.x, stone.y, radius);
  stoneGrad.addColorStop(0, '#f8fafc');
  stoneGrad.addColorStop(0.5, '#cbd5e1');
  stoneGrad.addColorStop(1, '#475569');
  ctx.fillStyle = stoneGrad;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#1e293b';
  ctx.stroke();

  // Speckles for granite texture
  ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
  const seed = Math.floor(stone.x * 10 + stone.y * 7);
  for (let i = 0; i < 12; i++) {
    const angle = (seed + i * 30) * (Math.PI / 180);
    const dist = (i * 5) % (radius * 0.75);
    ctx.fillRect(stone.x + Math.cos(angle) * dist, stone.y + Math.sin(angle) * dist, 2, 2);
  }

  // Running ring
  ctx.beginPath();
  ctx.arc(stone.x, stone.y, radius * 0.62, 0, Math.PI * 2);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Highlight on top-left of granite
  ctx.beginPath();
  ctx.arc(stone.x - 5, stone.y - 5, radius * 0.35, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fill();

  // Handle (Thick colored arc bar handle across top of granite, NO concentric target circles)
  ctx.save();
  ctx.translate(stone.x, stone.y);
  const rot = stone.spin ? stone.spin * 0.5 : 0;
  ctx.rotate(rot);

  // Handle bolt / base center
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#94a3b8';
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Thick coloured arc bar handle
  ctx.beginPath();
  ctx.arc(0, -3, radius * 0.38, Math.PI * 0.15, Math.PI * 0.85, true);
  ctx.lineWidth = 7;
  ctx.strokeStyle = teamCfg.handleColor || '#7f1d1d';
  ctx.stroke();

  // Handle grip highlight
  ctx.beginPath();
  ctx.arc(0, -3, radius * 0.38, Math.PI * 0.3, Math.PI * 0.7, true);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#fca5a5';
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

/**
 * Draws the curved dashed aim trajectory and ghost stone preview.
 */
export function drawAim(ctx, state) {
  if (!state.activeStone || state.currentTeam !== 'red') return;
  const stone = state.activeStone;

  ctx.save();

  const angle = state.aimAngle || 0;
  const power = state.aimPower || 50;
  const length = Math.min(420, power * 4.2);

  const ghostX = stone.x + Math.cos(angle) * length;
  const ghostY = stone.y + Math.sin(angle) * length;

  ctx.save();
  ctx.globalAlpha = 0.4;
  drawStone(ctx, state, { x: ghostX, y: ghostY, team: state.currentTeam, spin: state.currentCurl });
  ctx.restore();

  // Curved dashed trajectory line to house
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.9)';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([10, 8]);

  ctx.beginPath();
  ctx.moveTo(stone.x, stone.y);

  const curlOffset = (state.currentCurl || 0) * 55;
  const midX = stone.x + Math.cos(angle) * (length * 0.5) - Math.sin(angle) * curlOffset;
  const midY = stone.y + Math.sin(angle) * (length * 0.5) + Math.cos(angle) * curlOffset;

  ctx.quadraticCurveTo(midX, midY, ghostX, ghostY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
}

/**
 * Draws glossy brush trail streaks on the ice when sweeping (long brush trail back to x ~ 240).
 */
export function drawBrushTrail(ctx, state) {
  if (!state.isSweeping) return;

  const activeStones = (state.stones || []).filter(s => s.moving);
  if (activeStones.length === 0 && state.activeStone && state.activeStone.moving) {
    activeStones.push(state.activeStone);
  }

  ctx.save();
  ctx.lineCap = 'round';

  for (let stone of activeStones) {
    // If stone is at x ~ 520, make long glossy brush trail extending back toward x ~ 240
    const trailLength = Math.max(280, Math.abs(stone.x - 240));
    
    const trailGrad = ctx.createLinearGradient(
      stone.x, stone.y,
      stone.x - trailLength, stone.y + (stone.vy || 0) * 40
    );
    trailGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    trailGrad.addColorStop(0.3, 'rgba(56, 189, 248, 0.7)');
    trailGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.strokeStyle = trailGrad;
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(stone.x, stone.y);
    ctx.lineTo(stone.x - trailLength, stone.y + (stone.vy || 0) * 40);
    ctx.stroke();

    // Glitter particles along trail
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 12; i++) {
      const px = stone.x - (i / 12) * trailLength;
      const py = stone.y + (Math.random() - 0.5) * 30;
      ctx.fillRect(px, py, 3, 3);
    }
  }

  ctx.restore();
}

/**
 * Draws Start Screen overlay (title, subtitle, buttons, rival ladder panel, stones in house) when gameState === 'START'.
 */
export function drawStartScreen(ctx, state) {
  if (state.gameState !== 'START') return;

  ctx.save();
  const width = CONFIG.width;
  const height = CONFIG.height;

  // Dark backdrop vignette
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(0, 0, width, height);

  // Title Banner
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(56, 189, 248, 0.8)';
  ctx.shadowBlur = 20;
  ctx.fillText('FROSTHAVEN CURLING CLUB', width / 2, 130);
  ctx.shadowBlur = 0;

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('Championship Bonspiel', width / 2, 175);

  // Menu Buttons Box
  const btnWidth = 320;
  const btnHeight = 55;
  const bx = width / 2 - btnWidth / 2;

  // PLAY MATCH Button
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(bx, 235, btnWidth, btnHeight);
  ctx.strokeStyle = '#60a5fa';
  ctx.lineWidth = 2;
  ctx.strokeRect(bx, 235, btnWidth, btnHeight);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('PLAY MATCH', width / 2, 270);

  // HOW TO PLAY Button
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(bx, 310, btnWidth, btnHeight);
  ctx.strokeStyle = '#facc15';
  ctx.strokeRect(bx, 310, btnWidth, btnHeight);
  ctx.fillStyle = '#facc15';
  ctx.fillText('HOW TO PLAY', width / 2, 345);

  // Rival Ladder Panel on right side
  const panelX = width - 380;
  const panelY = 210;
  const panelW = 340;
  const panelH = 360;

  ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.fillRect(panelX, panelY, panelW, panelH);
  ctx.strokeRect(panelX, panelY, panelW, panelH);

  ctx.fillStyle = '#facc15';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('🏆 RIVAL LADDER STANDINGS', panelX + 20, panelY + 35);

  const standings = [
    { rank: 1, team: 'Frosthaven CC', w: 12, l: 2, pts: 36 },
    { rank: 2, team: 'Apex Granite', w: 10, l: 4, pts: 30 },
    { rank: 3, team: 'Northern Brew', w: 9, l: 5, pts: 27 },
    { rank: 4, team: 'Rival Skips', w: 7, l: 7, pts: 21 }
  ];

  let sy = panelY + 75;
  for (let s of standings) {
    ctx.fillStyle = s.rank === 1 ? '#facc15' : '#cbd5e1';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`${s.rank}. ${s.team}`, panelX + 20, sy);
    ctx.textAlign = 'right';
    ctx.fillText(`${s.w}-${s.l} (${s.pts}p)`, panelX + panelW - 20, sy);
    ctx.textAlign = 'left';

    sy += 50;
  }

  ctx.restore();
}
