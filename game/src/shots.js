import { CONFIG } from './config.js';

/**
 * Returns a deterministic state object for pre-configured scenes/shots:
 * 'start', 'play', 'end', 'championship', 'blank', etc.
 */
export function shotScene(name = 'play') {
  const hx = CONFIG.sheet.houseX;
  const hy = CONFIG.sheet.houseY;

  switch (name.toLowerCase()) {
    case 'start':
      return {
        currentEnd: 1,
        scores: { red: 0, gold: 0 },
        currentTeam: 'red',
        stonesThrown: { red: 0, gold: 0 },
        gameState: 'START',
        aimAngle: 0,
        aimPower: 50,
        currentCurl: 0,
        isSweeping: false,
        hammer: 'red',
        message: 'Welcome to Frosthaven Curling Club',
        stones: [
          { x: CONFIG.sheet.hackX, y: CONFIG.sheet.hackY, vx: 0, vy: 0, spin: 0, team: 'red', moving: false, stopped: true },
          { x: hx, y: hy, vx: 0, vy: 0, spin: 0, team: 'red', moving: false, stopped: true },
          { x: hx + 25, y: hy - 25, vx: 0, vy: 0, spin: 0, team: 'gold', moving: false, stopped: true },
          { x: hx - 30, y: hy + 30, vx: 0, vy: 0, spin: 0, team: 'red', moving: false, stopped: true }
        ]
      };

    case 'play':
    case 'midgame':
      return {
        currentEnd: 4,
        scores: { red: 4, gold: 3 },
        currentTeam: 'red',
        stonesThrown: { red: 5, gold: 4 },
        gameState: 'SLIDING',
        aimAngle: -0.15,
        aimPower: 75,
        currentCurl: 0.4,
        isSweeping: true,
        hammer: 'red',
        message: 'End 4 - Red Stone Slide in Progress',
        stones: [
          // Red guards at x ~ 700
          { x: 700, y: 300, vx: 0, vy: 0, spin: 0.5, team: 'red', moving: false, stopped: true },
          { x: 700, y: 430, vx: 0, vy: 0, spin: -0.5, team: 'red', moving: false, stopped: true },
          
          // Stones in house
          { x: hx - 20, y: hy - 15, vx: 0, vy: 0, spin: 0.5, team: 'red', moving: false, stopped: true },
          { x: hx + 15, y: hy + 20, vx: 0, vy: 0, spin: -0.5, team: 'gold', moving: false, stopped: true },

          // Active sliding red stone at x ~ 520, y ~ 400 with velocity pointing back toward x ~ 240
          { x: 520, y: 400, vx: 6.5, vy: -0.3, spin: 0.4, team: 'red', moving: true, stopped: false }
        ]
      };

    case 'end':
    case 'end_complete':
      return {
        currentEnd: 6,
        scores: { red: 7, gold: 6 },
        currentTeam: 'red',
        stonesThrown: { red: 8, gold: 8 },
        gameState: 'END_COMPLETE',
        aimAngle: 0,
        aimPower: 0,
        currentCurl: 0,
        isSweeping: false,
        hammer: 'red',
        message: 'FROSTHAVEN wins 7 - 6 in Extra End Drama!',
        endScoresRed: [2, 1, 0, 2, 0, 2],
        endScoresGold: [0, 0, 2, 0, 4, 0],
        stones: [
          { x: hx, y: hy, vx: 0, vy: 0, spin: 0, team: 'red', moving: false, stopped: true },
          { x: hx + 18, y: hy + 18, vx: 0, vy: 0, spin: 0, team: 'gold', moving: false, stopped: true },
          { x: hx - 25, y: hy - 12, vx: 0, vy: 0, spin: 0, team: 'red', moving: false, stopped: true }
        ]
      };

    case 'championship':
      return {
        currentEnd: 6,
        scores: { red: 5, gold: 5 },
        currentTeam: 'red',
        stonesThrown: { red: 7, gold: 8 },
        gameState: 'AIMING',
        aimAngle: -0.05,
        aimPower: 90,
        currentCurl: -0.5,
        isSweeping: false,
        hammer: 'red',
        message: 'CHAMPIONSHIP POINT - Final Stone of the Match!',
        stones: [
          { x: hx, y: hy, vx: 0, vy: 0, spin: 0.5, team: 'gold', moving: false, stopped: true },
          { x: hx - 8, y: hy + 8, vx: 0, vy: 0, spin: -0.5, team: 'red', moving: false, stopped: true },
          { x: CONFIG.sheet.hackX, y: CONFIG.sheet.hackY, vx: 0, vy: 0, spin: -0.5, team: 'red', moving: false, stopped: true }
        ]
      };

    default:
      return shotScene('start');
  }
}
