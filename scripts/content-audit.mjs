import { careerPaths, lifeEvents } from "../src/game/content.ts";

const EXPECTED_EVENT_COUNT = 177;
const needKeys = new Set(["rest", "belonging", "mastery", "autonomy", "security", "purpose"]);
const hobbyFocuses = new Set([
  "sketching",
  "cooking",
  "music",
  "gardening",
  "crafting",
  "photography",
  "writing",
  "dance",
  "woodworking",
  "birdwatching",
]);
const ids = new Set();
const contentSkills = new Set();
const contentHobbies = new Set(hobbyFocuses);
const auditErrors = [];
const check = (condition, message) => {
  if (!condition) auditErrors.push(message);
};

check(
  lifeEvents.length === EXPECTED_EVENT_COUNT,
  `Expected ${EXPECTED_EVENT_COUNT} story cards, got ${lifeEvents.length}.`,
);
check(careerPaths.length === 16, `Expected sixteen career-board paths, got ${careerPaths.length}.`);

for (const event of lifeEvents) {
  check(!ids.has(event.id), `Duplicate event id: ${event.id}`);
  ids.add(event.id);
  check(Number.isInteger(event.minAge), `${event.id}: minAge must be an integer.`);
  check(Number.isInteger(event.maxAge), `${event.id}: maxAge must be an integer.`);
  check(
    event.minAge >= 0 && event.maxAge <= 100 && event.minAge <= event.maxAge,
    `${event.id}: invalid age window.`,
  );
  check(Boolean(event.title.trim()), `${event.id}: title is empty.`);
  check(Boolean(event.body.trim()), `${event.id}: body is empty.`);
  check(event.choices.length === 3, `${event.id}: each story needs exactly three choices.`);

  if (event.needGate) {
    check(
      needKeys.has(event.needGate.key),
      `${event.id}: unknown need gate ${event.needGate.key}.`,
    );
    check(
      event.needGate.below >= 0 && event.needGate.below <= 100,
      `${event.id}: invalid need threshold.`,
    );
  }
  if (event.dependentAge) {
    check(
      event.dependentAge.min >= 0 &&
        event.dependentAge.max <= 100 &&
        event.dependentAge.min <= event.dependentAge.max,
      `${event.id}: invalid dependent age window.`,
    );
  }
  if (event.hobbyGate) {
    check(
      hobbyFocuses.has(event.hobbyGate.name),
      `${event.id}: hobby gate cannot be reached from the focus selector.`,
    );
    check(
      event.hobbyGate.level >= 1 && event.hobbyGate.level <= 10,
      `${event.id}: hobby level is outside 1–10.`,
    );
  }

  for (const choice of event.choices) {
    check(Boolean(choice.label.trim()), `${event.id}: a choice label is empty.`);
    check(Boolean(choice.result.trim()), `${event.id}/${choice.label}: a result is empty.`);
    const effects = choice.effects;
    if (effects.partner) {
      check(
        event.minAge >= 18,
        `${event.id}: romance must be gated to adults in content as well as engine code.`,
      );
    }
    if (effects.skill) contentSkills.add(effects.skill);
    if (effects.hobby) contentHobbies.add(effects.hobby);
    for (const [key, value] of Object.entries(effects)) {
      if (key === "needs") {
        for (const [need, delta] of Object.entries(value ?? {})) {
          check(needKeys.has(need), `${event.id}: unknown need effect ${need}.`);
          check(
            Number.isFinite(delta) && Math.abs(delta) <= 100,
            `${event.id}: invalid ${need} delta.`,
          );
        }
      } else if (typeof value === "number") {
        check(Number.isFinite(value), `${event.id}: ${key} effect must be finite.`);
        check(Math.abs(value) <= 100_000, `${event.id}: ${key} effect is implausibly large.`);
      }
    }
  }
}

for (const career of careerPaths) {
  check(career.annualPay > 0, `${career.id}: annual pay must be positive.`);
  check(
    career.minimumGrade >= 0 && career.minimumGrade <= 100,
    `${career.id}: grade requirement is invalid.`,
  );
  if (career.requiredSkill) {
    check(
      contentSkills.has(career.requiredSkill) || career.requiredSkill === "planning",
      `${career.id}: required skill '${career.requiredSkill}' has no story or action source.`,
    );
  }
}

if (auditErrors.length) {
  console.error(`Content audit found ${auditErrors.length} issue(s):`);
  for (const error of auditErrors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(
    `PASS: ${lifeEvents.length} original stories, ${lifeEvents.length * 3} choices, ${contentSkills.size} story skills, ${careerPaths.length} career paths, age/need/hobby/dependent gates, effect bounds, and adult-only romance.`,
  );
}
