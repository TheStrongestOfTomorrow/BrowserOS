"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  ClipboardList,
  Compass,
  Heart,
  House,
  Palette,
  RotateCcw,
  Sparkles,
  Stethoscope,
  UsersRound,
  Wallet,
} from "lucide-react";
import { annualActions, careerPaths, type LifeEffects, type LifeEvent } from "@/game/content";
import {
  ageUp as advanceLife,
  applyEventChoice,
  applyForCareer,
  continueAsNextGeneration,
  createLife,
  findCurrentEvent,
  interactWithPerson,
  restoreLife,
  takeAnnualAction,
  type ActionId,
  type Life,
  type RelationshipApproach,
} from "@/game/engine";

type Stats = Life["stats"];
const statMeta: { key: keyof Stats; label: string; color: string }[] = [
  { key: "health", label: "Health", color: "bg-emerald-400" },
  { key: "happiness", label: "Happiness", color: "bg-amber-300" },
  { key: "smarts", label: "Smarts", color: "bg-sky-400" },
  { key: "looks", label: "Looks", color: "bg-pink-400" },
  { key: "confidence", label: "Confidence", color: "bg-violet-400" },
];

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
const actionIcons: Record<ActionId, typeof BookOpen> = {
  study: BookOpen,
  work: Wallet,
  connect: Heart,
  care: Stethoscope,
  create: Palette,
  community: UsersRound,
  explore: Compass,
  plan: ClipboardList,
};

const moneyLabel = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

function effectPreview(effects: LifeEffects): string[] {
  const labels: Partial<Record<keyof LifeEffects, string>> = {
    health: "Health",
    happiness: "Happiness",
    smarts: "Smarts",
    looks: "Looks",
    confidence: "Confidence",
    stress: "Stress",
    debt: "Debt",
    reputation: "Reputation",
    relationship: "Relationships",
  };
  const preview = Object.entries(labels).flatMap(([key, label]) => {
    const value = effects[key as keyof LifeEffects];
    return typeof value === "number" && value !== 0
      ? [`${label} ${value > 0 ? "+" : ""}${value}`]
      : [];
  });
  if (effects.money)
    preview.push(`${effects.money > 0 ? "+" : "−"}${moneyLabel(Math.abs(effects.money))}`);
  if (effects.hobby) preview.push(`Hobby: ${effects.hobby}`);
  if (effects.needs)
    preview.push(
      ...Object.entries(effects.needs).map(
        ([key, value]) => `${key} ${Number(value) > 0 ? "+" : ""}${value}`,
      ),
    );
  if (effects.skill) preview.push(`Skill: ${effects.skill}`);
  if (effects.trait) preview.push(`Trait: ${effects.trait}`);
  if (effects.education) preview.push(effects.education);
  if (effects.career) preview.push(effects.career);
  if (effects.partner) preview.push(effects.partner);
  if (effects.children) preview.push(`Family +${effects.children}`);
  if (effects.home) preview.push(effects.home);
  return preview.slice(0, 4);
}

