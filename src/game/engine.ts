import {
  annualActions,
  careerPaths,
  lifeEvents,
  type LifeChoice,
  type LifeEvent,
} from "@/game/content";
import {
  ageRelationships,
  annualEconomy,
  applyRelationshipMoment,
  makeFoundingRelationships,
  makeGoals,
  makeNextGeneration,
  updateGoals,
  type Legacy,
  type LifeGoal,
  type Relationship,
  type Needs,
  makeNeeds,
  clampNeeds,
  resolveNeeds,
  annualNeedDrift,
  needPenalty,
} from "@/game/systems";

export type LifeStats = {
  health: number;
  happiness: number;
  smarts: number;
  looks: number;
  confidence: number;
};

export type Dependent = {
  id: string;
  name: string;
  age: number;
  affinity: number;
  care: number;
  connection: number;
  independence: number;
  stage: "early childhood" | "primary school" | "teen years" | "adult";
  interest: string;
  schoolEngagement: number;
};

export type Life = {
  name: string;
  hometown: string;
  age: number;
  stats: LifeStats;
  stress: number;
  money: number;
  debt: number;
  career: string;
  education: string;
  partner: string;
  children: number;
  reputation: number;
  relationship: number;
  home: string;
  skills: string[];
  traits: string[];
  log: string[];
  currentEventId: string | null;
  seenEventIds: string[];
  recentEventIds: string[];
  actionsUsed: number;
  yearCount: number;
  gameOver: boolean;
  relationships: Relationship[];
  goals: LifeGoal[];
  legacy: Legacy;
  grades: number;
  careerLevel: number;
  workExperience: number;
  habits: string[];
  hobbies: string[];
  hobbyLevels: Record<string, number>;
  needs: Needs;
  jobId: string | null;
  dependents: Dependent[];
};

export type ActionId = (typeof annualActions)[number]["id"];
export type ActionResult = { life: Life; message: string; ok: boolean };
export type YearResult = { life: Life; event: LifeEvent | null; summary: string };

const clampStat = (value: number) => Math.max(0, Math.min(100, Math.round(value)));
const clampNonNegative = (value: number) => Math.max(0, Math.round(value));

export function createLife(name: string, hometown: string): Life {
  const characterName = name.trim() || "Sam";
  return {
    name: characterName,
    hometown,
    age: 0,
    stats: { health: 78, happiness: 65, smarts: 52, looks: 50, confidence: 48 },
    stress: 12,
    money: 0,
    debt: 0,
    career: "No career yet",
    education: "Not started",
    partner: "Single",
    children: 0,
    reputation: 0,
    relationship: 12,
    home: "Family home",
    skills: [],
    traits: [],
    log: [`${characterName} was born in ${hometown}. A whole life is waiting to happen.`],
    currentEventId: null,
    seenEventIds: [],
    recentEventIds: [],
    actionsUsed: 0,
    yearCount: 0,
    gameOver: false,
    relationships: makeFoundingRelationships(),
    goals: makeGoals(),
    legacy: { generation: 1, inheritedSkills: [], familyStories: [], yearsLived: 0 },
    grades: 50,
    careerLevel: 0,
    workExperience: 0,
    habits: [],
    hobbies: [],
    hobbyLevels: {},
    needs: makeNeeds(),
    jobId: null,
    dependents: [],
  };
}

export function findCurrentEvent(life: Life): LifeEvent | null {
  return life.currentEventId
    ? (lifeEvents.find((event) => event.id === life.currentEventId) ?? null)
    : null;
}

