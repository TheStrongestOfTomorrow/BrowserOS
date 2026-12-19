import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const temporaryEngine = join(tmpdir(), `secondlife-engine-${process.pid}.ts`);
const source = await readFile(join(root, "src/game/engine.ts"), "utf8");
const rewritten = source
  .replace(
    '"@/game/content"',
    JSON.stringify(pathToFileURL(join(root, "src/game/content.ts")).href),
  )
  .replace(
    '"@/game/systems"',
    JSON.stringify(pathToFileURL(join(root, "src/game/systems.ts")).href),
  );
await writeFile(temporaryEngine, rewritten);
try {
  const {
    ageUp,
    applyEventChoice,
    applyForCareer,
    chooseYearEvent,
    continueAsNextGeneration,
    createLife,
    interactWithPerson,
    restoreLife,
    takeAnnualAction,
  } = await import(pathToFileURL(temporaryEngine).href);
  const { lifeEvents, annualActions } = await import(
    pathToFileURL(join(root, "src/game/content.ts")).href
  );
  assert.equal(lifeEvents.length, 177);
  assert.equal(annualActions.length, 8);
  assert.ok(lifeEvents.every((event) => event.choices.length === 3));
  assert.equal(
    new Set(lifeEvents.map((event) => event.id)).size,
    lifeEvents.length,
    "event IDs must be unique",
  );

  let life = createLife("Mina", "Mumbai");
  for (let age = 1; age <= 99; age += 1) {
    const year = ageUp(life, () => 0.51);
    assert.equal(year.life.age, age, `age progression at ${age}`);
    assert.ok(year.event, `an event exists at age ${age}`);
    assert.ok(age >= year.event.minAge && age <= year.event.maxAge);
    life = applyEventChoice(year.life, year.event, year.event.choices[0]);
    const first = takeAnnualAction(life, "care");
    assert.ok(first.ok, `care action available at ${age}`);
    const second = takeAnnualAction(first.life, "connect");
    assert.ok(second.ok, `second action available at ${age}`);
    life = second.life;
    assert.equal(takeAnnualAction(life, "plan").ok, false, "annual action cap enforced");
    assert.ok(Object.values(life.needs).every((need) => need >= 0 && need <= 100));
  }
  assert.equal(restoreLife(JSON.parse(JSON.stringify(life))).age, 99);

  const young = createLife("Kid", "Town");
  const firstYear = ageUp(young, () => 0.5);
  const forgedChoice = { ...firstYear.event.choices[0], effects: { partner: "Dating someone" } };
  assert.equal(
    applyEventChoice(firstYear.life, firstYear.event, forgedChoice),
    firstYear.life,
    "unowned choice objects rejected",
  );
  const underageRomance = {
    ...firstYear.event,
    choices: [forgedChoice, forgedChoice, forgedChoice],
  };
  assert.equal(
    applyEventChoice(
      { ...firstYear.life, currentEventId: underageRomance.id },
      underageRomance,
      forgedChoice,
    ).partner,
    "Single",
    "underage romance blocked even when injected into an event",
  );
  assert.equal(
    takeAnnualAction({ ...young, age: 3 }, "create").ok,
    false,
    "hobby action age gate enforced",
  );
  let hobbyLife = { ...createLife("Maker", "Town"), age: 14 };
  hobbyLife = takeAnnualAction(hobbyLife, "create", "photography").life;
  assert.equal(hobbyLife.hobbyLevels.photography, 1);
  hobbyLife = takeAnnualAction({ ...hobbyLife, actionsUsed: 0 }, "create", "photography").life;
  assert.equal(hobbyLife.hobbyLevels.photography, 2);
  const photoStory = lifeEvents.find((event) => event.id === "photo-walk-exhibit");
  const photoReady = { ...hobbyLife, age: 20 };
  assert.ok(
    Array.from(
      { length: 500 },
      (_, i) => chooseYearEvent(photoReady, 20, () => i / 500)?.id,
    ).includes(photoStory.id),
    "repeated hobby practice unlocks a tailored story",
  );
  const gated = lifeEvents.find((event) => event.id === "caregiver-overload");
  const wellResourced = {
    ...createLife("Ready", "Town"),
    age: 35,
    needs: { ...createLife("Ready", "Town").needs, rest: 90 },
  };
  for (let i = 0; i < 500; i += 1)
    assert.notEqual(
      chooseYearEvent(wellResourced, 35, () => i / 500)?.id,
      gated.id,
      "need-triggered events stay locked when the need is healthy",
    );
  const exhausted = { ...wellResourced, needs: { ...wellResourced.needs, rest: 10 } };
  const canSurface = Array.from(
    { length: 500 },
    (_, i) => chooseYearEvent(exhausted, 35, () => i / 500)?.id,
  ).includes(gated.id);
  assert.ok(canSurface, "low rest can surface its tailored care scenario");

  let worker = { ...createLife("Rae", "Town"), age: 20, education: "Secondary school graduate" };
  worker = takeAnnualAction(worker, "work").life;
  worker = takeAnnualAction({ ...worker, actionsUsed: 0 }, "work").life;
  assert.notEqual(worker.career, "No career yet", "work experience opens an initial job path");
  const qualified = {
    ...createLife("Applicant", "Town"),
    age: 25,
    education: "University graduate",
    grades: 80,
    skills: ["organizing", "research", "planning", "creativity"],
  };
  const offer = applyForCareer(qualified, "community-coordinator");
  assert.ok(offer.ok);
  assert.equal(offer.life.jobId, "community-coordinator");
  assert.equal(offer.life.actionsUsed, 1);
  const paidYear = ageUp(offer.life, () => 0.5).life;
  assert.ok(paidYear.money >= offer.life.money);
  assert.ok(paidYear.log.some((entry) => entry.includes("Annual income 1850")));
  const rejected = applyForCareer({ ...qualified, skills: [] }, "research-analyst");
  assert.equal(rejected.ok, false);
  assert.match(rejected.message, /research/);
  let socialLife = createLife("Friend", "Town");
  const beforeAffinity = socialLife.relationships[0].affinity;
  const conversation = interactWithPerson(socialLife, socialLife.relationships[0].id, "check-in");
  assert.ok(conversation.ok);
  assert.ok(conversation.life.relationships[0].affinity > beforeAffinity);
  const familyGate = lifeEvents.find((event) => event.id === "school-note-child");
  const emptyNest = { ...createLife("No kids", "Town"), age: 35 };
  for (let i = 0; i < 500; i += 1)
    assert.notEqual(
      chooseYearEvent(emptyNest, 35, () => i / 500)?.id,
      familyGate.id,
      "parent-specific events stay gated without a dependent",
    );
  const schoolAgeChild = {
    id: "school-child",
    name: "Ari",
    age: 9,
    affinity: 60,
    care: 60,
    connection: 60,
    independence: 25,
    stage: "primary school",
    interest: "nature",
    schoolEngagement: 65,
  };
  const parentWithChild = { ...emptyNest, dependents: [schoolAgeChild] };
  assert.ok(
    Array.from(
      { length: 500 },
      (_, i) => chooseYearEvent(parentWithChild, 35, () => i / 500)?.id,
    ).includes(familyGate.id),
    "family life cards become eligible at the child's stage",
  );
  const babyEvent = lifeEvents.find((event) => event.id === "new-baby");
  let parent = { ...createLife("Parent", "Town"), age: 22, currentEventId: babyEvent.id };
  parent = applyEventChoice(parent, babyEvent, babyEvent.choices[0]);
  assert.equal(parent.dependents.length, 1);
  assert.equal(parent.dependents[0].age, 0);
  const grown = ageUp(
    { ...parent, currentEventId: null, dependents: [{ ...parent.dependents[0], age: 4 }] },
    () => 0.5,
  ).life;
  assert.equal(grown.dependents[0].age, 5);
  assert.ok(grown.log.some((entry) => entry.includes("started school")));
  const adultDescendant = {
    id: "descendant",
    name: "Jo",
    age: 18,
    affinity: 70,
    care: 60,
    connection: 60,
    independence: 80,
    stage: "adult",
    interest: "music",
    schoolEngagement: 70,
  };
  const child = continueAsNextGeneration(
    { ...life, gameOver: true, children: 1, dependents: [adultDescendant] },
    "",
  );
  assert.equal(child.legacy.generation, 2);
  assert.equal(child.legacy.predecessor, "Mina");
  assert.ok(child.needs && child.hobbies);
  console.log(
    "PASS: 177 unique events / 531 choices, eight actions, ages 1–99, age gates, action cap, bounded needs, save restore, career progression, and generation carry-forward.",
  );
} finally {
  await import("node:fs/promises").then(({ unlink }) => unlink(temporaryEngine).catch(() => {}));
}
