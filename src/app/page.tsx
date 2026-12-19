"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, BriefcaseBusiness, Heart, House, RotateCcw, Sparkles, Stethoscope, Wallet } from "lucide-react";

type Stats = { health: number; happiness: number; smarts: number; looks: number; confidence: number };
type Choice = { label: string; result: string; effects: Partial<Stats> & { money?: number; reputation?: number }; next?: string };
type EventCard = { id: string; age: number; category: string; title: string; body: string; choices: Choice[] };
type Life = { name: string; hometown: string; age: number; stats: Stats; money: number; career: string; education: string; partner: string; children: number; reputation: number; log: string[]; eventIndex: number; actionsUsed: number; gameOver: boolean };

const initialStats: Stats = { health: 78, happiness: 65, smarts: 52, looks: 50, confidence: 48 };
const eventDeck: EventCard[] = [
  { id: "school-fair", age: 7, category: "Growing up", title: "The science fair", body: "Your class is building projects for the school science fair. You have a week to make something worth showing.", choices: [{ label: "Build a volcano with Dad", result: "The volcano erupts right on cue. You and Dad laugh all the way home.", effects: { happiness: 9, smarts: 4 } }, { label: "Make a solar system model", result: "You spend the week learning the names of every planet. Your model wins an honorable mention.", effects: { smarts: 10, confidence: 3 } }, { label: "Skip it and play outside", result: "The afternoon is yours. The fair happens without you, and that's fine.", effects: { happiness: 7, health: 3 } }] },
  { id: "new-friend", age: 10, category: "People", title: "A new kid at school", body: "A new student, Jamie, sits alone at lunch. Your friends are saving you a seat across the room.", choices: [{ label: "Invite Jamie over", result: "You make room at the table. Jamie becomes the friend who always tells you the truth.", effects: { happiness: 8, confidence: 5 }, next: "Jamie is your oldest friend." }, { label: "Stick with your usual crew", result: "Lunch goes as usual. You wonder later if Jamie found someone to sit with.", effects: { happiness: 2 } }, { label: "Sit with Jamie instead", result: "You discover you both love terrible puns. A real friendship starts.", effects: { happiness: 10, confidence: 4 }, next: "Jamie is your oldest friend." }] },
  { id: "teen-choice", age: 15, category: "Growing up", title: "The summer question", body: "Your summer is wide open. Your aunt offers you a few shifts at her neighborhood bakery; your friends have other plans.", choices: [{ label: "Take the bakery job", result: "The early mornings are rough, but you learn how to talk to customers and save your first paycheck.", effects: { smarts: 4, confidence: 5, money: 650 } }, { label: "Spend the summer with friends", result: "Long evenings, cheap snacks, and stories you will still be telling years from now.", effects: { happiness: 12, confidence: 3 } }, { label: "Try out for the school team", result: "Practice takes over your summer. You make the team and find out you are tougher than you thought.", effects: { health: 8, confidence: 8 } }] },
  { id: "exam", age: 18, category: "The next chapter", title: "Results day", body: "Your exam results arrive. The next step is yours to choose: take a chance on college, start earning, or figure it out as you go.", choices: [{ label: "Enroll in university", result: "You move into a tiny dorm room with a big plan. The bills are real, but so is the possibility.", effects: { smarts: 9, happiness: 4, money: -1200 }, next: "You are studying at university." }, { label: "Start working full-time", result: "Your first real job gives you independence and a reason to set an alarm.", effects: { confidence: 6, money: 1500 }, next: "You started your working life." }, { label: "Take a gap year", result: "You pick up short jobs and travel close to home. For the first time, your schedule is yours.", effects: { happiness: 10, confidence: 4, money: 350 }, next: "You took a year to explore." }] },
  { id: "first-love", age: 20, category: "Relationships", title: "A spark", body: "At a friend's get-together, you meet Alex. Conversation comes easily. They ask if you would like to get coffee sometime.", choices: [{ label: "Say yes to a date", result: "Coffee turns into a long walk. You agree to see each other again, and keep taking things at a pace that feels right.", effects: { happiness: 12, confidence: 4 }, next: "You are dating Alex." }, { label: "Offer to be friends", result: "You trade numbers and keep it friendly. There is no rush to make it something else.", effects: { happiness: 5, confidence: 3 }, next: "Alex became a new friend." }, { label: "Politely decline", result: "You thank them for asking and head home. A quiet night in sounds good.", effects: { happiness: 2 } }] },
  { id: "career-pivot", age: 25, category: "Work & purpose", title: "A door opens", body: "A former classmate tells you about an opening at a small company doing work you actually care about. It pays less, but the team seems great.", choices: [{ label: "Take the leap", result: "The first months are chaotic. Then you realize you are learning more than you have in years.", effects: { happiness: 10, smarts: 5, money: -500 }, next: "You are building a career you believe in." }, { label: "Stay with the steady job", result: "You choose the security you have earned. There is pride in knowing where you stand.", effects: { happiness: 3, money: 900 }, next: "You stayed on your current career path." }, { label: "Ask for better terms", result: "You make your case calmly. They cannot match the salary, but offer a flexible schedule and training.", effects: { confidence: 8, money: 300 }, next: "You negotiated a better deal." }] },
  { id: "home", age: 30, category: "Money & home", title: "Where do you want to land?", body: "You have been in the same rental for years. A friend mentions a small place for sale nearby. It is not perfect, but it could be yours.", choices: [{ label: "Save for a down payment", result: "You tighten your budget and start building toward a place of your own.", effects: { happiness: 5, money: -1200 }, next: "You started saving for a home." }, { label: "Stay flexible and rent", result: "You decide not to tie yourself down. Your savings stay yours, and so does your freedom.", effects: { happiness: 7, money: 500 }, next: "You chose the flexibility of renting." }, { label: "Move somewhere new", result: "A new neighborhood gives you a fresh routine and people you have not met yet.", effects: { happiness: 10, confidence: 5, money: -400 }, next: "You moved to a new neighborhood." }] },
  { id: "midlife", age: 40, category: "A turning point", title: "The life you built", body: "On a quiet evening, you look back at the choices that brought you here. A younger relative asks what you wish you had done differently.", choices: [{ label: "Make time for people", result: "You start showing up more: calls, dinners, ordinary afternoons. The connections deepen.", effects: { happiness: 12, confidence: 4 }, next: "You made more room for the people you love." }, { label: "Try something completely new", result: "You sign up for a class you have always put off. Being a beginner feels strangely freeing.", effects: { smarts: 8, happiness: 8 }, next: "You discovered a new passion." }, { label: "Keep building what works", result: "You appreciate the stability you have made and decide to invest in it.", effects: { happiness: 6, money: 1400 }, next: "You recommitted to the life you built." }] },
  { id: "later-life", age: 60, category: "Looking back", title: "A different kind of ambition", body: "You have more perspective now, and a little more time. What do you want the coming years to hold?", choices: [{ label: "Mentor someone", result: "You share what you know without expecting anything back. Their excitement reminds you of your own beginnings.", effects: { happiness: 10, reputation: 8 }, next: "You became a mentor." }, { label: "See more of the world", result: "You plan a trip you have talked about for years. The world is still full of firsts.", effects: { happiness: 12, money: -800 }, next: "You finally took that long-postponed trip." }, { label: "Get closer to home", result: "You spend more time with family, old friends, and the places that hold your memories.", effects: { happiness: 9, health: 3 }, next: "You reconnected with home." }] },
];

