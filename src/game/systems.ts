import type { LifeStats } from "./engine";

export type NeedKey = "rest" | "belonging" | "mastery" | "autonomy" | "security" | "purpose";
export type Needs = Record<NeedKey, number>;
export type Relationship = {
  id: string;
  name: string;
  role: "family" | "friend" | "partner" | "mentor" | "rival" | "child";
  affinity: number;
  trust: number;
  sharedMoments: number;
  age: number;
  status: "close" | "steady" | "strained" | "distant";
};
export type LifeGoal = {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  complete: boolean;
};
export type Legacy = {
  generation: number;
  predecessor?: string;
  inheritedSkills: string[];
  familyStories: string[];
  yearsLived: number;
};

export const makeNeeds = (): Needs => ({
  rest: 68,
  belonging: 58,
  mastery: 42,
  autonomy: 48,
  security: 52,
  purpose: 46,
});
export function clampNeeds(needs: Partial<Needs> | undefined, fallback = makeNeeds()): Needs {
  return {
    rest: clamp(needs?.rest ?? fallback.rest),
    belonging: clamp(needs?.belonging ?? fallback.belonging),
    mastery: clamp(needs?.mastery ?? fallback.mastery),
    autonomy: clamp(needs?.autonomy ?? fallback.autonomy),
    security: clamp(needs?.security ?? fallback.security),
    purpose: clamp(needs?.purpose ?? fallback.purpose),
  };
}
const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));
export function resolveNeeds(needs: Needs, changes: Partial<Record<NeedKey, number>>): Needs {
  return clampNeeds(
    Object.fromEntries(
      Object.entries(needs).map(([key, value]) => [key, value + (changes[key as NeedKey] ?? 0)]),
    ) as Needs,
    needs,
  );
}
export function annualNeedDrift(needs: Needs, age: number, stress: number): Needs {
  const pressure = stress > 70 ? 2 : 0;
  return resolveNeeds(needs, {
    rest: -8 - pressure,
    belonging: age >= 13 ? -4 : -2,
    mastery: -3,
    autonomy: -3,
    security: -4,
    purpose: -3,
  });
}
export function needPenalty(needs: Needs) {
  const low = Object.values(needs).filter((v) => v < 20).length;
  return { stress: low * 3, happiness: low * 2, health: needs.rest < 8 ? -2 : 0 };
}