export function chooseYearEvent(
  life: Life,
  age: number,
  random: () => number = Math.random,
): LifeEvent | null {
  const eligible = lifeEvents.filter(
    (event) =>
      age >= event.minAge &&
      age <= event.maxAge &&
      (!event.needGate || life.needs[event.needGate.key] < event.needGate.below) &&
      (!event.dependentAge ||
        life.dependents.some(
          (child) => child.age >= event.dependentAge!.min && child.age <= event.dependentAge!.max,
        )) &&
      (!event.hobbyGate || (life.hobbyLevels[event.hobbyGate.name] ?? 0) >= event.hobbyGate.level),
  );
  const unused = eligible.filter(
    (event) => event.repeatable || !life.seenEventIds.includes(event.id),
  );
  const awayFromRecent = unused.filter(
    (event) => !life.recentEventIds.slice(-3).includes(event.id),
  );
  const pool = awayFromRecent.length ? awayFromRecent : unused;
  if (!pool.length) return null;

  const milestones = pool.filter((event) => event.milestone && event.minAge === age);
  const candidates = milestones.length
    ? milestones
    : pool.filter((event) => !event.milestone || event.minAge < age);
  const chosenPool = candidates.length ? candidates : pool;
  return chosenPool[Math.min(chosenPool.length - 1, Math.floor(random() * chosenPool.length))];
}

export function applyEventChoice(life: Life, event: LifeEvent, choice: LifeChoice): Life {
  if (
    life.gameOver ||
    life.currentEventId !== event.id ||
    lifeEvents.find((candidate) => candidate.id === event.id) !== event ||
    !event.choices.includes(choice)
  )
    return life;
  const effects = choice.effects;
  if (life.age < 18 && effects.partner) return life;
  const stats: LifeStats = {
    health: clampStat(life.stats.health + (effects.health ?? 0)),
    happiness: clampStat(life.stats.happiness + (effects.happiness ?? 0)),
    smarts: clampStat(life.stats.smarts + (effects.smarts ?? 0)),
    looks: clampStat(life.stats.looks + (effects.looks ?? 0)),
    confidence: clampStat(life.stats.confidence + (effects.confidence ?? 0)),
  };
  const skills =
    effects.skill && !life.skills.includes(effects.skill)
      ? [...life.skills, effects.skill]
      : life.skills;
  const needs = resolveNeeds(life.needs, effects.needs ?? {});
  const hobbies =
    effects.hobby && !life.hobbies.includes(effects.hobby)
      ? [...life.hobbies, effects.hobby]
      : life.hobbies;
  const hobbyLevels = effects.hobby
    ? { ...life.hobbyLevels, [effects.hobby]: Math.max(1, life.hobbyLevels[effects.hobby] ?? 0) }
    : life.hobbyLevels;
  const dependents = [
    ...life.dependents,
    ...Array.from({ length: Math.max(0, effects.children ?? 0) }, (_, index) => {
      const n = life.children + index + 1;
      return {
        id: `child-${life.age}-${n}`,
        name: `Child ${n}`,
        age: 0,
        affinity: 60,
        care: 70,
        connection: 58,
        independence: 15,
        stage: "early childhood" as const,
        interest: ["music", "nature", "building", "stories", "movement"][n % 5],
        schoolEngagement: 55,
      };
    }),
  ];
  let relationships = life.relationships;
  if ((effects.relationship ?? 0) !== 0 && relationships.length)
    relationships = applyRelationshipMoment(
      relationships,
      relationships[0].id,
      effects.relationship ?? 0,
    );
  if (effects.partner === "Single")
    relationships = relationships.filter((person) => person.role !== "partner");
  else if (effects.partner && life.age >= 18) {
    const partnerIndex = relationships.findIndex((person) => person.role === "partner");
    if (partnerIndex >= 0)
      relationships = relationships.map((person, index) =>
        index === partnerIndex
          ? {
              ...person,
              affinity: clampStat(person.affinity + 3),
              trust: clampStat(person.trust + 2),
              sharedMoments: person.sharedMoments + 1,
            }
          : person,
      );
    else {
      const named = effects.partner.match(/^(?:Dating|Partner) (.+)$/)?.[1];
      relationships = [
        ...relationships,
        {
          id: `partner-${life.age}`,
          name: named || "Partner",
          role: "partner",
          affinity: 55,
          trust: 50,
          sharedMoments: 1,
          age: life.age,
          status: "steady",
        },
      ];
    }
  }
  if ((effects.children ?? 0) > 0)
    relationships = [
      ...relationships,
      ...Array.from({ length: effects.children! }, (_, index) => ({
        id: `child-${life.age}-${life.children + index + 1}`,
        name: `Child ${life.children + index + 1}`,
        role: "child" as const,
        affinity: 62,
        trust: 50,
        sharedMoments: 0,
        age: 0,
        status: "steady" as const,
      })),
    ];
  const traits =
    effects.trait && !life.traits.includes(effects.trait)
      ? [...life.traits, effects.trait]
      : life.traits;
  const seenEventIds =
    event.repeatable || life.seenEventIds.includes(event.id)
      ? life.seenEventIds
      : [...life.seenEventIds, event.id];
  const cashAfterChoice = life.money + (effects.money ?? 0);
  const borrowing = Math.max(0, -cashAfterChoice);

  return {
    ...life,
    stats,
    needs,
    hobbies,
    hobbyLevels,
    dependents,
    stress: clampStat(life.stress + (effects.stress ?? 0)),
    money: clampNonNegative(cashAfterChoice),
    debt: clampNonNegative(life.debt + borrowing + (effects.debt ?? 0)),
    reputation: clampStat(life.reputation + (effects.reputation ?? 0)),
    relationship: clampStat(life.relationship + (effects.relationship ?? 0)),
    career: effects.career ?? life.career,
    education: effects.education ?? life.education,
    partner: effects.partner ?? life.partner,
    relationships,
    children: clampNonNegative(life.children + (effects.children ?? 0)),
    home: effects.home ?? life.home,
    skills,
    traits,
    currentEventId: null,
    seenEventIds,
    recentEventIds: [...life.recentEventIds, event.id].slice(-6),
    log: [...life.log, choice.result, ...(choice.next ? [choice.next] : [])],
  };
}