export default function Home() {
  const [life, setLife] = useState<Life | null>(null);
  const [name, setName] = useState("");
  const [hometown, setHometown] = useState("Brooklyn");
  const [notice, setNotice] = useState("");
  const [hobbyFocus, setHobbyFocus] = useState("sketching");
  const [tab, setTab] = useState<"life" | "people" | "work" | "legacy">("life");
  useEffect(() => {
    if (life) localStorage.setItem("secondlife-save", JSON.stringify(life));
  }, [life]);

  const currentEvent = useMemo(() => (life ? findCurrentEvent(life) : null), [life]);
  const eventAvailable = !!currentEvent && !life?.gameOver;
  const ageProgress = life ? Math.min(100, (life.age / 100) * 100) : 0;
  const actionsLeft = life ? Math.max(0, 2 - life.actionsUsed) : 0;

  function startLife() {
    setLife(createLife(name, hometown));
    setNotice("");
  }

  function continueLife() {
    const saved = localStorage.getItem("secondlife-save");
    if (!saved) {
      setNotice("There is no saved life in this browser yet.");
      return;
    }
    try {
      const restored = restoreLife(JSON.parse(saved));
      if (!restored) throw new Error("Save data is incomplete.");
      setLife(restored);
      setNotice("");
    } catch {
      localStorage.removeItem("secondlife-save");
      setNotice("That save could not be read. Start a new life to continue.");
    }
  }

  function exportSave() {
    if (!life) return;
    const blob = new Blob(
      [JSON.stringify({ format: "secondlife-save", version: 2, life }, null, 2)],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${life.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-secondlife.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Your portable save file has been exported.");
  }
  function importSave(file?: File) {
    if (!file) return;
    void file
      .text()
      .then((text) => {
        const parsed = JSON.parse(text) as { life?: unknown };
        const restored = restoreLife(parsed.life ?? parsed);
        if (!restored) throw new Error("Invalid save");
        setLife(restored);
        setNotice("Imported life restored successfully.");
      })
      .catch(() => setNotice("That file is not a valid SecondLife save."));
  }
  function nextGeneration() {
    if (!life || !life.dependents.some((child) => child.age >= 18)) return;
    const adultChild = life.dependents.find((child) => child.age >= 18);
    const childName = window.prompt(
      "Name the next-generation character (leave blank to use their family name):",
      adultChild?.name ?? "Alex",
    );
    if (childName === null) return;
    const next = continueAsNextGeneration(life, childName);
    if (next) {
      setLife(next);
      setTab("life");
      setNotice(
        `${next.name} begins generation ${next.legacy.generation}, carrying family stories forward.`,
      );
    }
  }
  function resetLife() {
    localStorage.removeItem("secondlife-save");
    setLife(null);
    setNotice("");
  }

  function applyChoice(choice: LifeEvent["choices"][number]) {
    if (!life || !currentEvent) return;
    const updated = applyEventChoice(life, currentEvent, choice);
    setLife(updated);
    setNotice(choice.result);
  }

  function doAction(action: ActionId, focus?: string) {
    if (!life) return;
    const result = takeAnnualAction(life, action, focus);
    setLife(result.life);
    setNotice(result.message);
  }

  function talkTo(personId: string, approach: RelationshipApproach) {
    if (!life) return;
    const result = interactWithPerson(life, personId, approach);
    setLife(result.life);
    setNotice(result.message);
  }
  function applyCareer(jobId: string) {
    if (!life) return;
    const result = applyForCareer(life, jobId);
    setLife(result.life);
    setNotice(result.message);
  }

  function ageUp() {
    if (!life || life.gameOver) return;
    const result = advanceLife(life);
    setLife(result.life);
    setNotice(result.event ? "" : result.summary);
  }

  if (!life)
    return (
      <main className="min-h-screen bg-[#f6f3ec] text-[#25251f] flex items-center justify-center px-5 py-12">
        <section className="w-full max-w-5xl grid md:grid-cols-[1.05fr_.95fr] bg-white rounded-[28px] overflow-hidden shadow-[0_24px_80px_rgba(37,37,31,.1)] border border-[#e8e3d9]">
          <div className="p-9 md:p-14 flex flex-col justify-between min-h-[540px] bg-[#e9f0e7] relative overflow-hidden">
            <div className="absolute -right-28 -top-28 w-80 h-80 rounded-full border-[1px] border-[#8fa58b]/30" />
            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-[#8fa58b]/30" />
            <div className="relative">
              <div className="text-xs tracking-[.25em] uppercase text-[#667a62] font-semibold">
                An original life simulator
              </div>
              <div className="mt-20 text-7xl">✳</div>
              <h1 className="mt-6 text-5xl md:text-6xl font-semibold tracking-[-.06em] leading-[.98]">
                Second
                <br />
                Life<span className="text-[#82977b]">.</span>
              </h1>
              <p className="mt-6 max-w-sm text-[#586653] leading-relaxed">
                More than one hundred original life events. Three real choices every year. A
                thousand ways to become yourself.
              </p>
            </div>
            <div className="relative flex gap-3 text-xs text-[#667a62]">
              <span>YOUR CHOICES MATTER</span>
              <span>·</span>
              <span>NO WRONG WAY TO LIVE</span>
            </div>
          </div>
          <div className="p-8 md:p-14 flex flex-col justify-center">
            <div className="text-sm text-[#8a897f]">A new life begins</div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Who are we meeting?</h2>
            <p className="mt-3 text-sm text-[#77766e] leading-relaxed">
              Start with a name and a place. The rest will unfold one year at a time.
            </p>
            <label className="mt-8 text-xs font-semibold uppercase tracking-wider text-[#77766e]">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sam Rivera"
              className="mt-2 w-full bg-[#f8f7f3] border border-[#e9e6de] rounded-xl px-4 py-3.5 outline-none focus:border-[#82977b]"
              maxLength={28}
            />
            <label className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#77766e]">
              Hometown
            </label>
            <select
              value={hometown}
              onChange={(e) => setHometown(e.target.value)}
              className="mt-2 w-full bg-[#f8f7f3] border border-[#e9e6de] rounded-xl px-4 py-3.5 outline-none focus:border-[#82977b]"
            >
              <option>Brooklyn</option>
              <option>Chicago</option>
              <option>London</option>
              <option>Mumbai</option>
              <option>São Paulo</option>
              <option>Tokyo</option>
              <option>A small town</option>
            </select>
            <button
              onClick={startLife}
              className="mt-8 w-full rounded-xl bg-[#29392b] hover:bg-[#3a4b3c] text-white py-4 font-medium flex items-center justify-center gap-2 transition"
            >
              Begin your story <ArrowRight size={17} />
            </button>
            <button
              onClick={continueLife}
              className="mt-3 w-full rounded-xl border border-[#e9e6de] hover:bg-[#f8f7f3] py-3.5 font-medium text-sm"
            >
              Continue your last life
            </button>
            <p className="mt-5 text-center text-[11px] text-[#a09e94]">
              A thoughtful, text-driven life sim. Every life is different.
            </p>
          </div>
        </section>
      </main>
    );

  const tabs = [
    { id: "life" as const, label: "Life", icon: Sparkles },
    { id: "people" as const, label: "People", icon: Heart },
    { id: "work" as const, label: "Work & money", icon: BriefcaseBusiness },
    { id: "legacy" as const, label: "Goals & legacy", icon: BookOpen },
  ];
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#25251f] px-4 py-5 md:px-8 md:py-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#29392b] text-white grid place-items-center text-xl">
              ✳
            </div>
            <div>
              <div className="font-semibold tracking-tight">SecondLife</div>
              <div className="text-[11px] text-[#8a897f]">A life, one year at a time</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportSave}
              className="text-xs border border-[#e8e3d9] rounded-lg px-3 py-2"
            >
              Export save
            </button>
            <label className="text-xs border border-[#e8e3d9] rounded-lg px-3 py-2 cursor-pointer">
              Import
              <input
                type="file"
                accept="application/json,.json"
                className="sr-only"
                onChange={(event) => importSave(event.target.files?.[0])}
              />
            </label>
            <button
              onClick={resetLife}
              className="text-xs text-[#8a897f] hover:text-[#29392b] flex items-center gap-1.5"
            >
              <RotateCcw size={13} /> Start over
            </button>
          </div>
        </header>
        <div className="grid lg:grid-cols-[1fr_320px] gap-5 items-start">
          <section className="space-y-5">
            <div className="bg-white border border-[#e8e3d9] rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[.18em] text-[#8a897f]">
                    {life.hometown} · Age {life.age}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-semibold tracking-[-.04em] mt-2">
                    {life.name}
                  </h1>
                  <div className="text-sm text-[#77766e] mt-1">
                    {life.career} <span className="mx-1">·</span> {life.partner}
                  </div>
                </div>
                <div className="text-4xl">
                  {life.age < 13 ? "🪁" : life.age < 20 ? "🌱" : life.age < 60 ? "☀️" : "🍂"}
                </div>
              </div>
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-5 gap-x-5 gap-y-4">
                {statMeta.map((s) => (
                  <div key={s.key}>
                    <div className="flex justify-between text-[11px] text-[#77766e] mb-1.5">
                      <span>{s.label}</span>
                      <span>{life.stats[s.key]}</span>
                    </div>
                    <div className="h-1.5 bg-[#f0eee8] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${s.color} rounded-full transition-all duration-500`}
                        style={{ width: `${life.stats[s.key]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-[#f0eee8]">
                <div className="text-[10px] uppercase tracking-[.18em] text-[#96948a] mb-3">
                  Life needs · actions help keep these in balance
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {(
                    [
                      { key: "rest", label: "Rest" },
                      { key: "belonging", label: "Belonging" },
                      { key: "mastery", label: "Mastery" },
                      { key: "autonomy", label: "Autonomy" },
                      { key: "security", label: "Security" },
                      { key: "purpose", label: "Purpose" },
                    ] as const
                  ).map(({ key, label }) => (
                    <div key={key}>
                      <div className="flex justify-between text-[10px] text-[#77766e] mb-1">
                        <span>{label}</span>
                        <span>{life.needs[key]}</span>
                      </div>
                      <div className="h-1 bg-[#f0eee8] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${life.needs[key] < 20 ? "bg-rose-400" : "bg-[#9aac91]"}`}
                          style={{ width: `${life.needs[key]}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-[10px] text-[#96948a]">
                  {life.hobbies.length
                    ? `Hobbies: ${life.hobbies.map((hobby) => `${hobby} ${life.hobbyLevels[hobby] ?? 1}/10`).join(" · ")}`
                    : "Try making, exploring, or joining in to discover what restores you."}
                </div>
              </div>
              <div className="mt-7 pt-5 border-t border-[#f0eee8]">
                <div className="flex justify-between text-[11px] text-[#96948a] mb-2">
                  <span>YOUR LIFE SO FAR</span>
                  <span>AGE {life.age} / 100</span>
                </div>
                <div className="h-1 bg-[#f0eee8] rounded-full">
                  <div
                    className="h-full bg-[#82977b] rounded-full transition-all"
                    style={{ width: `${ageProgress}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#e8e3d9] rounded-2xl overflow-hidden shadow-sm">
              <div className="flex border-b border-[#f0eee8] px-3">
                {tabs.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`px-4 py-3.5 text-xs flex items-center gap-2 border-b-2 transition ${tab === id ? "border-[#82977b] text-[#29392b] font-semibold" : "border-transparent text-[#929087] hover:text-[#55554e]"}`}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>
              <div className="p-5 md:p-7 min-h-[270px]">
                {tab === "life" && (
                  <>
                    {eventAvailable ? (
                      <div className="animate-[fade_.3s_ease-out]">
                        <div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">
                          {currentEvent.category} · Your year · choose a path
                        </div>
                        <h2 className="text-2xl font-semibold tracking-tight mt-2">
                          {currentEvent.title}
                        </h2>
                        <p className="mt-3 text-sm text-[#77766e] leading-relaxed max-w-xl">
                          {currentEvent.body}
                        </p>
                        <div className="grid sm:grid-cols-3 gap-2.5 mt-6">
                          {currentEvent.choices.map((choice, index) => (
                            <button
                              key={choice.label}
                              onClick={() => applyChoice(choice)}
                              className="text-left p-4 rounded-xl border border-[#e9e6de] hover:border-[#82977b] hover:bg-[#f8faf6] transition group"
                            >
                              <div className="text-[10px] text-[#aaa89e] mb-2">0{index + 1}</div>
                              <div className="text-sm font-medium group-hover:text-[#52694f]">
                                {choice.label}
                              </div>
                              <div className="text-[11px] text-[#72866d] mt-2 leading-relaxed">
                                {effectPreview(choice.effects).join(" · ") ||
                                  "The moment will shape your story."}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : life.gameOver ? (
                      <div className="text-center py-8">
                        <div className="text-3xl">✳</div>
                        <h2 className="text-2xl font-semibold mt-3">A life fully lived.</h2>
                        <p className="text-sm text-[#77766e] mt-2">
                          {life.name} lived to {life.age}. Their story is yours to remember.
                        </p>
                        <button
                          onClick={resetLife}
                          className="mt-5 rounded-lg bg-[#29392b] text-white px-5 py-2.5 text-sm"
                        >
                          Begin another life
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">
                          Your journal
                        </div>
                        <h2 className="text-xl font-semibold mt-2">
                          The years are yours to shape.
                        </h2>
                        <p className="text-sm text-[#77766e] mt-2">
                          Each year brings a new story and a real decision. Make your choice, then
                          spend up to two actions before moving on.
                        </p>
                        <div className="flex items-center justify-between mt-5 mb-2">
                          <span className="text-[10px] font-semibold tracking-wide text-[#82977b] uppercase">
                            Your actions
                          </span>
                          <span className="text-[10px] text-[#96948a]">
                            {actionsLeft} of 2 left this year
                          </span>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {annualActions.map(({ id, label, description, minAge }) => {
                            const Icon = actionIcons[id];
                            const ageLocked = life.age < minAge;
                            const disabled = ageLocked || actionsLeft === 0;
                            return (
                              <button
                                key={id}
                                disabled={disabled}
                                onClick={() =>
                                  doAction(id, id === "create" ? hobbyFocus : undefined)
                                }
                                className="flex items-center gap-3 rounded-xl border border-[#efede6] hover:border-[#c8d2c2] hover:bg-[#fafbf8] disabled:opacity-45 disabled:cursor-not-allowed px-4 py-3 text-left transition"
                              >
                                <span className="w-8 h-8 rounded-lg bg-[#f1f4ee] text-[#72866d] grid place-items-center">
                                  <Icon size={15} />
                                </span>
                                <span>
                                  <span className="block text-xs font-semibold">{label}</span>
                                  <span className="block text-[10px] text-[#99978d] mt-0.5">
                                    {ageLocked ? `Available from age ${minAge}` : description}
                                  </span>
                                </span>
                                <ArrowRight size={13} className="ml-auto text-[#b7b5aa]" />
                              </button>
                            );
                          })}
                        </div>
                        {life.age >= 4 && (
                          <label className="mt-3 flex items-center gap-3 text-xs text-[#77766e]">
                            Choose a creative focus{" "}
                            <select
                              value={hobbyFocus}
                              onChange={(event) => setHobbyFocus(event.target.value)}
                              className="rounded-lg border border-[#e8e3d9] bg-white px-3 py-2"
                            >
                              {hobbyChoices.map((hobby) => (
                                <option key={hobby}>{hobby}</option>
                              ))}
                            </select>
                            {life.hobbyLevels[hobbyFocus] ? (
                              <span>Practice level {life.hobbyLevels[hobbyFocus]}/10</span>
                            ) : (
                              <span>New path</span>
                            )}
                          </label>
                        )}
                        <button
                          onClick={ageUp}
                          className="mt-5 w-full rounded-xl bg-[#29392b] hover:bg-[#3a4b3c] text-white py-3.5 text-sm font-medium flex justify-center items-center gap-2 transition"
                        >
                          Age up to {life.age + 1} <ArrowRight size={15} />
                        </button>
                      </div>
                    )}
                    {notice && (
                      <div className="mt-4 rounded-lg bg-[#f1f4ee] text-[#586653] px-4 py-3 text-xs leading-relaxed">
                        {notice}
                      </div>
                    )}
                  </>
                )}
                {tab === "people" && (
                  <div>
                    <div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">
                      Your people
                    </div>
                    <h2 className="text-xl font-semibold mt-2">Relationships grow with you.</h2>
                    <p className="text-sm text-[#77766e] mt-2">
                      Friendship, family, and romance can become part of your story. The people you
                      show up for remember.
                    </p>
                    <div className="mt-5 space-y-2">
                      {life.relationships.map((person) => (
                        <div
                          key={person.id}
                          className="rounded-xl bg-[#f8f7f3] p-4 flex items-center justify-between"
                        >
                          <div>
                            <div className="text-sm font-medium">
                              {person.name}{" "}
                              <span className="text-xs font-normal text-[#96948a]">
                                · {person.role}
                              </span>
                            </div>
                            <div className="text-xs text-[#96948a]">
                              {person.status} · trust {person.trust} · {person.sharedMoments} shared
                              moments
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-sm tabular-nums">{person.affinity}/100</div>
                            <button
                              onClick={() => talkTo(person.id, "check-in")}
                              disabled={actionsLeft === 0 || !!currentEvent}
                              className="text-[10px] rounded-md border px-2 py-1 disabled:opacity-40"
                            >
                              Check in
                            </button>
                            <button
                              onClick={() =>
                                talkTo(
                                  person.id,
                                  person.status === "strained" || person.status === "distant"
                                    ? "repair"
                                    : "honest-talk",
                                )
                              }
                              disabled={actionsLeft === 0 || !!currentEvent}
                              className="text-[10px] rounded-md border px-2 py-1 disabled:opacity-40"
                            >
                              {person.status === "strained" || person.status === "distant"
                                ? "Repair"
                                : "Talk honestly"}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    {life.dependents.length > 0 && (
                      <div className="mt-5">
                        <h3 className="text-sm font-semibold">Growing alongside you</h3>
                        <div className="mt-2 grid sm:grid-cols-2 gap-2">
                          {life.dependents.map((child) => (
                            <div key={child.id} className="rounded-xl border border-[#e8e3d9] p-3">
                              <div className="text-sm font-medium">
                                {child.name} · age {child.age} · {child.stage}
                              </div>
                              <div className="text-[10px] text-[#96948a] mt-1">
                                Care {child.care} · connection {child.connection} · independence{" "}
                                {child.independence} · school engagement {child.schoolEngagement}
                              </div>
                              <div className="text-[10px] text-[#72866d] mt-1">
                                Curious about {child.interest}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="mt-4 text-sm">Current romance: {life.partner}</div>
                    <p className="text-[11px] text-[#aaa89e] mt-3">
                      Romance is adult-only, non-explicit, and consent-forward. Relationships evolve
                      over time; uninvested bonds may drift.
                    </p>
                  </div>
                )}
                {tab === "work" && (
                  <div>
                    <div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">
                      Work & money
                    </div>
                    <h2 className="text-xl font-semibold mt-2">A life is more than a paycheck.</h2>
                    <div className="mt-5 grid sm:grid-cols-2 gap-3">
                      <div className="rounded-xl bg-[#f8f7f3] p-4">
                        <div className="text-[11px] text-[#96948a] flex items-center gap-1.5">
                          <BriefcaseBusiness size={13} /> CAREER
                        </div>
                        <div className="mt-2 font-medium text-sm">{life.career}</div>
                        <div className="text-[11px] text-[#96948a] mt-1">{life.education}</div>
                      </div>
                      <div className="rounded-xl bg-[#f8f7f3] p-4">
                        <div className="text-[11px] text-[#96948a] flex items-center gap-1.5">
                          <Wallet size={13} /> SAVINGS
                        </div>
                        <div className="mt-2 font-medium text-sm">{moneyLabel(life.money)}</div>
                        <div className="text-[11px] text-[#96948a] mt-1">
                          Reputation {life.reputation} · Debt {moneyLabel(life.debt)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#f8f7f3] p-4 sm:col-span-2">
                        <div className="text-[11px] text-[#96948a] flex items-center gap-1.5">
                          <House size={13} /> HOME
                        </div>
                        <div className="mt-2 font-medium text-sm">
                          {life.home} · {life.hometown}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#f8f7f3] p-4">
                        <div className="text-[11px] text-[#96948a]">WELLBEING</div>
                        <div className="mt-2 font-medium text-sm">Stress {life.stress} / 100</div>
                        <div className="text-[11px] text-[#96948a] mt-1">
                          Lower stress supports long-term health.
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#f8f7f3] p-4 sm:col-span-2">
                        <div className="text-[11px] text-[#96948a]">SKILLS & TRAITS</div>
                        <div className="mt-2 text-sm">
                          {[...life.skills, ...life.traits].slice(-8).join(" · ") ||
                            "Your story is still shaping these."}
                        </div>
                      </div>
                    </div>
                    <section className="mt-5">
                      <div className="flex items-baseline justify-between">
                        <h3 className="text-sm font-semibold">Career board</h3>
                        <span className="text-[10px] text-[#96948a]">
                          Offers require real qualifications and use one annual action.
                        </span>
                      </div>
                      <div className="mt-3 grid sm:grid-cols-2 gap-2">
                        {careerPaths.map((job) => {
                          const missing = [
                            life.grades < job.minimumGrade ? `grades ${job.minimumGrade}+` : "",
                            job.education === "college" && !life.education.includes("University")
                              ? "college qualification"
                              : "",
                            job.requiredSkill && !life.skills.includes(job.requiredSkill)
                              ? job.requiredSkill
                              : "",
                          ].filter(Boolean);
                          const eligible =
                            life.age >= 18 &&
                            actionsLeft > 0 &&
                            !currentEvent &&
                            missing.length === 0;
                          return (
                            <div key={job.id} className="rounded-xl border border-[#e8e3d9] p-3">
                              <div className="flex justify-between gap-2">
                                <div>
                                  <div className="text-xs font-semibold">{job.title}</div>
                                  <div className="text-[10px] text-[#96948a]">
                                    {job.field} · {moneyLabel(job.annualPay)}/yr
                                  </div>
                                </div>
                                <button
                                  onClick={() => applyCareer(job.id)}
                                  disabled={!eligible}
                                  className="self-start text-[10px] rounded-md bg-[#29392b] text-white px-2 py-1 disabled:opacity-30"
                                >
                                  Apply
                                </button>
                              </div>
                              <p className="mt-2 text-[10px] text-[#77766e]">{job.description}</p>
                              <div className="mt-1 text-[10px] text-[#96948a]">
                                {life.age < 18
                                  ? "Available from 18"
                                  : missing.length
                                    ? `Build: ${missing.join(" · ")}`
                                    : eligible
                                      ? "You meet the requirements"
                                      : "Resolve the event or use an open action first"}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </div>
                )}
                {tab === "legacy" && (
                  <div>
                    <div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">
                      Purpose & continuity
                    </div>
                    <h2 className="text-xl font-semibold mt-2">
                      Generation {life.legacy.generation}
                      {life.legacy.predecessor
                        ? ` · child of ${life.legacy.predecessor}`
                        : " · founding life"}
                    </h2>
                    <p className="text-sm text-[#77766e] mt-2">
                      Stories and learned skills can travel forward. No single score defines a life.
                    </p>
                    <div className="mt-5 space-y-3">
                      {life.goals.map((goal) => (
                        <div key={goal.id} className="rounded-xl bg-[#f8f7f3] p-4">
                          <div className="flex justify-between text-sm font-medium">
                            <span>{goal.title}</span>
                            <span>
                              {goal.progress}/{goal.target}
                              {goal.complete ? " · complete" : ""}
                            </span>
                          </div>
                          <p className="text-xs text-[#96948a] mt-1">{goal.description}</p>
                          <div className="mt-3 h-1.5 bg-white rounded-full">
                            <div
                              className="h-full bg-[#82977b] rounded-full"
                              style={{ width: `${(goal.progress / goal.target) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 rounded-xl border border-[#e8e3d9] p-4 text-xs text-[#77766e]">
                      {life.legacy.yearsLived} years · {life.skills.length} skills carried ·{" "}
                      {life.legacy.familyStories.length} remembered stories
                    </div>
                    {life.gameOver && life.dependents.some((child) => child.age >= 18) && (
                      <button
                        onClick={nextGeneration}
                        className="mt-4 rounded-lg bg-[#29392b] text-white px-5 py-3 text-sm"
                      >
                        Continue as the next generation
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="bg-white border border-[#e8e3d9] rounded-2xl p-5 shadow-sm">
              <div className="text-[10px] uppercase tracking-[.2em] text-[#a09e94] font-bold">
                Moments along the way
              </div>
              <div className="mt-3 space-y-3 max-h-52 overflow-y-auto pr-1">
                {life.log
                  .slice(-5)
                  .reverse()
                  .map((entry, i) => (
                    <div
                      key={`${entry}-${i}`}
                      className="flex gap-3 text-xs text-[#77766e] leading-relaxed"
                    >
                      <span className="text-[#82977b] mt-0.5">✳</span>
                      <span>{entry}</span>
                    </div>
                  ))}
              </div>
            </div>
          </section>
          <aside className="space-y-4">
            <div className="bg-[#29392b] text-white rounded-2xl p-5">
              <div className="text-[10px] uppercase tracking-[.2em] text-[#bdcbb9]">
                A thought to carry
              </div>
              <p className="mt-3 text-lg leading-snug font-medium">
                “You don’t have to have it all figured out to take the next step.”
              </p>
              <div className="mt-4 text-[10px] text-[#a4b59f]">SECONDLIFE · FIELD NOTES</div>
            </div>
            <div className="bg-white border border-[#e8e3d9] rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Sparkles size={14} className="text-[#82977b]" /> YOUR STORY
              </div>
              <div className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#96948a]">Chapter</span>
                  <span className="font-medium">
                    {life.age < 13
                      ? "Childhood"
                      : life.age < 20
                        ? "Coming of age"
                        : life.age < 40
                          ? "Early adulthood"
                          : life.age < 60
                            ? "Middle years"
                            : "Later life"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#96948a]">Years lived</span>
                  <span className="font-medium">{life.age}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#96948a]">Choices made</span>
                  <span className="font-medium">{life.log.length - 1}</span>
                </div>
              </div>
            </div>
            <div className="text-[10px] text-[#aaa89e] leading-relaxed px-1">
              A work in progress. Your save lives in this browser. Choices shape the story; there
              are many paths still to come.
            </div>
          </aside>
        </div>
        <footer className="max-w-6xl mx-auto mt-7 text-center text-[10px] tracking-wide text-[#aaa89e]">
          SECONDLIFE · YOUR LIFE, YOUR CHOICES
        </footer>
      </div>
      <style jsx global>{`
        @keyframes fade {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