const clamp = (n: number) => Math.max(0, Math.min(100, n));
const moneyLabel = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
function makeLife(name: string, hometown: string): Life {
  return { name: name.trim() || "Sam", hometown, age: 0, stats: { ...initialStats }, money: 0, career: "No career yet", education: "Not started", partner: "Single", children: 0, reputation: 0, log: [`${name.trim() || "Sam"} was born in ${hometown}. A whole life is waiting to happen.`], eventIndex: 0, actionsUsed: 0, gameOver: false };
}

const statMeta: { key: keyof Stats; label: string; color: string }[] = [
  { key: "health", label: "Health", color: "bg-emerald-400" }, { key: "happiness", label: "Happiness", color: "bg-amber-300" }, { key: "smarts", label: "Smarts", color: "bg-sky-400" }, { key: "looks", label: "Looks", color: "bg-pink-400" }, { key: "confidence", label: "Confidence", color: "bg-violet-400" },
];

export default function Home() {
  const [life, setLife] = useState<Life | null>(null);
  const [name, setName] = useState("");
  const [hometown, setHometown] = useState("Brooklyn");
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState<"life" | "people" | "work">("life");
  useEffect(() => {
    if (life) localStorage.setItem("second-story-save", JSON.stringify(life));
  }, [life]);

  const currentEvent = useMemo(() => life && !life.gameOver ? eventDeck[life.eventIndex] : undefined, [life]);
  const eventAvailable = !!currentEvent && life?.age === currentEvent.age;
  const ageProgress = life ? Math.min(100, (life.age / 80) * 100) : 0;

  function startLife() { const next = makeLife(name, hometown); setLife(next); setNotice(""); }
  function continueLife() {
    const saved = localStorage.getItem("second-story-save");
    if (saved) { try { setLife(JSON.parse(saved) as Life); } catch { localStorage.removeItem("second-story-save"); } }
  }
  function resetLife() { localStorage.removeItem("second-story-save"); setLife(null); setNotice(""); }

  function applyChoice(choice: Choice) {
    if (!life || !currentEvent) return;
    const updatedStats = { ...life.stats };
    for (const key of statMeta.map((s) => s.key)) {
      const value = choice.effects[key];
      if (typeof value === "number") updatedStats[key] = clamp(updatedStats[key] + value);
    }
    const changes = [choice.result];
    if (choice.next) changes.push(choice.next);
    setLife({ ...life, stats: updatedStats, money: Math.max(0, life.money + (choice.effects.money || 0)), reputation: clamp(life.reputation + (choice.effects.reputation || 0)), log: [...life.log, ...changes], eventIndex: life.eventIndex + 1 });
    setNotice(choice.result);
  }

  function doAction(action: "study" | "work" | "connect" | "care") {
    if (!life) return;
    if (life.actionsUsed >= 2) { setNotice("You have done enough for this year. Age up when you are ready for what comes next."); return; }
    if (action === "study" && life.age >= 22) { setNotice("Your formal school days are behind you. You can still learn new things as you age."); return; }
    if (action === "work" && life.age < 16) { setNotice("You are too young for a job right now. Enjoy being a kid."); return; }
    const data = {
      study: { message: "You put in an honest hour of study. It will open doors later.", effects: { smarts: 5, happiness: -2 } as Partial<Stats>, money: 0 },
      work: { message: life.age < 18 ? "You pick up a few shifts and save your pay." : "You put in a focused day at work. Your effort is noticed.", effects: { confidence: 3, happiness: -2 } as Partial<Stats>, money: life.age < 18 ? 120 : 450 },
      connect: { message: "You reach out to someone you care about. A small check-in makes the day brighter.", effects: { happiness: 6, confidence: 2 } as Partial<Stats>, money: 0 },
      care: { message: "You take a walk, drink some water, and give yourself a little breathing room.", effects: { health: 5, happiness: 3 } as Partial<Stats>, money: 0 },
    }[action];
    const stats = { ...life.stats };
    for (const [key, value] of Object.entries(data.effects) as [keyof Stats, number][]) stats[key] = clamp(stats[key] + value);
    setLife({ ...life, stats, money: life.money + data.money, actionsUsed: life.actionsUsed + 1, log: [...life.log, data.message] });
    setNotice(data.message);
  }

  function ageUp() {
    if (!life || life.gameOver) return;
    if (eventAvailable) { setNotice("Choose how you want to handle this year's big moment first."); return; }
    const nextAge = life.age + 1;
    const nextStats = { ...life.stats, health: clamp(life.stats.health - (nextAge > 50 ? 2 : 1)), happiness: clamp(life.stats.happiness + (life.stats.happiness < 35 ? 2 : 0)) };
    const updates: Partial<Life> = { age: nextAge, stats: nextStats, actionsUsed: 0, log: [...life.log, `You turned ${nextAge}. Another year, another chance to choose.`] };
    if (nextAge >= 18 && life.education === "Not started") updates.education = "High school graduate";
    if (nextAge >= 80 || nextStats.health <= 0) {
      updates.gameOver = true;
      updates.log = [...(updates.log || life.log), `${life.name}'s story came to an end at age ${nextAge}. The choices you made became the life you lived.`];
    }
    setLife({ ...life, ...updates });
    setNotice(nextAge % 5 === 0 ? `You turned ${nextAge}. Take a moment to check in with yourself.` : "");
  }

  if (!life) return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#25251f] flex items-center justify-center px-5 py-12">
      <section className="w-full max-w-5xl grid md:grid-cols-[1.05fr_.95fr] bg-white rounded-[28px] overflow-hidden shadow-[0_24px_80px_rgba(37,37,31,.1)] border border-[#e8e3d9]">
        <div className="p-9 md:p-14 flex flex-col justify-between min-h-[540px] bg-[#e9f0e7] relative overflow-hidden">
          <div className="absolute -right-28 -top-28 w-80 h-80 rounded-full border-[1px] border-[#8fa58b]/30"/><div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-[#8fa58b]/30"/>
          <div className="relative"><div className="text-xs tracking-[.25em] uppercase text-[#667a62] font-semibold">An original life simulator</div><div className="mt-20 text-7xl">✳</div><h1 className="mt-6 text-5xl md:text-6xl font-semibold tracking-[-.06em] leading-[.98]">Second<br/>Story<span className="text-[#82977b]">.</span></h1><p className="mt-6 max-w-sm text-[#586653] leading-relaxed">A life is not a checklist. It is a thousand small turns, a few big ones, and the people who stay with you.</p></div>
          <div className="relative flex gap-3 text-xs text-[#667a62]"><span>YOUR CHOICES MATTER</span><span>·</span><span>NO WRONG WAY TO LIVE</span></div>
        </div>
        <div className="p-8 md:p-14 flex flex-col justify-center">
          <div className="text-sm text-[#8a897f]">A new life begins</div><h2 className="mt-2 text-3xl font-semibold tracking-tight">Who are we meeting?</h2><p className="mt-3 text-sm text-[#77766e] leading-relaxed">Start with a name and a place. The rest will unfold one year at a time.</p>
          <label className="mt-8 text-xs font-semibold uppercase tracking-wider text-[#77766e]">Name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Sam Rivera" className="mt-2 w-full bg-[#f8f7f3] border border-[#e9e6de] rounded-xl px-4 py-3.5 outline-none focus:border-[#82977b]" maxLength={28}/>
          <label className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#77766e]">Hometown</label><select value={hometown} onChange={(e) => setHometown(e.target.value)} className="mt-2 w-full bg-[#f8f7f3] border border-[#e9e6de] rounded-xl px-4 py-3.5 outline-none focus:border-[#82977b]"><option>Brooklyn</option><option>Chicago</option><option>London</option><option>Mumbai</option><option>São Paulo</option><option>Tokyo</option><option>A small town</option></select>
          <button onClick={startLife} className="mt-8 w-full rounded-xl bg-[#29392b] hover:bg-[#3a4b3c] text-white py-4 font-medium flex items-center justify-center gap-2 transition">Begin your story <ArrowRight size={17}/></button>
          <button onClick={continueLife} className="mt-3 w-full rounded-xl border border-[#e9e6de] hover:bg-[#f8f7f3] py-3.5 font-medium text-sm">Continue your last life</button>
          <p className="mt-5 text-center text-[11px] text-[#a09e94]">A thoughtful, text-driven life sim. Every life is different.</p>
        </div>
      </section>
    </main>
  );

  const tabs = [{ id: "life" as const, label: "Life", icon: Sparkles }, { id: "people" as const, label: "People", icon: Heart }, { id: "work" as const, label: "Work & money", icon: BriefcaseBusiness }];
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#25251f] px-4 py-5 md:px-8 md:py-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#29392b] text-white grid place-items-center text-xl">✳</div><div><div className="font-semibold tracking-tight">Second Story</div><div className="text-[11px] text-[#8a897f]">A life, one year at a time</div></div></div><button onClick={resetLife} className="text-xs text-[#8a897f] hover:text-[#29392b] flex items-center gap-1.5"><RotateCcw size={13}/> Start over</button></header>
        <div className="grid lg:grid-cols-[1fr_320px] gap-5 items-start">
          <section className="space-y-5">
            <div className="bg-white border border-[#e8e3d9] rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="flex items-start justify-between"><div><div className="text-xs uppercase tracking-[.18em] text-[#8a897f]">{life.hometown} · Age {life.age}</div><h1 className="text-3xl md:text-4xl font-semibold tracking-[-.04em] mt-2">{life.name}</h1><div className="text-sm text-[#77766e] mt-1">{life.career} <span className="mx-1">·</span> {life.partner}</div></div><div className="text-4xl">{life.age < 13 ? "🪁" : life.age < 20 ? "🌱" : life.age < 60 ? "☀️" : "🍂"}</div></div>
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-5 gap-x-5 gap-y-4">{statMeta.map((s) => <div key={s.key}><div className="flex justify-between text-[11px] text-[#77766e] mb-1.5"><span>{s.label}</span><span>{life.stats[s.key]}</span></div><div className="h-1.5 bg-[#f0eee8] rounded-full overflow-hidden"><div className={`h-full ${s.color} rounded-full transition-all duration-500`} style={{ width: `${life.stats[s.key]}%` }}/></div></div>)}</div>
              <div className="mt-7 pt-5 border-t border-[#f0eee8]"><div className="flex justify-between text-[11px] text-[#96948a] mb-2"><span>YOUR LIFE SO FAR</span><span>AGE {life.age} / 80</span></div><div className="h-1 bg-[#f0eee8] rounded-full"><div className="h-full bg-[#82977b] rounded-full transition-all" style={{ width: `${ageProgress}%` }}/></div></div>
            </div>
            <div className="bg-white border border-[#e8e3d9] rounded-2xl overflow-hidden shadow-sm"><div className="flex border-b border-[#f0eee8] px-3">{tabs.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setTab(id)} className={`px-4 py-3.5 text-xs flex items-center gap-2 border-b-2 transition ${tab === id ? "border-[#82977b] text-[#29392b] font-semibold" : "border-transparent text-[#929087] hover:text-[#55554e]"}`}><Icon size={14}/>{label}</button>)}</div>
              <div className="p-5 md:p-7 min-h-[270px]">{tab === "life" && <>
                {eventAvailable ? <div className="animate-[fade_.3s_ease-out]"><div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">{currentEvent.category} · A moment that matters</div><h2 className="text-2xl font-semibold tracking-tight mt-2">{currentEvent.title}</h2><p className="mt-3 text-sm text-[#77766e] leading-relaxed max-w-xl">{currentEvent.body}</p><div className="grid sm:grid-cols-3 gap-2.5 mt-6">{currentEvent.choices.map((choice, index) => <button key={choice.label} onClick={() => applyChoice(choice)} className="text-left p-4 rounded-xl border border-[#e9e6de] hover:border-[#82977b] hover:bg-[#f8faf6] transition group"><div className="text-[10px] text-[#aaa89e] mb-2">0{index + 1}</div><div className="text-sm font-medium group-hover:text-[#52694f]">{choice.label}</div><div className="text-[11px] text-[#96948a] mt-2 leading-relaxed">Make this choice</div></button>)}</div></div> : life.gameOver ? <div className="text-center py-8"><div className="text-3xl">✳</div><h2 className="text-2xl font-semibold mt-3">A life fully lived.</h2><p className="text-sm text-[#77766e] mt-2">{life.name} lived to {life.age}. Their story is yours to remember.</p><button onClick={resetLife} className="mt-5 rounded-lg bg-[#29392b] text-white px-5 py-2.5 text-sm">Begin another life</button></div> : <div><div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">Your journal</div><h2 className="text-xl font-semibold mt-2">The years are yours to shape.</h2><p className="text-sm text-[#77766e] mt-2">What you do in a year is up to you. You can take a few actions, then see what the next year brings.</p><div className="grid sm:grid-cols-2 gap-2 mt-5">{[{ id: "study" as const, title: "Study", desc: "Build your smarts", icon: BookOpen }, { id: "work" as const, title: "Work", desc: "Earn and grow", icon: Wallet }, { id: "connect" as const, title: "Reach out", desc: "Strengthen a bond", icon: Heart }, { id: "care" as const, title: "Take care", desc: "Look after yourself", icon: Stethoscope }].map(({ id, title, desc, icon: Icon }) => <button key={id} onClick={() => doAction(id)} className="flex items-center gap-3 rounded-xl border border-[#efede6] hover:border-[#c8d2c2] hover:bg-[#fafbf8] px-4 py-3 text-left transition"><span className="w-8 h-8 rounded-lg bg-[#f1f4ee] text-[#72866d] grid place-items-center"><Icon size={15}/></span><span><span className="block text-xs font-semibold">{title}</span><span className="block text-[10px] text-[#99978d] mt-0.5">{desc}</span></span><ArrowRight size={13} className="ml-auto text-[#b7b5aa]"/></button>)}</div><button onClick={ageUp} className="mt-5 w-full rounded-xl bg-[#29392b] hover:bg-[#3a4b3c] text-white py-3.5 text-sm font-medium flex justify-center items-center gap-2 transition">Age up to {life.age + 1} <ArrowRight size={15}/></button></div>}
                {notice && <div className="mt-4 rounded-lg bg-[#f1f4ee] text-[#586653] px-4 py-3 text-xs leading-relaxed">{notice}</div>}
              </>}{tab === "people" && <div><div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">Your people</div><h2 className="text-xl font-semibold mt-2">Relationships grow with you.</h2><p className="text-sm text-[#77766e] mt-2">Friendship, family, and romance can become part of your story. The people you show up for remember.</p><div className="mt-5 rounded-xl bg-[#f8f7f3] p-4 flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-[#e9f0e7] grid place-items-center">{life.partner === "Single" ? <Heart size={17} className="text-[#82977b]"/> : "🫶"}</div><div><div className="text-sm font-medium">{life.partner}</div><div className="text-xs text-[#96948a]">{life.partner === "Single" ? "Your story is still unfolding" : "A relationship in your life"}</div></div></div><p className="text-[11px] text-[#aaa89e] mt-4">Romance is only available to adult characters and is handled with non-explicit, consent-forward storytelling.</p></div>}{tab === "work" && <div><div className="text-[10px] uppercase tracking-[.2em] text-[#82977b] font-bold">Work & money</div><h2 className="text-xl font-semibold mt-2">A life is more than a paycheck.</h2><div className="mt-5 grid sm:grid-cols-2 gap-3"><div className="rounded-xl bg-[#f8f7f3] p-4"><div className="text-[11px] text-[#96948a] flex items-center gap-1.5"><BriefcaseBusiness size={13}/> CAREER</div><div className="mt-2 font-medium text-sm">{life.career}</div><div className="text-[11px] text-[#96948a] mt-1">{life.education}</div></div><div className="rounded-xl bg-[#f8f7f3] p-4"><div className="text-[11px] text-[#96948a] flex items-center gap-1.5"><Wallet size={13}/> SAVINGS</div><div className="mt-2 font-medium text-sm">{moneyLabel(life.money)}</div><div className="text-[11px] text-[#96948a] mt-1">Reputation {life.reputation} / 100</div></div><div className="rounded-xl bg-[#f8f7f3] p-4 sm:col-span-2"><div className="text-[11px] text-[#96948a] flex items-center gap-1.5"><House size={13}/> HOME</div><div className="mt-2 font-medium text-sm">Living in {life.hometown}</div></div></div></div>}</div>
            </div>
            <div className="bg-white border border-[#e8e3d9] rounded-2xl p-5 shadow-sm"><div className="text-[10px] uppercase tracking-[.2em] text-[#a09e94] font-bold">Moments along the way</div><div className="mt-3 space-y-3 max-h-52 overflow-y-auto pr-1">{life.log.slice(-5).reverse().map((entry, i) => <div key={`${entry}-${i}`} className="flex gap-3 text-xs text-[#77766e] leading-relaxed"><span className="text-[#82977b] mt-0.5">✳</span><span>{entry}</span></div>)}</div></div>
          </section>
          <aside className="space-y-4"><div className="bg-[#29392b] text-white rounded-2xl p-5"><div className="text-[10px] uppercase tracking-[.2em] text-[#bdcbb9]">A thought to carry</div><p className="mt-3 text-lg leading-snug font-medium">“You don’t have to have it all figured out to take the next step.”</p><div className="mt-4 text-[10px] text-[#a4b59f]">SECOND STORY · FIELD NOTES</div></div><div className="bg-white border border-[#e8e3d9] rounded-2xl p-5"><div className="flex items-center gap-2 text-xs font-semibold"><Sparkles size={14} className="text-[#82977b]"/> YOUR STORY</div><div className="mt-4 space-y-3 text-xs"><div className="flex justify-between"><span className="text-[#96948a]">Chapter</span><span className="font-medium">{life.age < 13 ? "Childhood" : life.age < 20 ? "Coming of age" : life.age < 40 ? "Early adulthood" : life.age < 60 ? "Middle years" : "Later life"}</span></div><div className="flex justify-between"><span className="text-[#96948a]">Years lived</span><span className="font-medium">{life.age}</span></div><div className="flex justify-between"><span className="text-[#96948a]">Choices made</span><span className="font-medium">{life.log.length - 1}</span></div></div></div><div className="text-[10px] text-[#aaa89e] leading-relaxed px-1">A work in progress. Your save lives in this browser. Choices shape the story; there are many paths still to come.</div></aside>
        </div>
        <footer className="max-w-6xl mx-auto mt-7 text-center text-[10px] tracking-wide text-[#aaa89e]">SECOND STORY · YOUR LIFE, YOUR CHOICES</footer>
      </div>
      <style jsx global>{`@keyframes fade { from { opacity:0; transform:translateY(5px) } to { opacity:1; transform:translateY(0) } }`}</style>
    </main>
  );
}
