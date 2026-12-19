import assert from "node:assert/strict";
import { readFile, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const temporaryEngine = join(tmpdir(), `secondlife-simulation-${process.pid}.ts`);
const engineSource = await readFile(join(root, "src/game/engine.ts"), "utf8");
const runnableEngine = engineSource
  .replace(
    '"@/game/content"',
    JSON.stringify(pathToFileURL(join(root, "src/game/content.ts")).href),
  )
  .replace(
    '"@/game/systems"',
    JSON.stringify(pathToFileURL(join(root, "src/game/systems.ts")).href),
  );
await writeFile(temporaryEngine, runnableEngine);

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

function assertRange(value, label) {
  assert.ok(Number.isFinite(value), `${label} must be finite`);
  assert.ok(value >= 0 && value <= 100, `${label} must remain inside 0–100`);
}

function assertLifeInvariants(life, label) {
  for (const [key, value] of Object.entries(life.stats)) assertRange(value, `${label} stat ${key}`);
  for (const [key, value] of Object.entries(life.needs)) assertRange(value, `${label} need ${key}`);
  assert.ok(life.money >= 0, `${label} cash cannot be negative`);
  assert.ok(life.debt >= 0, `${label} debt cannot be negative`);
  assert.ok(life.actionsUsed >= 0 && life.actionsUsed <= 2, `${label} action cap`);
  assert.equal(life.children, life.dependents.length, `${label} household child count`);
  assert.equal(
    new Set(life.relationships.map((person) => person.id)).size,
    life.relationships.length,
  );
  assert.ok(life.hobbyLevels && typeof life.hobbyLevels === "object");
  for (const level of Object.values(life.hobbyLevels)) assert.ok(level >= 1 && level <= 10);
}

try {
  const engine = await import(pathToFileURL(temporaryEngine).href);
  const { annualActions } = await import(pathToFileURL(join(root, "src/game/content.ts")).href);
  const { ageUp, applyEventChoice, createLife, restoreLife, takeAnnualAction } = engine;
  const runs = 32;
  let completedYears = 0;
  let reachedLaterLife = 0;
  let reachedFamilyLife = 0;

  for (let seed = 1; seed <= runs; seed += 1) {
    const random = seededRandom(seed * 719);
    let life = createLife(`Player ${seed}`, ["Mumbai", "Osaka", "Chicago", "Nairobi"][seed % 4]);
    const seen = new Set();

    for (let turn = 1; turn <= 100 && !life.gameOver; turn += 1) {
      const year = ageUp(life, random);
      life = year.life;
      assert.ok(year.event, `seed ${seed}, age ${life.age}: event should exist`);
      assert.ok(life.age >= year.event.minAge && life.age <= year.event.maxAge);
      assert.ok(
        !year.event.needGate || life.needs[year.event.needGate.key] < year.event.needGate.below,
      );
      assert.ok(
        !year.event.dependentAge ||
          life.dependents.some(
            (child) =>
              child.age >= year.event.dependentAge.min && child.age <= year.event.dependentAge.max,
          ),
      );
      assert.ok(
        !year.event.hobbyGate ||
          (life.hobbyLevels[year.event.hobbyGate.name] ?? 0) >= year.event.hobbyGate.level,
      );
      seen.add(year.event.id);

      if (life.gameOver) break;
      const response = year.event.choices[Math.floor(random() * year.event.choices.length)];
      life = applyEventChoice(life, year.event, response);
      assert.equal(life.currentEventId, null);

      const available = annualActions.filter((action) => life.age >= action.minAge);
      for (let actionNumber = 0; actionNumber < 2; actionNumber += 1) {
        const candidate = available[Math.floor(random() * available.length)];
        const focus = candidate.id === "create" ? "photography" : undefined;
        const action = takeAnnualAction(life, candidate.id, focus);
        assert.ok(action.ok, `seed ${seed}, age ${life.age}: ${candidate.id} should be legal`);
        life = action.life;
        assertLifeInvariants(life, `seed ${seed}, age ${life.age}, action ${actionNumber + 1}`);
      }

      if (life.age >= 60) reachedLaterLife += 1;
      if (life.dependents.length) reachedFamilyLife += 1;
      const restored = restoreLife(JSON.parse(JSON.stringify(life)));
      assert.ok(restored, `seed ${seed}, age ${life.age}: generated save must restore`);
      assert.equal(restored.age, life.age);
      assertLifeInvariants(restored, `seed ${seed}, age ${life.age}, restored`);
      life = restored;
      completedYears += 1;
    }

    assert.ok(seen.size > 4, `seed ${seed}: a run should show more than a tiny handful of cards`);
    assertLifeInvariants(life, `seed ${seed}, final`);
  }

  assert.ok(
    completedYears > runs * 15,
    "the run set should exercise substantial multi-year progression",
  );
  assert.ok(reachedLaterLife > 0, "at least some runs should reach later-life ages");
  assert.ok(reachedFamilyLife > 0, "at least some runs should exercise family state");
  console.log(
    `PASS: ${runs} seeded playthroughs, ${completedYears} simulated years, ${reachedLaterLife} later-life turns, ${reachedFamilyLife} family turns, and save/invariant checks after every year.`,
  );
} finally {
  await unlink(temporaryEngine).catch(() => {});
}
