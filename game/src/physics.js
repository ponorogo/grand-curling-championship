import { CONFIG } from './config.js';

export function applySweep(stone, isSweeping) {
  let friction = CONFIG.physics.friction;
  if (isSweeping) {
    friction = CONFIG.physics.sweepingFriction; // sweeping reduces friction
    stone.curl *= 0.90; // sweeping straightens the curl path
  }
  stone.vx *= friction;
  stone.vy *= friction;
  return friction;
}

export function stepStone(stone) {
  if (!stone.moving || stone.stopped) return;

  stone.x += stone.vx;
  stone.y += stone.vy;

  let speed = Math.hypot(stone.vx, stone.vy);
  if (speed > 0.05 && stone.spin !== 0) {
    let nx = -stone.vy / speed;
    let ny = stone.vx / speed;
    let curlForce = CONFIG.physics.curlFactor * stone.spin * (speed / 10);
    stone.vx += nx * curlForce;
    stone.vy += ny * curlForce;
  }

  // Wall bounds (top, bottom, left, right)
  const topWall = 85;
  const bottomWall = 635;
  if (stone.y - CONFIG.stoneRadius < topWall) {
    stone.y = topWall + CONFIG.stoneRadius;
    stone.vy *= CONFIG.physics.wallRestitution;
  } else if (stone.y + CONFIG.stoneRadius > bottomWall) {
    stone.y = bottomWall - CONFIG.stoneRadius;
    stone.vy *= CONFIG.physics.wallRestitution;
  }

  if (stone.x < CONFIG.sheet.xStart + CONFIG.stoneRadius) {
    stone.x = CONFIG.sheet.xStart + CONFIG.stoneRadius;
    stone.vx *= CONFIG.physics.wallRestitution;
  } else if (stone.x > CONFIG.sheet.xEnd - CONFIG.stoneRadius) {
    stone.x = CONFIG.sheet.xEnd - CONFIG.stoneRadius;
    stone.vx *= CONFIG.physics.wallRestitution;
  }

  if (speed < CONFIG.physics.stopThreshold) {
    stone.vx = 0;
    stone.vy = 0;
    stone.moving = false;
    stone.stopped = true;
  }
}

export function collideStones(stones) {
  for (let i = 0; i < stones.length; i++) {
    for (let j = i + 1; j < stones.length; j++) {
      let s1 = stones[i];
      let s2 = stones[j];
      let dx = s2.x - s1.x;
      let dy = s2.y - s1.y;
      let dist = Math.hypot(dx, dy);
      let minDist = CONFIG.stoneRadius * 2;

      if (dist < minDist) {
        let overlap = minDist - dist;
        let nx = dx / (dist || 1);
        let ny = dy / (dist || 1);

        // Separate positions
        s1.x -= nx * overlap * 0.5;
        s1.y -= ny * overlap * 0.5;
        s2.x += nx * overlap * 0.5;
        s2.y += ny * overlap * 0.5;

        // Elastic collision impulse
        let kx = s1.vx - s2.vx;
        let ky = s1.vy - s2.vy;
        let p = 2 * (nx * kx + ny * ky) / 2;

        let restitution = CONFIG.physics.restitution;
        s1.vx -= p * nx * restitution;
        s1.vy -= p * ny * restitution;
        s2.vx += p * nx * restitution;
        s2.vy += p * ny * restitution;

        s1.moving = true;
        s1.stopped = false;
        s2.moving = true;
        s2.stopped = false;
      }
    }
  }
}

export function updatePhysics(stones, state, dt = 1) {
  for (let stone of stones) {
    if (!stone.moving || stone.stopped) continue;
    applySweep(stone, state.isSweeping);
    stepStone(stone);
  }
  collideStones(stones);
}