export const makeFoundingRelationships = (): Relationship[] => [
  {
    id: "caregiver-1",
    name: "Ari",
    role: "family",
    affinity: 62,
    trust: 58,
    sharedMoments: 0,
    age: 28,
    status: "steady",
  },
  {
    id: "caregiver-2",
    name: "Noor",
    role: "family",
    affinity: 58,
    trust: 62,
    sharedMoments: 0,
    age: 30,
    status: "steady",
  },
];
export const makeGoals = (): LifeGoal[] => [
  {
    id: "learn",
    title: "Keep learning",
    description: "Build knowledge through study or life experience.",
    progress: 0,
    target: 5,
    complete: false,
  },
  {
    id: "belong",
    title: "Be there for someone",
    description: "Invest in a relationship through meaningful moments.",
    progress: 0,
    target: 4,
    complete: false,
  },
  {
    id: "wellbeing",
    title: "Find your balance",
    description: "Finish a year with health supported and stress manageable.",
    progress: 0,
    target: 3,
    complete: false,
  },
  {
    id: "make",
    title: "Make something yours",
    description: "Spend time on a chosen hobby or creative practice.",
    progress: 0,
    target: 4,
    complete: false,
  },
  {
    id: "community",
    title: "Make a place better",
    description: "Show up for a group, cause, or neighborhood.",
    progress: 0,
    target: 3,
    complete: false,
  },
];
export function relationshipStatus(affinity: number): Relationship["status"] {
  return affinity >= 75
    ? "close"
    : affinity >= 45
      ? "steady"
      : affinity >= 25
        ? "strained"
        : "distant";
}
export function ageRelationships(relationships: Relationship[], playerAge: number): Relationship[] {
  return relationships.map((person) => {
    const affinity = clamp(
      person.affinity +
        (person.role === "family" && playerAge < 18 ? 1 : 0) -
        (person.role === "friend" && person.sharedMoments === 0 ? 1 : 0),
    );
    return { ...person, age: person.age + 1, affinity, status: relationshipStatus(affinity) };
  });
}
export function applyRelationshipMoment(
  relationships: Relationship[],
  id: string,
  delta: number,
): Relationship[] {
  return relationships.map((person) => {
    if (person.id !== id) return person;
    const affinity = clamp(person.affinity + delta);
    return {
      ...person,
      affinity,
      trust: clamp(person.trust + Math.round(delta / 2)),
      sharedMoments: person.sharedMoments + 1,
      status: relationshipStatus(affinity),
    };
  });
}
export function annualEconomy(
  age: number,
  career: string,
  education: string,
  money: number,
  debt: number,
  annualPay?: number,
) {
  if (age < 18 || career === "No career yet" || career === "Retired")
    return { money, debt, income: 0, expenses: 0 };
  const income =
    annualPay ??
    (career.includes("Purpose") ? 1600 : career.includes("Professional") ? 2600 : 1900);
  const expenses = 950 + (education.includes("University") ? 220 : 0);
  const shortfall = Math.max(0, expenses - (money + income));
  return {
    money: Math.max(0, money + income - expenses),
    debt: Math.max(0, debt + shortfall - (money > expenses ? 80 : 0)),
    income,
    expenses,
  };
}
export function updateGoals(
  goals: LifeGoal[],
  stats: LifeStats,
  learned = false,
  connected = false,
  made = false,
  served = false,
): LifeGoal[] {
  return goals.map((goal) => {
    if (goal.complete) return goal;
    const earned =
      goal.id === "learn"
        ? Number(learned)
        : goal.id === "belong"
          ? Number(connected)
          : goal.id === "make"
            ? Number(made)
            : goal.id === "community"
              ? Number(served)
              : Number(
                  stats.health >= 55 &&
                    stats.happiness >= 45 &&
                    stats.health - stats.happiness < 35,
                );
    const progress = Math.min(goal.target, goal.progress + earned);
    return { ...goal, progress, complete: progress >= goal.target };
  });
}
export function makeNextGeneration(
  parentName: string,
  childName: string,
  hometown: string,
  generation: number,
  inheritedSkills: string[],
  familyStories: string[],
) {
  const name = childName.trim() || "Alex";
  return {
    name,
    hometown,
    age: 18,
    stats: { health: 70, happiness: 58, smarts: 50, looks: 50, confidence: 50 },
    stress: 15,
    money: 300,
    debt: 0,
    career: "No career yet",
    education: "Secondary school graduate",
    partner: "Single",
    children: 0,
    reputation: 0,
    relationship: 35,
    home: "Family home",
    skills: [...new Set(inheritedSkills)].slice(0, 8),
    traits: ["family storyteller"],
    log: [
      `${name} begins adulthood carrying ${parentName}'s stories: ${familyStories.slice(-2).join("; ") || "a family history still being written"}.`,
    ],
    currentEventId: null,
    seenEventIds: [],
    recentEventIds: [],
    actionsUsed: 0,
    yearCount: 0,
    gameOver: false,
    relationships: makeFoundingRelationships().map((p) => ({
      ...p,
      name: p.name === "Ari" ? parentName : p.name,
      role: "family" as const,
      affinity: 74,
    })),
    goals: makeGoals(),
    legacy: {
      generation,
      predecessor: parentName,
      inheritedSkills: [...new Set(inheritedSkills)].slice(0, 8),
      familyStories: familyStories.slice(-5),
      yearsLived: 0,
    },
    grades: 65,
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