export function takeAnnualAction(life: Life, actionId: ActionId, focus?: string): ActionResult {
  if (life.gameOver)
    return { life, message: "This life has ended. Start a new story to keep playing.", ok: false };
  if (life.currentEventId)
    return { life, message: "Choose how to handle this year's story first.", ok: false };
  if (life.actionsUsed >= 2)
    return {
      life,
      message: "You have used both actions for this year. Age up when you are ready.",
      ok: false,
    };
  const definition = annualActions.find((action) => action.id === actionId);
  if (!definition || life.age < definition.minAge)
    return { life, message: "That activity is not available at this age.", ok: false };
  life = {
    ...life,
    relationships: [...life.relationships],
    goals: [...life.goals],
    skills: [...life.skills],
    habits: [...life.habits],
    hobbies: [...life.hobbies],
    hobbyLevels: { ...life.hobbyLevels },
    needs: { ...life.needs },
  };

  let message = "";
  const stats = { ...life.stats };
  let moneyDelta = 0;
  let stressDelta = 0;
  let skills = life.skills;
  let education = life.education;
  let needs = life.needs;
  let hobbies = life.hobbies;
  let hobbyLevels = life.hobbyLevels;

  switch (actionId) {
    case "study":
      if (life.age <= 17) {
        message = "You put in a focused study session. Grades and future options improve.";
        stats.smarts += 4;
        life.grades = clampStat(life.grades + 5);
        stats.happiness -= 1;
        stressDelta = 2;
        skills = life.skills.includes("study habits")
          ? life.skills
          : [...life.skills, "study habits"];
        life.goals = updateGoals(life.goals, stats, true);
        needs = resolveNeeds(needs, { mastery: 8, autonomy: -2 });
      } else if (
        life.age >= 18 &&
        life.education.includes("Secondary") &&
        life.stats.smarts >= 60 &&
        life.money >= 500
      ) {
        message =
          "You enroll in a focused college program, pay the tuition from savings, and complete a qualification that opens new career paths.";
        stats.smarts += 5;
        moneyDelta = -500;
        education = "University graduate";
        skills = life.skills.includes("formal study")
          ? life.skills
          : [...life.skills, "formal study"];
        needs = resolveNeeds(needs, { mastery: 10, autonomy: 3, security: -4 });
      } else {
        message = "You learn something useful on your own time. You never stop being able to grow.";
        stats.smarts += 2;
        stats.happiness += 1;
        moneyDelta = -40;
        skills = life.skills.includes("lifelong learning")
          ? life.skills
          : [...life.skills, "lifelong learning"];
        needs = resolveNeeds(needs, { mastery: 6, autonomy: 2 });
      }
      break;
    case "work":
      message =
        life.age < 18
          ? "You pick up a few age-appropriate shifts and save part of your pay."
          : life.career === "No career yet"
            ? "You earn money from a short gig and learn what kind of work suits you."
            : `You invest time in your work as ${life.career}.`;
      moneyDelta = life.age < 18 ? 100 : life.career === "No career yet" ? 260 : 420;
      if (life.age >= 18) life.workExperience += 1;
      if (life.age >= 18 && life.career === "No career yet" && life.workExperience >= 2) {
        life.career =
          life.education.includes("University") && life.grades >= 65
            ? "Professional analyst"
            : life.skills.includes("first job")
              ? "Skilled trades worker"
              : "Entry-level worker";
        life.careerLevel = 1;
        message += " Your experience opened a first career path.";
      } else if (life.age >= 18 && life.career !== "No career yet" && life.workExperience >= 3) {
        life.careerLevel += 1;
        life.workExperience = 0;
        if (life.careerLevel === 2) life.career = `Senior ${life.career}`;
        message += " Your growing experience earned a promotion.";
      }
      stats.confidence += 2;
      stats.happiness -= 1;
      stressDelta = 2;
      needs = resolveNeeds(needs, { security: 6, mastery: 3, rest: -3 });
      break;
    case "connect":
      message = "You reach out to someone who matters. A short check-in keeps a bond alive.";
      stats.happiness += 3;
      stats.confidence += 1;
      stressDelta = -2;
      if (life.relationships.length)
        life.relationships = applyRelationshipMoment(
          life.relationships,
          life.relationships[life.actionsUsed % life.relationships.length].id,
          6,
        );
      life.goals = updateGoals(life.goals, stats, false, true);
      needs = resolveNeeds(needs, { belonging: 12, rest: -1 });
      break;
    case "care":
      message = "You make time for rest, movement, or something that helps you feel grounded.";
      stats.health += 3;
      stats.happiness += 2;
      stressDelta = -4;
      if (!life.habits.includes("regular self-care")) life.habits.push("regular self-care");
      life.goals = updateGoals(life.goals, stats);
      needs = resolveNeeds(needs, { rest: 15 });
      break;
    case "create": {
      const hobbyChoices = [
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
      ];
      const hobby =
        focus && hobbyChoices.includes(focus)
          ? focus
          : (life.hobbies[life.actionsUsed % Math.max(1, life.hobbies.length)] ??
            hobbyChoices[life.yearCount % hobbyChoices.length]);
      hobbies = life.hobbies.includes(hobby) ? life.hobbies : [...life.hobbies, hobby];
      hobbyLevels = { ...hobbyLevels, [hobby]: Math.min(10, (hobbyLevels[hobby] ?? 0) + 1) };
      skills = life.skills.includes(hobby) ? skills : [...skills, hobby];
      needs = resolveNeeds(needs, { mastery: 10, autonomy: 9, rest: -2 });
      stats.happiness += 3;
      message = `You spend unhurried time with ${hobby}. You get better, and the practice starts to feel like yours.`;
      life.goals = updateGoals(life.goals, stats, false, false, true);
      break;
    }
    case "community":
      if (life.relationships.length)
        life.relationships = applyRelationshipMoment(
          life.relationships,
          life.relationships[life.actionsUsed % life.relationships.length].id,
          3,
        );
      needs = resolveNeeds(needs, { belonging: 8, mastery: 2, purpose: 7 });
      stats.happiness += 2;
      stats.confidence += 1;
      stressDelta = -1;
      life.goals = updateGoals(life.goals, stats, false, false, false, true);
      message =
        "You give a few hours to a local effort. Someone recognizes you next time, and the place feels a little more yours.";
      break;
    case "explore":
      moneyDelta = -35;
      needs = resolveNeeds(needs, { autonomy: 11, mastery: 3, rest: -3 });
      stats.happiness += 3;
      stats.smarts += 1;
      message =
        "You take a different route and find a place or idea you would not have met by staying in your routine.";
      break;
    case "plan": {
      const repayment = Math.min(life.debt, Math.max(0, life.money - 25), 250);
      life.debt -= repayment;
      moneyDelta = -repayment;
      needs = resolveNeeds(needs, { security: 12, autonomy: 3 });
      stressDelta = -3;
      skills = life.skills.includes("planning") ? skills : [...skills, "planning"];
      message = repayment
        ? `You review the numbers and put ${repayment} toward debt. A clear plan makes the next step feel possible.`
        : "You review your budget, set one small goal, and make a plan that fits the money you actually have.";
      break;
    }
  }

  const cashAfterAction = life.money + moneyDelta;
  const actionBorrowing = Math.max(0, -cashAfterAction);
  const updated: Life = {
    ...life,
    stats: {
      health: clampStat(stats.health),
      happiness: clampStat(stats.happiness),
      smarts: clampStat(stats.smarts),
      looks: clampStat(stats.looks),
      confidence: clampStat(stats.confidence),
    },
    stress: clampStat(life.stress + stressDelta),
    money: clampNonNegative(cashAfterAction),
    debt: clampNonNegative(life.debt + actionBorrowing),
    skills,
    hobbies,
    hobbyLevels,
    needs,
    education,
    actionsUsed: life.actionsUsed + 1,
    log: [...life.log, message],
  };
  return { life: updated, message, ok: true };
}

