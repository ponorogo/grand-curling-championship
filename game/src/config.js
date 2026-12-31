export const CONFIG = {
  width: 1280,
  height: 720,
  totalEnds: 6,
  stonesPerTeam: 8,
  stoneRadius: 26,
  teams: {
    red: { name: 'Frosthaven', color: '#dc2626', stoneColor: '#ef4444', handleColor: '#7f1d1d' },
    gold: { name: 'Rivals', color: '#eab308', stoneColor: '#facc15', handleColor: '#713f12' }
  },
  physics: {
    friction: 0.988,
    sweepingFriction: 0.994,
    curlFactor: 0.04,
    restitution: 0.85,
    wallRestitution: -0.6,
    stopThreshold: 0.08
  },
  sheet: {
    xStart: 60,
    xEnd: 1220,
    hackX: 180,
    hackY: 360,
    hogX: 680,
    teeX: 900,
    houseX: 900,
    houseY: 360,
    backLineX: 1150,
    centreLineY: 360,
    houseRadii: {
      button: 35,
      inner: 95,
      middle: 155,
      outer: 215
    }
  }
};

export default CONFIG;
