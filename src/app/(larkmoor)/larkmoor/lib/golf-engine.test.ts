import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  type GolfSimState,
  GOLF_HOLES,
  WATER_LEVEL,
  cancelSwingMeter,
  createInitialGolfState,
  getParCallout,
  groundHeightAt,
  launchShot,
  loadBestScoresFromStorage,
  lockSwingStrike,
  predictAimTrajectory,
  recommendClub,
  sampleCourseSurface,
  saveBestScoresToStorage,
  startSwingMeter,
  stepGolfSimulation,
  updateBestScores,
} from './golf-engine';

test('3D coastal links heightfield elevates tee box, recesses bunkers, and drops into bay water', () => {
  const hole = GOLF_HOLES[0];
  const teeY = groundHeightAt(hole, hole.tee.x, hole.tee.z);
  const fwY = groundHeightAt(hole, hole.fairwayZones[0].x, hole.fairwayZones[0].z);
  const bunker = hole.bunkers[0];
  const bunkerY = groundHeightAt(hole, bunker.x, bunker.z);
  const rimY = groundHeightAt(hole, bunker.x + bunker.rx * 1.15, bunker.z);
  const bayY = groundHeightAt(hole, 0, hole.bayShoreZ - 12);

  assert.ok(teeY > fwY, 'tee box sits elevated overlooking the fairway');
  assert.ok(bunkerY < rimY, 'pot bunker floor sits recessed below its dune rim');
  assert.ok(bayY < WATER_LEVEL, 'terrain behind shore drops beneath coastal bay water level');
});

test('sampleCourseSurface distinguishes tee, fairway, green, bunker, rough, and coastal water', () => {
  const hole = GOLF_HOLES[0];
  assert.equal(sampleCourseSurface(hole, hole.tee.x, hole.tee.z), 'tee');
  assert.equal(sampleCourseSurface(hole, hole.cup.x, hole.cup.z), 'green');
  assert.equal(sampleCourseSurface(hole, hole.bunkers[0].x, hole.bunkers[0].z), 'bunker');
  assert.equal(sampleCourseSurface(hole, 36, 10), 'rough');
  assert.equal(sampleCourseSurface(hole, 0, hole.bayShoreZ - 10), 'water');
});

test('recommendClub picks 7-iron on tee, wedge in bunker/short approach, and putter on green', () => {
  assert.equal(recommendClub('tee', 65), 'iron');
  assert.equal(recommendClub('bunker', 45), 'wedge');
  assert.equal(recommendClub('rough', 20), 'wedge');
  assert.equal(recommendClub('green', 12), 'putter');
});

test('two-tap swing meter sweeps, locks, animates golfer downswing, and launches 3D lofted flight', () => {
  let sim = createInitialGolfState(0);
  assert.equal(sim.phase, 'aiming');
  assert.equal(sim.club, 'iron');

  sim = startSwingMeter(sim);
  assert.equal(sim.phase, 'charging');

  let reversed = false;
  for (let i = 0; i < 45; i += 1) {
    sim = stepGolfSimulation(sim, 0.03);
    if (sim.meterDir === -1) reversed = true;
  }
  assert.ok(reversed, 'swing meter oscillates smoothly back and forth');

  sim = lockSwingStrike(sim);
  assert.equal(sim.phase, 'swinging');

  let launched = false;
  for (let i = 0; i < 15; i += 1) {
    sim = stepGolfSimulation(sim, 0.025);
    if (sim.phase === 'flight') {
      launched = true;
      break;
    }
  }
  assert.ok(launched, 'iron downswing launches ball into 3D lofted flight');
  assert.equal(sim.strokes, 1);
  assert.ok(sim.vel.y > 4, 'iron shot has positive vertical loft velocity');
});

test('cancelSwingMeter returns cleanly to aiming without spending a stroke', () => {
  const sim = cancelSwingMeter(startSwingMeter(createInitialGolfState(0)));
  assert.equal(sim.phase, 'aiming');
  assert.equal(sim.strokes, 0);
});