export function ageUp(life: Life, random: () => number = Math.random): YearResult {
  if (life.gameOver) return { life, event: null, summary: "This life has ended." };
  if (life.currentEventId)
    return {
      life,
      event: findCurrentEvent(life),
      summary: "Choose a response to the current event before aging up.",
    };
  const nextAge = life.age + 1;
  const event = chooseYearEvent(life, nextAge, random);
  const healthLoss = nextAge >= 55 ? 2 : nextAge >= 30 ? 1 : 0;
  const stressDrift = life.stress > 70 ? 2 : life.stress < 25 ? -1 : 0;
  const happinessDrift = life.stats.happiness < 28 ? 1 : 0;
  const stats = {
    ...life.stats,
    health: clampStat(life.stats.health - healthLoss - (life.stress >= 90 ? 2 : 0)),
    happiness: clampStat(life.stats.happiness + happinessDrift),
    smarts: clampStat(life.stats.smarts + (nextAge < 25 ? 1 : 0)),
    looks: clampStat(life.stats.looks - (nextAge >= 50 ? 1 : 0)),
    confidence: clampStat(life.stats.confidence),
  };
  const ageText = nextAge === 1 ? `${life.name} turned one` : `${life.name} turned ${nextAge}`;
  const yearNote = event
    ? `${ageText}. ${event.category}: ${event.title}`
    : `${ageText}. The year passed quietly.`;
  const over = nextAge >= 100 || stats.health <= 0;
  const economy = annualEconomy(
    nextAge,
    life.career,
    life.education,
    life.money,
    life.debt,
    careerPaths.find((job) => job.id === life.jobId)?.annualPay,
  );
  const dependents = life.dependents.map((child) => {
    const age = child.age + 1;
    return {
      ...child,
      age,
      stage:
        age >= 18
          ? ("adult" as const)
          : age >= 13
            ? ("teen years" as const)
            : age >= 5
              ? ("primary school" as const)
              : ("early childhood" as const),
      care: clampStat(child.care - 2),
      connection: clampStat(child.connection - 3),
      independence: clampStat(child.independence + (age < 18 ? 2 : 1)),
      affinity: clampStat(child.affinity + (child.care >= 50 && child.connection >= 40 ? 1 : -1)),
      schoolEngagement: clampStat(
        child.schoolEngagement + (age >= 5 && age <= 17 && child.connection >= 35 ? 1 : -1),
      ),
    };
  });
  const familyMilestones = dependents.flatMap((child) =>
    child.age === 5
      ? [`${child.name} started school; a new chapter began for your family.`]
      : child.age === 13
        ? [`${child.name} is finding more independence and their own point of view.`]
        : child.age === 18
          ? [
              `${child.name} reached adulthood. Your relationship now has to make room for two independent lives.`,
            ]
          : [],
  );
  const yearlyMoney = economy.money;
  const yearlyDebt = economy.debt;
  const yearlyRelationships = ageRelationships(life.relationships, nextAge);
  const yearlyGoals = updateGoals(life.goals, stats);
  const education =
    nextAge === 18 && life.education === "Not started"
      ? "Secondary school graduate"
      : life.education;
  const yearlyNeeds = annualNeedDrift(life.needs, nextAge, life.stress);
  const penalty = needPenalty(yearlyNeeds);
  stats.health = clampStat(stats.health + penalty.health);
  stats.happiness = clampStat(stats.happiness - penalty.happiness);
  const nextLife: Life = {
    ...life,
    needs: yearlyNeeds,
    dependents,
    education,
    money: yearlyMoney,
    debt: yearlyDebt,
    relationships: yearlyRelationships,
    goals: yearlyGoals,
    legacy: { ...life.legacy, yearsLived: nextAge },
    age: nextAge,
    stats,
    stress: clampStat(life.stress + stressDrift + penalty.stress),
    actionsUsed: 0,
    currentEventId: event?.id ?? null,
    yearCount: life.yearCount + 1,
    gameOver: over,
    log: [
      ...life.log,
      yearNote,
      ...familyMilestones,
      ...(economy.income
        ? [`Annual income ${economy.income}; living costs ${economy.expenses}.`]
        : []),
      ...(over ? [`${life.name}'s story ended at age ${nextAge}.`] : []),
    ],
  };
  return { life: nextLife, event, summary: yearNote };
}

