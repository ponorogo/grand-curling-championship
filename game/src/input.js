export function initInput(state, canvas, callbacks) {
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (1280 / rect.width);
    const y = (e.clientY - rect.top) * (720 / rect.height);

    state.mouseX = x;
    state.mouseY = y;

    if (state.gameState === 'AIMING' && state.activeStone && state.currentTeam === 'red') {
      let dx = x - state.activeStone.x;
      let dy = y - state.activeStone.y;
      state.aimAngle = Math.atan2(dy, dx);

      if (state.isDragging) {
        let dragDist = Math.hypot(x - state.dragStart.x, y - state.dragStart.y);
        state.aimPower = Math.min(100, (dragDist / 200) * 100);
      }
    }
  });

  canvas.addEventListener('mousedown', (e) => {
    if (state.gameState === 'AIMING' && state.activeStone && state.currentTeam === 'red') {
      state.isDragging = true;
      const rect = canvas.getBoundingClientRect();
      state.dragStart = {
        x: (e.clientX - rect.left) * (1280 / rect.width),
        y: (e.clientY - rect.top) * (720 / rect.height)
      };
    }
  });

  canvas.addEventListener('mouseup', () => {
    if (state.gameState === 'AIMING' && state.isDragging && state.activeStone && state.currentTeam === 'red') {
      state.isDragging = false;
      if (state.aimPower > 5) {
        if (callbacks.onRelease) callbacks.onRelease();
      } else {
        state.aimPower = 0;
      }
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      state.isSweeping = true;
    }
    if (state.gameState === 'AIMING' && state.currentTeam === 'red') {
      if (e.code === 'KeyA' || e.code === 'ArrowUp') {
        state.currentCurl = Math.max(-1, state.currentCurl - 0.25);
      } else if (e.code === 'KeyD' || e.code === 'ArrowDown') {
        state.currentCurl = Math.min(1, state.currentCurl + 0.25);
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {
      state.isSweeping = false;
    }
  });
}