test('soaring iron shot arcs through air, drifts with coastal wind, lands, and settles cleanly', () => {
  let sim = createInitialGolfState(0);
  const startY = sim.ball.y;
  sim = launchShot(sim, 0, 0.78, 'iron');

  let maxY = startY;
  let sawBounceOrRoll = false;
  for (let i = 0; i < 420 && (sim.phase === 'flight' || sim.phase === 'rolling'); i += 1) {
    sim = stepGolfSimulation(sim, 0.02);
    if (sim.ball.y > maxY) maxY = sim.ball.y;
    if (sim.phase === 'rolling' || sim.lastEvent === 'bounce') sawBounceOrRoll = true;
  }

  assert.ok(maxY > startY + 3.5, 'iron shot rises cleanly above tee height');
  assert.ok(sawBounceOrRoll, 'ball lands and transitions to bounce/roll');
  assert.ok(sim.ball.z < 5, 'ball travels downrange toward the green');
  assert.equal(sim.phase, 'aiming', 'ball comes cleanly to rest for the next shot');
});

test('water hazard triggers splash penalty and drops ball back to last safe lie', () => {
  const hole = GOLF_HOLES[0];
  let sim: GolfSimState = {
    ...createInitialGolfState(0),
    ball: { x: 0, y: groundHeightAt(hole, 0, -40) + 0.085, z: -40 },
    lastSafeLie: { x: 0, z: -40 },
    surface: 'rough',
  };
  sim = launchShot(sim, 0, 0.9, 'iron');

  let splashed = false;
  for (let i = 0; i < 200; i += 1) {
    sim = stepGolfSimulation(sim, 0.025);
    if (sim.lastEvent === 'water') splashed = true;
    if (splashed && sim.phase === 'aiming') break;
  }

  assert.ok(splashed, 'hitting into the coastal bay emits a water splash event');
  assert.equal(sim.phase, 'aiming', 'water drop restores player to aiming phase');
  assert.equal(sim.strokes, 2, 'water hazard adds 1 penalty stroke (1 shot + 1 drop)');
  assert.equal(sim.ball.z, -40, 'ball drops back at last safe lie');
});

test('predictAimTrajectory generates elevated 3D arc for iron and ground line for putter', () => {
  const sim = createInitialGolfState(0);
  const ironArc = predictAimTrajectory(sim, 0.75, 18);
  assert.ok(ironArc.length >= 6);
  const apex = Math.max(...ironArc.map((p) => p.y));
  assert.ok(apex > sim.ball.y + 2, 'iron aim arc rises clearly above the terrain');

  const puttState = { ...sim, club: 'putter' as const };
  const puttLine = predictAimTrajectory(puttState, 0.5, 12);
  assert.equal(puttLine.length, 12);
});

test('paced putt sinks cleanly into cup and updates par callout + local best scores', () => {
  const hole = GOLF_HOLES[0];
  const startZ = hole.cup.z + 2.4;
  let sim: GolfSimState = {
    ...createInitialGolfState(0),
    ball: { x: hole.cup.x, y: groundHeightAt(hole, hole.cup.x, startZ) + 0.085, z: startZ },
    surface: 'green',
    club: 'putter',
    strokes: 1,
  };
  sim = launchShot(sim, 0, 0.14, 'putter');
  for (let i = 0; i < 140 && sim.phase === 'rolling'; i += 1) {
    sim = stepGolfSimulation(sim, 0.016);
  }
  assert.equal(sim.phase, 'sunk');
  assert.equal(getParCallout(sim.strokes, hole.par), 'Birdie!');

  const mem = new Map<string, string>();
  const store = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
  };
  const updated = updateBestScores(loadBestScoresFromStorage(store), hole.id, sim.strokes);
  saveBestScoresToStorage(store, updated.next);
  assert.equal(loadBestScoresFromStorage(store).byHole[hole.id], 2);
});