export function restoreLife(value: unknown): Life | null {
  if (!value || typeof value !== "object") return null;
  const saved = value as Partial<Life> & { eventIndex?: number };
  if (typeof saved.name !== "string" || typeof saved.age !== "number" || !saved.stats) return null;
  const legacyMilestones = [
    "science-fair",
    "new-kid-lunch",
    "first-paycheck",
    "results-day",
    "adult-first-date",
    "career-pivot",
    "home-choice",
    "midlife-turn",
    "later-life-ambition",
  ];
  const legacyEventId =
    typeof saved.eventIndex === "number" ? legacyMilestones[saved.eventIndex] : undefined;
  const legacyEvent = legacyEventId
    ? lifeEvents.find(
        (event) =>
          event.id === legacyEventId && saved.age! >= event.minAge && saved.age! <= event.maxAge,
      )
    : undefined;
  return {
    ...createLife(saved.name, typeof saved.hometown === "string" ? saved.hometown : "A small town"),
    ...saved,
    stats: {
      health: clampStat(saved.stats.health ?? 70),
      happiness: clampStat(saved.stats.happiness ?? 60),
      smarts: clampStat(saved.stats.smarts ?? 50),
      looks: clampStat(saved.stats.looks ?? 50),
      confidence: clampStat(saved.stats.confidence ?? 50),
    },
    stress: clampStat(saved.stress ?? 15),
    money: clampNonNegative(saved.money ?? 0),
    debt: clampNonNegative(saved.debt ?? 0),
    relationship: clampStat(saved.relationship ?? 20),
    reputation: clampStat(saved.reputation ?? 0),
    skills: Array.isArray(saved.skills) ? saved.skills : [],
    traits: Array.isArray(saved.traits) ? saved.traits : [],
    log: Array.isArray(saved.log) ? saved.log : [],
    seenEventIds: Array.isArray(saved.seenEventIds) ? saved.seenEventIds : [],
    recentEventIds: Array.isArray(saved.recentEventIds) ? saved.recentEventIds : [],
    currentEventId:
      saved.currentEventId && lifeEvents.some((event) => event.id === saved.currentEventId)
        ? saved.currentEventId
        : (legacyEvent?.id ?? null),
    actionsUsed: Math.min(2, Math.max(0, saved.actionsUsed ?? 0)),
    yearCount: Math.max(0, saved.yearCount ?? saved.age),
    gameOver: Boolean(saved.gameOver),
    hobbies: Array.isArray(saved.hobbies) ? saved.hobbies : [],
    hobbyLevels:
      saved.hobbyLevels && typeof saved.hobbyLevels === "object" ? saved.hobbyLevels : {},
    needs: clampNeeds(saved.needs),
    jobId: typeof saved.jobId === "string" ? saved.jobId : null,
    dependents: Array.isArray(saved.dependents)
      ? saved.dependents.map((child, index) => ({
          ...child,
          stage:
            child.stage ??
            (child.age >= 18
              ? "adult"
              : child.age >= 13
                ? "teen years"
                : child.age >= 5
                  ? "primary school"
                  : "early childhood"),
          interest: child.interest ?? ["music", "nature", "building"][index % 3],
          schoolEngagement: clampStat(child.schoolEngagement ?? 55),
        }))
      : Array.from({ length: Math.min(10, saved.children ?? 0) }, (_, index) => {
          const age = Math.max(0, (saved.age ?? 18) - 18);
          return {
            id: `legacy-child-${index + 1}`,
            name: `Child ${index + 1}`,
            age,
            affinity: 50,
            care: 55,
            connection: 50,
            independence: clampStat(age * 2),
            stage:
              age >= 18
                ? ("adult" as const)
                : age >= 13
                  ? ("teen years" as const)
                  : age >= 5
                    ? ("primary school" as const)
                    : ("early childhood" as const),
            interest: ["music", "nature", "building"][index % 3],
            schoolEngagement: 55,
          };
        }),
    relationships: Array.isArray(saved.relationships)
      ? saved.relationships
      : makeFoundingRelationships(),
    goals: Array.isArray(saved.goals) ? saved.goals : makeGoals(),
    legacy: saved.legacy ?? {
      generation: 1,
      inheritedSkills: [],
      familyStories: [],
      yearsLived: saved.age,
    },
    grades: clampStat(saved.grades ?? 50),
    careerLevel: Math.max(0, saved.careerLevel ?? 0),
    workExperience: Math.max(0, saved.workExperience ?? 0),
    habits: Array.isArray(saved.habits) ? saved.habits : [],
  };
}

export function continueAsNextGeneration(life: Life, childName: string): Life | null {
  const inheritor = life.dependents.find((child) => child.age >= 18);
  if (!life.gameOver || life.age < 18 || !inheritor) return null;
  const familyStories = life.log
    .filter((entry) => /became|family|together|child|home/i.test(entry))
    .slice(-8);
  const inheritedSkills = [
    ...life.skills,
    inheritor.interest,
    ...(inheritor.schoolEngagement >= 65 ? ["study habits"] : []),
  ];
  return {
    ...makeNextGeneration(
      life.name,
      childName.trim() || inheritor.name,
      life.hometown,
      life.legacy.generation + 1,
      inheritedSkills,
      familyStories,
    ),
    stats: {
      health: clampStat(55 + inheritor.care * 0.2),
      happiness: clampStat(42 + inheritor.connection * 0.25),
      smarts: clampStat(38 + inheritor.schoolEngagement * 0.35),
      looks: 50,
      confidence: clampStat(40 + inheritor.independence * 0.3),
    },
  } as Life;
}

export function applyForCareer(life: Life, jobId: string): ActionResult {
  if (life.gameOver || life.currentEventId)
    return { life, message: "Resolve the current year before choosing a career.", ok: false };
  if (life.age < 18) return { life, message: "Career applications are for adults.", ok: false };
  if (life.actionsUsed >= 2)
    return { life, message: "You have used both actions for this year.", ok: false };
  const job = careerPaths.find((path) => path.id === jobId);
  if (!job) return { life, message: "That career path is no longer available.", ok: false };
  const missing: string[] = [];
  if (life.grades < job.minimumGrade) missing.push(`school performance ${job.minimumGrade}+`);
  if (job.education === "college" && !life.education.includes("University"))
    missing.push("a college qualification");
  if (job.requiredSkill && !life.skills.includes(job.requiredSkill))
    missing.push(`the ${job.requiredSkill} skill`);
  if (missing.length)
    return { life, message: `Not eligible yet: build ${missing.join(", ")}.`, ok: false };
  const message = `You applied for ${job.title} and accepted the offer. The role is in ${job.field}; pay is ${job.annualPay} per year.`;
  return {
    life: {
      ...life,
      career: job.title,
      jobId: job.id,
      careerLevel: Math.max(1, life.careerLevel),
      workExperience: 0,
      actionsUsed: life.actionsUsed + 1,
      log: [...life.log, message],
    },
    message,
    ok: true,
  };
}

export type RelationshipApproach = "check-in" | "repair" | "celebrate" | "honest-talk";
export function interactWithPerson(
  life: Life,
  personId: string,
  approach: RelationshipApproach,
): ActionResult {
  if (life.gameOver || life.currentEventId)
    return {
      life,
      message: "Resolve this year's event before making time for someone.",
      ok: false,
    };
  if (life.actionsUsed >= 2)
    return { life, message: "You have used both actions for this year.", ok: false };
  const person = life.relationships.find((item) => item.id === personId);
  if (!person) return { life, message: "That relationship is no longer in your life.", ok: false };
  const deltas: Record<RelationshipApproach, number> = {
    "check-in": 6,
    repair: person.affinity < 35 ? 10 : 4,
    celebrate: 8,
    "honest-talk": -1,
  };
  const affinity = clampStat(person.affinity + deltas[approach]);
  const trust = clampStat(
    person.trust + (approach === "honest-talk" ? 8 : approach === "repair" ? 6 : 3),
  );
  const status =
    affinity >= 75
      ? ("close" as const)
      : affinity >= 45
        ? ("steady" as const)
        : affinity >= 25
          ? ("strained" as const)
          : ("distant" as const);
  const relationships = life.relationships.map((item) =>
    item.id === personId
      ? { ...item, affinity, trust, status, sharedMoments: item.sharedMoments + 1 }
      : item,
  );
  const dependent = life.dependents.find((item) => item.id === personId);
  const dependents = dependent
    ? life.dependents.map((item) =>
        item.id === personId
          ? {
              ...item,
              connection: clampStat(
                item.connection + (approach === "check-in" || approach === "celebrate" ? 12 : 6),
              ),
              care: clampStat(item.care + (approach === "repair" ? 4 : 1)),
              independence: clampStat(item.independence + (approach === "honest-talk" ? 3 : 0)),
              affinity,
            }
          : item,
      )
    : life.dependents;
  const needs = resolveNeeds(life.needs, {
    belonging: approach === "check-in" ? 8 : 5,
    autonomy: approach === "honest-talk" ? 5 : 0,
    rest: approach === "celebrate" ? -2 : 1,
  });
  const message =
    approach === "repair"
      ? `You own your part and listen carefully. ${person.name} responds to the effort; trust takes time.`
      : approach === "honest-talk"
        ? `You speak honestly with ${person.name}, including what you need to change. The conversation is uncomfortable but respectful.`
        : approach === "celebrate"
          ? `You make time to celebrate something that matters to ${person.name}. The moment becomes part of your shared history.`
          : `You check in with ${person.name} and give them your attention without trying to rush the conversation.`;
  return {
    life: {
      ...life,
      relationships,
      dependents,
      needs,
      actionsUsed: life.actionsUsed + 1,
      log: [...life.log, message],
    },
    message,
    ok: true,
  };
}
