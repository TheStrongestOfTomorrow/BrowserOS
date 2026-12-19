export type StatKey = "health" | "happiness" | "smarts" | "looks" | "confidence";
export type NeedKey = "rest" | "belonging" | "mastery" | "autonomy" | "security" | "purpose";

export type LifeEffects = Partial<Record<StatKey, number>> & {
  money?: number;
  debt?: number;
  needs?: Partial<Record<NeedKey, number>>;
  hobby?: string;
  reputation?: number;
  relationship?: number;
  stress?: number;
  education?: string;
  career?: string;
  partner?: string;
  children?: number;
  home?: string;
  skill?: string;
  trait?: string;
};

export type LifeChoice = {
  label: string;
  result: string;
  effects: LifeEffects;
  next?: string;
};

export type LifeEvent = {
  id: string;
  minAge: number;
  maxAge: number;
  category: string;
  title: string;
  body: string;
  choices: [LifeChoice, LifeChoice, LifeChoice];
  repeatable?: boolean;
  milestone?: boolean;
  needGate?: { key: NeedKey; below: number };
  dependentAge?: { min: number; max: number };
  hobbyGate?: { name: string; level: number };
};

const pick = (label: string, result: string, effects: LifeEffects, next?: string): LifeChoice => ({
  label,
  result,
  effects,
  next,
});
const card = (
  id: string,
  minAge: number,
  maxAge: number,
  category: string,
  title: string,
  body: string,
  choices: [LifeChoice, LifeChoice, LifeChoice],
  options: {
    repeatable?: boolean;
    milestone?: boolean;
    needGate?: { key: NeedKey; below: number };
    dependentAge?: { min: number; max: number };
    hobbyGate?: { name: string; level: number };
  } = {},
): LifeEvent => ({ id, minAge, maxAge, category, title, body, choices, ...options });

/** Original, age-gated scenarios. These are the first content pack, not the whole roadmap. */
export const lifeEvents: LifeEvent[] = [
  card(
    "first-birthday",
    1,
    1,
    "Family",
    "Your first birthday",
    "Your family wants to mark your first year in a way that feels right for them. There is no memory of the day yet, but it becomes one of the first stories they tell about you.",
    [
      pick(
        "Keep it small at home",
        "A few familiar faces, a homemade cake, and a photo that will embarrass you later.",
        { happiness: 2, relationship: 2, money: -15 },
      ),
      pick(
        "Invite the whole family",
        "The house gets loud and warm. Everyone argues about who you look like.",
        { happiness: 3, relationship: 3, money: -45 },
      ),
      pick(
        "Make a quiet new tradition",
        "Your family plants a small tree and decides to take a picture beside it each year.",
        { relationship: 3, trait: "grounded" },
      ),
    ],
    { milestone: true },
  ),
  card(
    "first-year-routine",
    1,
    3,
    "Growing up",
    "The comfort routine",
    "The grown-ups around you are figuring out what helps you settle. A gentle pattern is starting to form.",
    [
      pick(
        "A bedtime story becomes a ritual",
        "The same voice and a different story help the day end softly.",
        { happiness: 2, smarts: 1, relationship: 2, skill: "love of stories" },
      ),
      pick(
        "Spend more time outdoors",
        "Short walks become a familiar part of the week. You get to know the neighborhood by sound and smell.",
        { health: 2, happiness: 2, trait: "curious" },
      ),
      pick(
        "Keep the routine flexible",
        "Your family learns to adapt when the day refuses to go to plan.",
        { confidence: 1, relationship: 1, trait: "adaptable" },
      ),
    ],
  ),
  card(
    "toddler-curiosity",
    2,
    4,
    "Growing up",
    "Everything is interesting",
    "You want to touch every texture and investigate every drawer. Your family is working out how to keep you safe without saying no to everything.",
    [
      pick(
        "Make a safe discovery corner",
        "A low shelf of things you can explore keeps curiosity welcome and the fragile vase intact.",
        { smarts: 2, confidence: 1, trait: "curious" },
      ),
      pick(
        "Go on little neighborhood walks",
        "You stop to inspect every leaf and puddle. The walks take much longer than planned.",
        { health: 2, happiness: 2, relationship: 1 },
      ),
      pick(
        "Read and point at everything",
        "Books turn into conversations made of sounds, pointing, and laughter.",
        { smarts: 2, happiness: 1, skill: "early language" },
      ),
    ],
  ),
  card(
    "first-day-school",
    5,
    8,
    "School",
    "The classroom door",
    "You pause in the doorway of a new classroom. A few kids already seem to know each other. Your teacher has left an empty seat by the window.",
    [
      pick(
        "Ask someone if the seat is free",
        "A kid with a dinosaur pencil case scoots over. By lunch, you have a new inside joke.",
        { confidence: 4, happiness: 3, relationship: 2, skill: "making introductions" },
      ),
      pick(
        "Choose a quiet seat and observe",
        "You learn the classroom rhythm before joining in. The room feels less unfamiliar by the end of the day.",
        { smarts: 2, confidence: 1, trait: "observant" },
      ),
      pick(
        "Help the teacher hand things out",
        "Having a small job gives your hands something to do. Two other kids join you.",
        { confidence: 3, relationship: 2, skill: "helpfulness" },
      ),
    ],
  ),
  card(
    "rainy-recess",
    5,
    11,
    "Growing up",
    "Rain on the playground",
    "The rain has cancelled recess. Your class has twenty restless minutes and no plan.",
    [
      pick(
        "Invent a game with the others",
        "The rules change three times. Somehow, everyone is playing by the end.",
        { happiness: 6, confidence: 3, relationship: 2, skill: "teamwork" },
      ),
      pick(
        "Draw a world in your notebook",
        "You fill a page with a place that exists nowhere else. A classmate asks if you can draw them into it.",
        { happiness: 4, smarts: 2, skill: "creativity" },
      ),
      pick(
        "Ask for a book",
        "A story carries you through the noisy room. You finish the first chapter before the bell.",
        { smarts: 4, happiness: 2, skill: "reading" },
      ),
    ],
  ),
  card(
    "missing-toy",
    4,
    10,
    "Family",
    "The missing toy",
    "A favorite toy has disappeared. You think your younger cousin borrowed it, but nobody saw what happened.",
    [
      pick(
        "Ask before accusing",
        "Your cousin admits they borrowed it. You get it back and avoid turning a guess into a fight.",
        { confidence: 2, relationship: 4, trait: "fair-minded" },
      ),
      pick(
        "Search the whole house",
        "You find it under the sofa along with three things everyone had forgotten.",
        { smarts: 2, happiness: 3, skill: "persistence" },
      ),
      pick(
        "Offer to share it for the afternoon",
        "You make up a game together. The toy comes back with a new story attached.",
        { happiness: 5, relationship: 4 },
      ),
    ],
  ),
  card(
    "class-reading",
    6,
    13,
    "School",
    "Read aloud",
    "Your class takes turns reading. You know the next paragraph, but your voice feels small in a quiet room.",
    [
      pick(
        "Volunteer to read",
        "Your voice wobbles once, then steadies. Someone gives you a thumbs-up.",
        { confidence: 6, smarts: 2, skill: "public speaking" },
      ),
      pick(
        "Practice with a friend first",
        "You rehearse together at lunch. When your turn comes, the words feel familiar.",
        { confidence: 3, relationship: 2, smarts: 2 },
      ),
      pick(
        "Pass today and listen",
        "You follow along and decide you might try next week. The choice is still yours.",
        { happiness: 1, trait: "patient" },
      ),
    ],
  ),
  card(
    "science-fair",
    7,
    12,
    "School",
    "The science fair",
    "Your class is building projects for the school science fair. You have one week and a table to fill.",
    [
      pick(
        "Build a volcano with family",
        "The volcano erupts right on cue. You laugh all the way home, even though the paint is still on your hands.",
        { happiness: 7, smarts: 3, relationship: 2 },
      ),
      pick(
        "Make a careful solar model",
        "You learn the planet order by heart. Your model earns an honorable mention.",
        { smarts: 7, confidence: 2, skill: "research" },
      ),
      pick(
        "Team up with a classmate",
        "You combine two half-formed ideas and make a project neither of you would have built alone.",
        { relationship: 4, confidence: 3, skill: "collaboration" },
      ),
    ],
    { milestone: true },
  ),
  card(
    "new-kid-lunch",
    8,
    14,
    "Friendship",
    "The new kid at lunch",
    "A new student sits alone. Your usual table has room, but joining it means changing your routine.",
    [
      pick(
        "Invite them over",
        "You make room. Jamie becomes the friend who will tell you when you are being ridiculous.",
        { happiness: 5, confidence: 3, relationship: 5 },
        "Jamie became one of your first close friends.",
      ),
      pick(
        "Sit with them yourself",
        "You both like the same strange cartoons. Lunch lasts longer than usual.",
        { happiness: 6, relationship: 5, skill: "empathy" },
        "Jamie became one of your first close friends.",
      ),
      pick(
        "Wave and save a seat for tomorrow",
        "You do not know what to say today, but you make it easier to try next time.",
        { confidence: 2, relationship: 2 },
      ),
    ],
  ),
  card(
    "family-move",
    7,
    17,
    "Family",
    "A possible move",
    "Your family is considering moving across town. You like your school and the people you have found there.",
    [
      pick(
        "Tell them what you fear losing",
        "They listen and help plan ways to keep old friendships alive while making room for new ones.",
        { confidence: 3, relationship: 4, happiness: 2 },
      ),
      pick(
        "Explore the new neighborhood",
        "You find a park, a library, and a bakery you want to try. The move starts to feel imaginable.",
        { smarts: 1, happiness: 4, trait: "adaptable" },
      ),
      pick(
        "Ask to be part of the decision",
        "You learn what the adults are weighing and share what matters most to you.",
        { confidence: 5, relationship: 2, skill: "communication" },
      ),
    ],
  ),
  card(
    "group-project",
    8,
    18,
    "School",
    "The group project",
    "A presentation is due soon. One student has done most of the research; another has barely shown up.",
    [
      pick(
        "Divide the remaining work fairly",
        "You agree on clear jobs. Everyone has a piece they can finish.",
        { confidence: 3, smarts: 3, relationship: 2, skill: "leadership" },
      ),
      pick(
        "Do the missing work yourself",
        "The presentation goes well. You are exhausted and quietly annoyed.",
        { smarts: 4, happiness: -3, stress: 5 },
      ),
      pick(
        "Ask the teacher to help reset the group",
        "The teacher gives everyone another chance without embarrassing anyone in front of the class.",
        { confidence: 2, stress: -2, skill: "advocacy" },
      ),
    ],
  ),
  card(
    "team-tryouts",
    10,
    18,
    "Growing up",
    "Tryouts",
    "The school team is holding tryouts. You love the sport, though you are not sure you are among the strongest players.",
    [
      pick(
        "Try out anyway",
        "You do not make the starting lineup, but the coach invites you to practice with the team.",
        { health: 4, confidence: 3, skill: "athletics" },
      ),
      pick(
        "Help coach younger kids",
        "You stay close to the game and discover that teaching it is fun in its own right.",
        { confidence: 3, relationship: 3, skill: "mentoring" },
      ),
      pick(
        "Try the stage crew instead",
        "You learn how much happens behind the curtain. The first rehearsal is more fun than expected.",
        { happiness: 4, skill: "theater" },
      ),
    ],
  ),
  card(
    "rumor-group-chat",
    12,
    18,
    "Friendship",
    "The rumor in the group chat",
    "A hurtful rumor about a classmate is spreading through a group chat. People are asking you to pass it along.",
    [
      pick(
        "Refuse and check on them",
        "You do not forward it. They appreciate that someone asked how they were doing.",
        { confidence: 5, relationship: 4, reputation: 2, trait: "principled" },
      ),
      pick(
        "Ask the group to stop",
        "The chat gets awkward. The rumor loses momentum, and a few people privately thank you.",
        { confidence: 6, reputation: 3, stress: 2 },
      ),
      pick(
        "Leave the chat",
        "You step away instead of adding to the pile-on. The quiet feels better than you expected.",
        { happiness: 2, stress: -3, trait: "self-protective" },
      ),
    ],
  ),
  card(
    "first-paycheck",
    14,
    20,
    "Money",
    "Your first paycheck",
    "You worked a weekend shift. A new pair of shoes is tempting, and your savings jar is almost empty.",
    [
      pick(
        "Save most of it",
        "You put most away and keep a little for a treat. Future-you will be glad.",
        { money: 240, confidence: 2, skill: "budgeting" },
      ),
      pick(
        "Take your friends out",
        "You share a meal after school. The memory lasts longer than the money would have.",
        { money: -70, happiness: 5, relationship: 3 },
      ),
      pick("Buy the shoes", "They fit perfectly. Your savings plan can wait until next payday.", {
        money: -150,
        happiness: 4,
      }),
    ],
  ),
  card(
    "identity-journal",
    13,
    22,
    "Self-discovery",
    "A question about yourself",
    "A class discussion brings up identity and belonging. You have thoughts you have not found words for yet.",
    [
      pick(
        "Write privately",
        "Putting the feelings on paper gives you room to understand them at your own pace.",
        { happiness: 3, confidence: 2, skill: "reflection" },
      ),
      pick(
        "Talk with someone you trust",
        "They listen without trying to define you. You feel less alone with the question.",
        { happiness: 5, confidence: 3, relationship: 4 },
      ),
      pick(
        "Give yourself time",
        "You decide there is no deadline for understanding yourself. That feels like a kindness.",
        { stress: -2, trait: "self-accepting" },
      ),
    ],
  ),
  card(
    "exam-week",
    14,
    22,
    "School",
    "The exam-week pile-up",
    "Three important exams land in the same week. The pressure is building, and your sleep is getting choppy.",
    [
      pick(
        "Make a realistic plan",
        "You break work into small pieces and protect enough time for sleep.",
        { smarts: 4, health: 2, stress: -3, skill: "planning" },
      ),
      pick(
        "Study through the night",
        "You cover more material, but arrive at the exam exhausted and foggy.",
        { smarts: 3, health: -4, stress: 6 },
      ),
      pick(
        "Study with a classmate",
        "You explain a difficult topic to each other and catch a mistake in your notes.",
        { smarts: 4, relationship: 2, happiness: 1 },
      ),
    ],
  ),
  card(
    "teen-summer-plan",
    15,
    15,
    "Growing up",
    "Your summer, your call",
    "School is out for the summer. A relative can offer a few shifts at their shop; a friend has been planning a week of cheap adventures; the community team is holding tryouts.",
    [
      pick(
        "Take the part-time job",
        "The early shifts are new, but your first pay goes toward something you chose yourself.",
        { confidence: 3, money: 180, skill: "first job" },
      ),
      pick(
        "Spend the week with friends",
        "Long walks, shared snacks, and a story you will retell long after the summer ends.",
        { happiness: 5, relationship: 3 },
      ),
      pick(
        "Try out for the team",
        "You make the team and find out that showing up mattered more than being the best player.",
        { health: 3, confidence: 4, skill: "athletics" },
      ),
    ],
    { milestone: true },
  ),
  card(
    "summer-placement",
    16,
    24,
    "Work & purpose",
    "A chance to learn",
    "A local organization offers a short placement. It is unpaid, but you would learn skills you are curious about.",
    [
      pick(
        "Take the placement",
        "You meet people who care about the work and get a first look at a possible career.",
        { smarts: 3, confidence: 3, skill: "work experience" },
      ),
      pick(
        "Ask if they can offer a stipend",
        "They cannot offer much, but they find a small amount for your time.",
        { money: 220, confidence: 4, reputation: 1 },
      ),
      pick(
        "Take a paid shift elsewhere",
        "You earn money and learn to handle a busy shift. That experience counts too.",
        { money: 350, confidence: 2, skill: "customer service" },
      ),
    ],
  ),
  card(
    "results-day",
    17,
    20,
    "Education",
    "Results day",
    "Your exam results arrive. The next step is yours: college, work, or a year to explore.",
    [
      pick(
        "Enroll in university",
        "You move into a tiny room with a big plan. The bills are real, but so is the possibility.",
        { smarts: 6, happiness: 2, money: -900, education: "University student" },
      ),
      pick(
        "Start earning now",
        "Your first full-time job gives you independence and a reason to set an alarm.",
        { confidence: 4, money: 800, career: "Entry-level worker" },
      ),
      pick(
        "Take a gap year",
        "Short jobs and close-to-home travel let you find out what you actually want.",
        { happiness: 5, confidence: 3, money: 180 },
      ),
    ],
    { milestone: true },
  ),
  card(
    "major-choice",
    17,
    28,
    "Education",
    "Choosing what to study",
    "An advisor asks what you want to study. You have several interests and worry that choosing one means closing the others.",
    [
      pick(
        "Choose the subject you love",
        "The classes are demanding, but curiosity makes the work feel worth doing.",
        { smarts: 5, happiness: 3, education: "University student", skill: "specialist knowledge" },
      ),
      pick(
        "Choose a practical path",
        "You select a field with clear job options and keep your other interests alive outside class.",
        { smarts: 4, confidence: 2, education: "University student" },
      ),
      pick(
        "Defer and explore",
        "You take time to work and talk with people in jobs you might want.",
        { confidence: 3, happiness: 2, money: 250 },
      ),
    ],
  ),
  card(
    "first-roommate",
    18,
    32,
    "Home",
    "The shared kitchen",
    "Your roommate keeps using your groceries without asking. You want things friendly, but the pattern is wearing on you.",
    [
      pick(
        "Have a calm conversation",
        "You agree on shared shelves and a simple way to ask before borrowing.",
        { confidence: 4, relationship: 2, skill: "communication" },
      ),
      pick(
        "Offer a shared grocery night",
        "You make a meal together and agree to split the basics. The tension eases.",
        { money: -35, happiness: 3, relationship: 4 },
      ),
      pick(
        "Set a clear boundary",
        "You label your food and explain what is not for sharing. They apologize and mostly stop.",
        { confidence: 3, stress: -1 },
      ),
    ],
  ),
  card(
    "first-apartment",
    18,
    35,
    "Home",
    "A place of your own",
    "You find a small apartment that is affordable, but the move-in costs will use most of your savings.",
    [
      pick(
        "Move in with a budget",
        "You plan for the deposit, utilities, and surprises. The keys feel like a milestone.",
        { money: -650, confidence: 4, home: "First apartment", skill: "independence" },
      ),
      pick(
        "Share with a trusted friend",
        "The place is cheaper and more lively. You agree about chores before signing.",
        { money: -320, happiness: 3, relationship: 3, home: "Shared apartment" },
      ),
      pick(
        "Wait and build savings",
        "You stay where you are a little longer and grow your safety cushion.",
        { money: 250, confidence: 1, skill: "saving" },
      ),
    ],
  ),
  card(
    "interview-failure",
    18,
    45,
    "Work & purpose",
    "The interview question",
    "You are interviewing for a step-up role. One question catches you off guard: tell us about a time you failed.",
    [
      pick(
        "Share a real lesson",
        "Your answer is not polished, but it is honest. The interviewer asks a thoughtful follow-up.",
        { confidence: 4, reputation: 2, skill: "interviewing" },
      ),
      pick(
        "Ask for a moment to think",
        "You gather your thoughts and give the most considered answer of the interview.",
        { confidence: 5, smarts: 1, stress: -1 },
      ),
      pick(
        "Keep it brief and professional",
        "The answer does not dazzle, but you get through the interview and learn what to prepare next time.",
        { confidence: 2, skill: "professionalism" },
      ),
    ],
  ),
  card(
    "work-credit",
    20,
    60,
    "Work & purpose",
    "Whose idea was it?",
    "A colleague presents a project you helped build and forgets to mention your contribution. Your manager is there.",
    [
      pick(
        "Clarify your role after the meeting",
        "You give the team credit and calmly explain your part. Your manager takes note.",
        { confidence: 4, reputation: 3, skill: "self-advocacy" },
      ),
      pick(
        "Talk directly to your colleague",
        "They apologize and correct the record in a follow-up message.",
        { confidence: 3, relationship: 2, reputation: 2 },
      ),
      pick(
        "Document contributions next time",
        "You let this meeting pass, but start keeping clearer notes on shared work.",
        { smarts: 2, skill: "documentation" },
      ),
    ],
  ),
  card(
    "burnout",
    20,
    65,
    "Wellbeing",
    "The warning signs",
    "You have been saying yes to everything. You are tired before the day starts and have stopped enjoying things you used to like.",
    [
      pick(
        "Take a real day off",
        "Rest does not solve everything, but it gives you space to notice what needs to change.",
        { health: 4, happiness: 3, stress: -7 },
      ),
      pick(
        "Talk about the workload",
        "You make a concrete case for priorities. Some work is reassigned.",
        { confidence: 4, stress: -5, reputation: 1 },
      ),
      pick(
        "Finish the deadline, then draw a line",
        "You deliver what is urgent and set a limit for what you will take on next week.",
        { money: 100, health: -2, confidence: 2, stress: 3 },
      ),
    ],
  ),
  card(
    "old-friend-call",
    18,
    95,
    "Friendship",
    "The call you almost missed",
    "An old friend calls out of the blue. You have both been busy, and it has been months since you really talked.",
    [
      pick(
        "Make time for a long call",
        "The conversation finds its rhythm. You remember why the friendship mattered.",
        { happiness: 5, relationship: 5, stress: -2 },
      ),
      pick(
        "Set a date to catch up",
        "You pick a time and follow through. Small acts of showing up count.",
        { relationship: 4, confidence: 1 },
      ),
      pick(
        "Send a thoughtful note",
        "You write more than a quick hello. They reply with a story of their own.",
        { happiness: 3, relationship: 3 },
      ),
    ],
  ),
  card(
    "relationship-checkin",
    20,
    80,
    "Relationships",
    "A needed check-in",
    "Someone close says they have felt distant from you lately. You have been distracted, but you care about them.",
    [
      pick(
        "Listen without defending yourself",
        "You hear what they have been trying to say and agree on one small change.",
        { happiness: 3, relationship: 6, confidence: 2 },
      ),
      pick(
        "Explain what has been weighing on you",
        "They understand more of your side, and you make a plan to check in with each other.",
        { relationship: 4, stress: -3 },
      ),
      pick(
        "Ask for time to think",
        "You return to the conversation when you can be present instead of forcing an answer.",
        { confidence: 2, stress: -2 },
      ),
    ],
  ),
  card(
    "adult-first-date",
    18,
    70,
    "Relationships",
    "A first date",
    "You have been messaging with someone kind and funny. They suggest meeting at a cafe this weekend.",
    [
      pick(
        "Say yes to a low-key date",
        "The conversation is easy. You both leave knowing whether you want a second one.",
        { happiness: 4, confidence: 2, partner: "Seeing someone" },
      ),
      pick(
        "Suggest a public group activity",
        "A casual event feels comfortable. You meet someone new on your own terms.",
        { happiness: 3, confidence: 3, partner: "Getting to know someone" },
      ),
      pick(
        "Decline kindly",
        "You thank them for asking and are honest that the timing is not right.",
        { confidence: 2, happiness: 1 },
      ),
    ],
  ),
  card(
    "adult-commitment",
    22,
    75,
    "Relationships",
    "What are we building?",
    "You and your partner have been together for a while. A conversation about the future is overdue, but neither wants to assume the other's plans.",
    [
      pick(
        "Talk openly about what you both want",
        "You share hopes and practical worries. Not everything matches, but you understand each other better.",
        { relationship: 7, confidence: 3, happiness: 3 },
      ),
      pick(
        "Ask for time before deciding",
        "You agree to revisit the conversation in a month instead of forcing an answer tonight.",
        { relationship: 2, stress: -2 },
      ),
      pick(
        "Recognize you want different things",
        "The conversation is hard and respectful. You part without turning a mismatch into blame.",
        { happiness: -3, confidence: 4, partner: "Single" },
      ),
    ],
  ),
  card(
    "adult-proposal",
    22,
    75,
    "Relationships",
    "A commitment conversation",
    "You have been thinking about making a lifelong commitment. You are unsure whether a grand surprise or a real conversation is better.",
    [
      pick(
        "Talk about commitment together",
        "It is less cinematic than a surprise and more honest. You decide what commitment means to you both.",
        { relationship: 7, confidence: 3, partner: "Engaged" },
      ),
      pick(
        "Plan something personal",
        "You choose a place that matters to you both. They say yes, and you celebrate privately.",
        { happiness: 7, relationship: 8, money: -250, partner: "Engaged" },
      ),
      pick(
        "Choose another way to build a life",
        "You talk about commitment without a wedding script. There is relief in deciding for yourselves.",
        { happiness: 3, relationship: 4 },
      ),
    ],
  ),
  card(
    "relationship-relocation",
    22,
    75,
    "Relationships",
    "A job in another city",
    "Your partner has been offered work in another city. They want your honest thoughts and do not want you to feel pressured.",
    [
      pick(
        "Explore the move as a team",
        "You talk through work, friends, and money. It becomes a decision you share.",
        { relationship: 6, confidence: 2, money: -200, partner: "Committed relationship" },
      ),
      pick(
        "Try distance with a check-in date",
        "You agree on visits and honest conversations, then reassess after a few months.",
        { relationship: 3, happiness: -1, confidence: 3 },
      ),
      pick(
        "Wish each other well and stay",
        "You care about one another, but your lives are pulling in different directions.",
        { happiness: -4, confidence: 3, partner: "Single" },
      ),
    ],
  ),
  card(
    "new-baby",
    22,
    55,
    "Family",
    "The first weeks at home",
    "A new baby has joined your family. The house is full of tiny sounds, visitors, and advice nobody asked for.",
    [
      pick(
        "Ask family for practical help",
        "Someone brings dinner and holds the baby while you shower. You remember you do not have to do it alone.",
        { health: 3, happiness: 4, relationship: 4, children: 1, stress: -3 },
      ),
      pick(
        "Make a rest schedule with your co-parent",
        "The schedule is imperfect but gives both of you a little sleep.",
        { health: 2, relationship: 4, children: 1, skill: "caregiving" },
      ),
      pick(
        "Set kind boundaries with visitors",
        "You ask guests to check first and keep visits short. The quieter home helps everyone settle.",
        { confidence: 3, happiness: 2, children: 1 },
      ),
    ],
  ),
  card(
    "school-note-child",
    28,
    60,
    "Family",
    "A note from school",
    "A teacher says your child has had a hard time making friends. They ask whether you have noticed anything at home.",
    [
      pick(
        "Listen to your child first",
        "They tell you more on the drive home than they have all month. You make space for another conversation.",
        { relationship: 6, happiness: 3, confidence: 2 },
      ),
      pick(
        "Work with the teacher",
        "You agree on a gentle check-in and a way to make lunch less lonely.",
        { relationship: 3, reputation: 1, skill: "advocacy" },
      ),
      pick(
        "Invite a classmate over",
        "A shared activity gives a new friendship room to grow beyond the school day.",
        { relationship: 4, money: -20, happiness: 2 },
      ),
    ],
    { dependentAge: { min: 5, max: 17 } },
  ),
  card(
    "parent-needs",
    35,
    85,
    "Family",
    "A parent's needs are changing",
    "A parent has started needing more help with everyday tasks. Your siblings have different ideas about what should happen.",
    [
      pick(
        "Hold a family planning talk",
        "You list needs, costs, and what each person can actually do. A fairer plan emerges.",
        { relationship: 4, stress: -3, skill: "care coordination" },
      ),
      pick(
        "Arrange outside support",
        "A local service handles routine tasks. It costs money, but protects everyone's energy.",
        { money: -280, happiness: 1, skill: "planning" },
      ),
      pick(
        "Take on more and set a review date",
        "Your parent appreciates the help. You also promise to ask for support before you burn out.",
        { relationship: 4, health: -2, stress: 4 },
      ),
    ],
  ),
  card(
    "promotion-path",
    24,
    68,
    "Work & purpose",
    "A promotion—or a different path?",
    "A leadership role may open soon. It means better pay and more responsibility, but less time doing the craft you love.",
    [
      pick(
        "Put your name forward",
        "You explain what you would bring to the role. The process is competitive, and you are proud to try.",
        { confidence: 5, money: 600, reputation: 3, career: "Team lead" },
      ),
      pick(
        "Ask for a specialist track",
        "You explain that your strongest work is hands-on. Your manager explores a senior specialist path.",
        { confidence: 3, smarts: 2, career: "Senior specialist" },
      ),
      pick(
        "Decline for now",
        "You choose a sustainable pace. The opportunity may return when life looks different.",
        { happiness: 3, health: 2 },
      ),
    ],
  ),
  card(
    "department-change",
    22,
    68,
    "Work & purpose",
    "The difficult meeting",
    "Your department is changing, and your role may disappear. Nobody knows yet who will be affected.",
    [
      pick(
        "Update your portfolio and contacts",
        "You take practical steps while there is still time. A former colleague makes an introduction.",
        { confidence: 3, stress: -2, reputation: 2, skill: "networking" },
      ),
      pick(
        "Ask about internal transfers",
        "You talk about where your skills could fit. Another team may have room.",
        { confidence: 2, career: "Exploring new roles" },
      ),
      pick(
        "Make a budget and step away for tonight",
        "You prepare for what you can control and stop doom-scrolling for news you do not have.",
        { happiness: 2, stress: -4, skill: "resilience" },
      ),
    ],
  ),
  card(
    "side-project",
    18,
    80,
    "Work & purpose",
    "The idea in your notebook",
    "You have been sketching an idea for months. A community group is looking for someone to run a small pilot.",
    [
      pick(
        "Build a tiny first version",
        "Real people use it and tell you what would make it better. The project is no longer only an idea.",
        { smarts: 3, confidence: 4, money: -90, reputation: 2, skill: "entrepreneurship" },
      ),
      pick(
        "Find a collaborator",
        "You share the idea with someone whose strengths complement yours. The plan gets more realistic.",
        { relationship: 3, confidence: 3, skill: "collaboration" },
      ),
      pick(
        "Keep it a hobby",
        "You protect the joy of making something without turning it into another obligation.",
        { happiness: 4, skill: "creativity" },
      ),
    ],
  ),
  card(
    "unexpected-bill",
    18,
    100,
    "Money",
    "The bill you did not plan for",
    "Your car needs an urgent repair. The quote is larger than your emergency fund, but going without it makes work difficult.",
    [
      pick(
        "Pay for the repair",
        "The car is safe again. You will need to rebuild your savings over the next months.",
        { money: -650, health: 1, stress: -2 },
      ),
      pick(
        "Get another opinion",
        "A second mechanic finds a less expensive fix. The wait is inconvenient but manageable.",
        { money: -300, confidence: 2, skill: "consumer savvy" },
      ),
      pick(
        "Use public transit for now",
        "The commute is longer, but you avoid rushing into an expense you cannot afford.",
        { money: -50, health: 1, stress: 2 },
      ),
    ],
  ),
  card(
    "bonus-choice",
    21,
    85,
    "Money",
    "A little extra money",
    "A bonus leaves you with some money after bills. A friend is excited about a risky investment and calls it a sure thing.",
    [
      pick(
        "Build an emergency cushion",
        "It is not exciting, but the savings give you room to breathe when life surprises you.",
        { money: 500, confidence: 2, skill: "financial planning" },
      ),
      pick(
        "Learn before investing",
        "You read about risk and fees before making a small, considered choice.",
        { money: 100, smarts: 3, skill: "investing basics" },
      ),
      pick(
        "Spend some on an experience",
        "You take a trip with someone you love. The rest goes toward a cushion.",
        { money: -160, happiness: 5, relationship: 2 },
      ),
    ],
  ),
  card(
    "debt-paperwork",
    20,
    90,
    "Money",
    "The unopened bills",
    "You have been avoiding a stack of bills. Looking at the total is scary, but ignoring it is making the worry worse.",
    [
      pick(
        "Call and ask about a plan",
        "The first call is uncomfortable. A counselor helps turn the total into manageable steps, and you make the first payment.",
        { confidence: 3, stress: -6, money: -80, debt: -250, skill: "money management" },
      ),
      pick(
        "Ask someone to sit with you",
        "Together you sort the paperwork and find one charge that needs correcting.",
        { relationship: 3, stress: -4, confidence: 1 },
      ),
      pick(
        "Make a one-page budget",
        "You identify one cost to reduce and one question to ask. The problem feels less shapeless.",
        { smarts: 2, stress: -3, skill: "budgeting" },
      ),
    ],
  ),
  card(
    "neighbor-recovery",
    18,
    100,
    "Community",
    "A neighbor needs a hand",
    "Your neighbor is recovering from surgery and asks if you can help with groceries this week.",
    [
      pick(
        "Organize a small meal rota",
        "Several neighbors join in. The help is shared, and the building feels more like a community.",
        { happiness: 4, relationship: 4, reputation: 2, skill: "organizing" },
      ),
      pick(
        "Do one grocery run",
        "You bring the essentials and stay for a short chat. Your neighbor looks less worried.",
        { happiness: 3, relationship: 3 },
      ),
      pick(
        "Be honest about your limits",
        "You cannot take this on, but you help them find a local support number.",
        { confidence: 2, relationship: 1 },
      ),
    ],
  ),
  card(
    "local-park",
    18,
    100,
    "Community",
    "A local issue",
    "Your neighborhood is debating whether to turn an empty lot into a park or a parking area. The meeting is tonight.",
    [
      pick(
        "Attend and listen first",
        "You hear concerns you had not considered and leave with a clearer view of the tradeoffs.",
        { smarts: 2, reputation: 1, skill: "civic life" },
      ),
      pick(
        "Speak up for public space",
        "You share how a park could help nearby families. Several people build on the idea.",
        { confidence: 3, reputation: 3 },
      ),
      pick(
        "Survey people who cannot attend",
        "You bring neighbors' views into the meeting, including people who rarely get heard.",
        { relationship: 2, reputation: 2, skill: "community research" },
      ),
    ],
  ),
  card(
    "creative-block",
    15,
    100,
    "Self-discovery",
    "The blank page",
    "You have not made anything in months. Every idea feels like it must be good before you are allowed to begin.",
    [
      pick(
        "Make something deliberately rough",
        "The draft is imperfect, and that is the point. You are moving again.",
        { happiness: 4, confidence: 3, skill: "creative practice" },
      ),
      pick(
        "Join a beginner-friendly group",
        "Other people are learning too. Their curiosity makes the room feel safe.",
        { happiness: 4, relationship: 3, skill: "creativity" },
      ),
      pick(
        "Take a guilt-free break",
        "You let the hobby rest for now. A walk and a good meal are enough today.",
        { health: 2, happiness: 2, stress: -3 },
      ),
    ],
  ),
  card(
    "routine-checkup",
    18,
    100,
    "Wellbeing",
    "A routine check-up",
    "A routine appointment is coming up. You have been putting it off because you are busy and a little anxious.",
    [
      pick(
        "Book the appointment",
        "You get clearer information and a simple plan for looking after yourself.",
        { health: 4, confidence: 2, stress: -2 },
      ),
      pick(
        "Ask someone to come along",
        "Having company makes it easier to show up and ask the questions you wrote down.",
        { health: 3, relationship: 2, confidence: 2 },
      ),
      pick("Choose a date you can manage", "You reschedule instead of avoiding it altogether.", {
        health: 1,
        stress: -1,
        skill: "follow-through",
      }),
    ],
  ),
  card(
    "sleep-reset",
    16,
    100,
    "Wellbeing",
    "The late-night scroll",
    "You have been staying up later than you mean to, watching other people's lives. Mornings are getting harder.",
    [
      pick(
        "Put your phone away before bed",
        "The first night is restless. A week later, waking up is less of a fight.",
        { health: 4, happiness: 1, skill: "routine" },
      ),
      pick(
        "Set one realistic screen boundary",
        "You choose a stopping time and make the phone less tempting to reach for.",
        { health: 2, confidence: 2 },
      ),
      pick(
        "Talk about what is keeping you up",
        "You realize the scrolling is covering stress you need to address directly.",
        { happiness: 2, confidence: 2, stress: -3 },
      ),
    ],
  ),
  card(
    "grief-day",
    18,
    100,
    "Family & memory",
    "A difficult anniversary",
    "The anniversary of someone you loved is approaching. The date is still present for you, even if others have forgotten.",
    [
      pick(
        "Make a small ritual",
        "You visit a meaningful place and remember a story you do not want to lose.",
        { happiness: 2, relationship: 1, stress: -2 },
      ),
      pick(
        "Tell someone you miss them",
        "A friend listens and shares a memory of their own. The grief has room to breathe.",
        { relationship: 4, happiness: 2 },
      ),
      pick(
        "Keep the day quiet",
        "You make no plans and let the day be what it is. Rest is a valid way to remember.",
        { health: 2, stress: -3 },
      ),
    ],
  ),
  card(
    "sibling-rift",
    20,
    95,
    "Family",
    "A long-running disagreement",
    "A sibling brings up an old argument at a family gathering. The details are fuzzy; the hurt is not.",
    [
      pick(
        "Suggest talking one-on-one",
        "Away from the audience, you both manage to say what the argument was really about.",
        { relationship: 4, confidence: 3, stress: -2 },
      ),
      pick(
        "Set a boundary for tonight",
        "You ask to leave the subject alone at dinner. It is not solved, but the evening stays kind.",
        { confidence: 3, happiness: 1 },
      ),
      pick(
        "Ask a trusted relative to mediate",
        "They help find a time when everyone can speak without interrupting.",
        { relationship: 2, skill: "conflict repair" },
      ),
    ],
  ),
  card(
    "empty-room",
    42,
    78,
    "Family",
    "A quieter house",
    "The youngest person in your household is preparing to move out. You are proud, and surprised by how quiet the rooms already feel.",
    [
      pick(
        "Help them plan, then let them lead",
        "You offer support without taking over. They leave knowing you trust them.",
        { happiness: 4, relationship: 5, confidence: 2 },
      ),
      pick(
        "Choose a next chapter for yourself",
        "You begin a project you postponed while caring for others. The open calendar feels like an invitation.",
        { happiness: 4, smarts: 2, skill: "personal growth" },
      ),
      pick("Say you will miss them", "The honest goodbye makes room for a new kind of closeness.", {
        relationship: 5,
        happiness: 2,
      }),
    ],
  ),
  card(
    "career-rethink",
    35,
    70,
    "Work & purpose",
    "Is this still your work?",
    "A quiet moment on your commute brings a question: if you could start again, would you choose the same work?",
    [
      pick(
        "Explore a change in small steps",
        "You talk to people in another field and take one evening class. No dramatic leap required.",
        { smarts: 3, confidence: 3, stress: -2, skill: "career change" },
      ),
      pick(
        "Redesign your current role",
        "You ask for more time on the parts of the work that still matter to you.",
        { happiness: 4, confidence: 2, reputation: 1 },
      ),
      pick(
        "Choose stability for this season",
        "You name why you stay without pretending those are the only reasons.",
        { happiness: 1, money: 200, stress: -1 },
      ),
    ],
  ),
  card(
    "grandchild-news",
    45,
    90,
    "Family",
    "A new generation",
    "A grown child tells you they are expecting. They are excited, nervous, and not looking for unsolicited advice.",
    [
      pick(
        "Ask what support would help",
        "You listen instead of guessing. They ask you to be present, not perfect.",
        { happiness: 6, relationship: 5, skill: "caregiving" },
      ),
      pick(
        "Offer a practical hand",
        "You prepare a few meals and share your number for the days when plans fall apart.",
        { money: -70, relationship: 4, happiness: 3 },
      ),
      pick(
        "Share one honest story",
        "You tell a funny, human story from your own early parenting days and leave the advice for later.",
        { relationship: 4, happiness: 3, confidence: 1 },
      ),
    ],
  ),
  card(
    "retirement-rhythm",
    55,
    82,
    "Work & purpose",
    "What comes after work?",
    "Retirement is closer than it once seemed. You wonder whether you will miss the routine, the people, or being needed.",
    [
      pick(
        "Build a weekly rhythm outside work",
        "You make room for volunteering, rest, and people you want to see more often.",
        { happiness: 4, health: 2, reputation: 1, skill: "community service" },
      ),
      pick(
        "Keep working part-time",
        "A smaller schedule keeps you connected while giving your time back some breathing room.",
        { money: 280, happiness: 3, health: 1 },
      ),
      pick(
        "Take a real break first",
        "You give yourself permission not to turn every free hour into a new project.",
        { happiness: 4, health: 3, stress: -4 },
      ),
    ],
  ),
  card(
    "volunteer-shift",
    15,
    100,
    "Community",
    "A Saturday to spare",
    "A local pantry needs volunteers this weekend. You have time, but your own to-do list is long.",
    [
      pick(
        "Volunteer for one shift",
        "The work is ordinary and useful. You leave tired in a satisfying way.",
        { happiness: 3, reputation: 2, relationship: 1, skill: "service" },
      ),
      pick(
        "Offer one specific skill",
        "You help organize a sign-up system instead of taking a shift you cannot sustain.",
        { smarts: 2, reputation: 3, skill: "organizing" },
      ),
      pick(
        "Protect your rest this weekend",
        "You take care of your own needs and look for another way to contribute later.",
        { health: 2, happiness: 2 },
      ),
    ],
  ),
  card(
    "travel-delay",
    18,
    100,
    "Unexpected turns",
    "Stranded overnight",
    "A cancelled connection leaves you in an unfamiliar city overnight. You have limited cash and time to make a plan.",
    [
      pick(
        "Ask the airline about support",
        "You stay polite and persistent. They find a room and rebook you for morning.",
        { money: -55, confidence: 2, skill: "self-advocacy" },
      ),
      pick(
        "Find a safe place and explore nearby",
        "You check the route and share your plans with someone. A late-night diner becomes a good story.",
        { money: -30, happiness: 3, confidence: 2 },
      ),
      pick(
        "Call someone you trust",
        "They help compare options and keep you company while you sort out the details.",
        { relationship: 3, stress: -3 },
      ),
    ],
  ),
  card(
    "lost-wallet",
    15,
    100,
    "Unexpected turns",
    "The missing wallet",
    "You reach for your wallet and find an empty pocket. It has your cards, identification, and a little cash.",
    [
      pick(
        "Freeze the cards and retrace your steps",
        "You cancel the cards quickly. A cafe worker has found your wallet behind a chair.",
        { money: -20, confidence: 2, stress: -2 },
      ),
      pick(
        "Ask nearby staff for help",
        "Someone turned it in at the front desk. You make a note to add an emergency contact.",
        { happiness: 2, skill: "preparedness" },
      ),
      pick(
        "Use your backup plan",
        "A secure copy of key details helps with the immediate problem while you replace the cards.",
        { money: -45, smarts: 1, stress: 1 },
      ),
    ],
  ),
  card(
    "wrong-chat",
    15,
    100,
    "Unexpected turns",
    "The wrong group chat",
    "You send a message to the wrong group. It is harmless, but personal and definitely not meant for your coworkers.",
    [
      pick(
        "Own it with a short apology",
        "You acknowledge the mistake without making it bigger. Most people move on quickly.",
        { confidence: 3, reputation: 1 },
      ),
      pick(
        "Message the recipient privately",
        "You ask them to delete it. They do, and appreciate the straightforwardness.",
        { confidence: 2, relationship: 2 },
      ),
      pick(
        "Laugh gently at yourself",
        "You make one joke about your own mix-up. The room relaxes.",
        { happiness: 2, confidence: 2 },
      ),
    ],
  ),
  card(
    "unexpected-kindness",
    4,
    100,
    "Unexpected turns",
    "A stranger's kindness",
    "A stranger notices you are having a rough day and offers a small practical kindness without asking for anything in return.",
    [
      pick(
        "Accept it and say thank you",
        "You let yourself receive help. The moment stays with you longer than expected.",
        { happiness: 4, stress: -3 },
      ),
      pick(
        "Pay it forward later",
        "You remember the gesture and look for a chance to make someone else's day easier.",
        { happiness: 3, reputation: 1, trait: "generous" },
      ),
      pick(
        "Start a conversation",
        "You talk for a few minutes and learn a surprising detail about the person beside you.",
        { confidence: 2, relationship: 1 },
      ),
    ],
    { repeatable: true },
  ),
  card(
    "old-letter",
    25,
    100,
    "Family & memory",
    "A letter in a drawer",
    "While sorting an old drawer, you find a letter from someone you lost touch with years ago. The address may still be current.",
    [
      pick(
        "Write back",
        "You send a simple note with no demands. A reply arrives a few weeks later.",
        { happiness: 4, relationship: 4, confidence: 2 },
      ),
      pick(
        "Keep it and remember",
        "The letter brings back an earlier version of yourself. You put it somewhere safe.",
        { happiness: 2, smarts: 2, stress: -2 },
      ),
      pick(
        "Let the past stay in the past",
        "You recycle the letter and make space in the drawer. Not every story needs another chapter.",
        { confidence: 2, happiness: 1 },
      ),
    ],
  ),
  card(
    "neighborhood-storm",
    18,
    100,
    "Community",
    "A hard week for the neighborhood",
    "A storm has damaged several homes nearby. Neighbors are sharing updates and looking for safe ways to help.",
    [
      pick(
        "Coordinate needed supplies",
        "You list what is needed and where to bring it. The effort becomes more organized.",
        { reputation: 4, relationship: 3, skill: "organizing" },
      ),
      pick(
        "Check on an older neighbor",
        "You make sure they have water, a charged phone, and a safe place to go if needed.",
        { happiness: 3, relationship: 4, reputation: 1 },
      ),
      pick(
        "Give what you can afford",
        "You contribute supplies or money without overextending your own household.",
        { money: -60, reputation: 2, happiness: 2 },
      ),
    ],
  ),
  card(
    "apology-you-owe",
    18,
    100,
    "Friendship",
    "An apology you owe",
    "You realize a joke you made months ago hurt someone. They have not brought it up, but the moment keeps returning to you.",
    [
      pick(
        "Apologize without excuses",
        "You name what you did and give them room to respond. They appreciate the honesty.",
        { confidence: 3, relationship: 4, stress: -2 },
      ),
      pick(
        "Ask if they are open to a conversation",
        "You do not force the moment. They agree to talk when ready.",
        { confidence: 2, relationship: 2 },
      ),
      pick(
        "Change the behavior without demanding forgiveness",
        "You decide not to ask them to absolve you. You can still do better next time.",
        { smarts: 2, confidence: 2, skill: "accountability" },
      ),
    ],
  ),
  card(
    "mentor-request",
    28,
    85,
    "Work & purpose",
    "Someone asks for advice",
    "A younger colleague asks if you would mentor them. You remember how much it mattered when somebody took you seriously.",
    [
      pick(
        "Set a monthly check-in",
        "You make the commitment small and regular. The conversations help both of you think more clearly.",
        { happiness: 3, reputation: 3, relationship: 3, skill: "mentoring" },
      ),
      pick(
        "Share resources and an introduction",
        "You connect them with someone who knows the field. They leave with a concrete next step.",
        { reputation: 2, relationship: 2, skill: "networking" },
      ),
      pick(
        "Decline kindly and refer someone else",
        "You are honest about your capacity and point them toward a better fit.",
        { confidence: 2, happiness: 1 },
      ),
    ],
  ),
  card(
    "rent-increase",
    18,
    95,
    "Home",
    "The lease is changing",
    "Your rent is going up. The place is familiar, but the new amount would make the rest of your budget tight.",
    [
      pick(
        "Negotiate with local comparisons",
        "You gather nearby prices and ask for a smaller increase. The landlord compromises.",
        { money: 180, confidence: 3, skill: "negotiation" },
      ),
      pick(
        "Find a housemate you trust",
        "You share the costs and agree on expectations before signing anything together.",
        { money: 300, relationship: 2, home: "Shared home" },
      ),
      pick(
        "Move to a smaller place",
        "The new apartment is less central, but the monthly costs are manageable.",
        { money: -180, stress: 1, home: "Smaller apartment" },
      ),
    ],
  ),
  card(
    "team-award",
    23,
    80,
    "Work & purpose",
    "The team gets recognized",
    "Your team receives recognition for a project. During the event, your manager asks you to say a few words.",
    [
      pick(
        "Thank the people behind the scenes",
        "You share credit and name the colleagues whose quiet work made the result possible.",
        { reputation: 4, relationship: 2, confidence: 2 },
      ),
      pick(
        "Talk about why the work matters",
        "You explain the people the project serves. The room listens closely.",
        { reputation: 3, confidence: 3, skill: "public speaking" },
      ),
      pick(
        "Invite a teammate to speak with you",
        "You make the moment shared rather than carrying it alone. The words feel natural.",
        { confidence: 2, relationship: 2 },
      ),
    ],
  ),
  card(
    "side-gig",
    20,
    85,
    "Work & purpose",
    "The extra gig",
    "A side gig could bring useful money, but it would take two evenings a week away from rest and friends.",
    [
      pick(
        "Try it for one month",
        "You set a review date before starting. Extra income helps, and you can decide with real information.",
        { money: 260, confidence: 2, skill: "experimentation" },
      ),
      pick("Protect your time", "You decide time and energy are part of your budget too.", {
        health: 2,
        happiness: 2,
      }),
      pick(
        "Ask for a smaller commitment",
        "You offer one evening a week. They agree to a limited trial.",
        { money: 130, confidence: 2, stress: 1 },
      ),
    ],
  ),
  card(
    "adult-class",
    24,
    100,
    "Education",
    "Back in the classroom",
    "A course at the community center catches your eye. You have not been a student in years, and the subject looks difficult.",
    [
      pick(
        "Sign up for one class",
        "You are rusty at first, then remember how satisfying it is to learn step by step.",
        { smarts: 4, happiness: 2, money: -70, education: "Continuing education" },
      ),
      pick(
        "Find a free resource",
        "You build a flexible study habit around your schedule and keep the course fee.",
        { smarts: 2, confidence: 2, skill: "self-directed learning" },
      ),
      pick(
        "Invite a friend to join",
        "You both enroll. The shared commitment makes it easier to show up.",
        { smarts: 3, relationship: 2, money: -70 },
      ),
    ],
  ),
  card(
    "parent-apology",
    25,
    90,
    "Family",
    "Seeing a parent differently",
    "A parent apologizes for something from your childhood. It is not perfect, but it is the first apology.",
    [
      pick(
        "Tell them what you need now",
        "You speak about the present instead of relitigating every detail. They listen, imperfectly but sincerely.",
        { relationship: 4, confidence: 3, stress: -2 },
      ),
      pick(
        "Accept it at your own pace",
        "You thank them without promising that everything is suddenly fine.",
        { confidence: 2, happiness: 1 },
      ),
      pick(
        "Say you are not ready",
        "You protect your own timing. The boundary does not need an argument.",
        { confidence: 3, stress: -2 },
      ),
    ],
  ),
  card(
    "friend-business",
    22,
    80,
    "Work & purpose",
    "A business idea with a friend",
    "A close friend wants to start a small business together. You love the idea and value the friendship too much to be careless.",
    [
      pick(
        "Write down roles and expectations",
        "You talk through money, time, and exit plans. The idea gets more realistic.",
        { smarts: 2, relationship: 3, confidence: 2, skill: "partnership" },
      ),
      pick(
        "Run a small test project",
        "You try one modest project before making a larger commitment. It is fun and informative.",
        { money: -75, happiness: 3, skill: "entrepreneurship" },
      ),
      pick(
        "Keep the friendship separate",
        "You explain that you would rather support them as a friend than become business partners.",
        { relationship: 2, confidence: 2 },
      ),
    ],
  ),
  card(
    "public-attention",
    18,
    100,
    "Unexpected turns",
    "A moment in the spotlight",
    "A local post about something you made is getting attention. People are asking you to share more.",
    [
      pick(
        "Share the process, not just the result",
        "You talk about the messy parts too. Several people say it makes them want to try.",
        { reputation: 4, confidence: 3, happiness: 2 },
      ),
      pick(
        "Thank people and step back",
        "You appreciate the attention without turning one kind moment into a permanent obligation.",
        { happiness: 3, stress: -2 },
      ),
      pick(
        "Point the attention toward a cause",
        "You direct people toward a community project that needs support more than you need praise.",
        { reputation: 3, relationship: 2, skill: "advocacy" },
      ),
    ],
  ),
  card(
    "birthday-choice",
    18,
    100,
    "Self-discovery",
    "The birthday you nearly forgot",
    "Friends ask what you want to do for your birthday. You are not sure you want a big celebration.",
    [
      pick(
        "Plan a small gathering",
        "A few favorite people and familiar food make the night feel like yours.",
        { happiness: 4, relationship: 3, money: -40 },
      ),
      pick(
        "Take yourself somewhere new",
        "You spend a day following your own curiosity. It feels like a gift you chose.",
        { happiness: 4, confidence: 2, money: -35 },
      ),
      pick(
        "Ask for an ordinary day",
        "Your friends understand. You feel cared for without being the center of a room.",
        { health: 1, happiness: 2 },
      ),
    ],
  ),
  card(
    "caregiver-fatigue",
    35,
    90,
    "Wellbeing",
    "You cannot do it all",
    "You are caring for someone while managing your own life. You love them, and you are exhausted by how much the days ask.",
    [
      pick(
        "Ask family to share the load",
        "The first conversation is uncomfortable, then useful. Someone takes a regular shift.",
        { relationship: 3, stress: -6, confidence: 2 },
      ),
      pick(
        "Look into respite care",
        "A few hours of support give you time to sleep and come back with more patience.",
        { money: -150, health: 4, stress: -5 },
      ),
      pick(
        "Tell someone the truth about your limits",
        "You stop pretending that love means never needing a break. Someone offers help.",
        { confidence: 3, relationship: 3, stress: -4 },
      ),
    ],
  ),
  card(
    "healthy-habit",
    18,
    100,
    "Wellbeing",
    "A habit that might stick",
    "You want to feel stronger, but intense plans have never lasted. A friend suggests starting with a ten-minute walk.",
    [
      pick(
        "Try a short regular walk",
        "You begin with ten minutes and keep going when it feels good. The routine becomes yours.",
        { health: 4, happiness: 2, skill: "consistency" },
      ),
      pick(
        "Choose an activity you enjoy",
        "You try a dance class instead of forcing yourself into a routine you dislike.",
        { health: 3, happiness: 4, relationship: 1 },
      ),
      pick(
        "Ask for tailored advice",
        "You get guidance that fits your body and schedule instead of following generic advice.",
        { health: 4, smarts: 1, confidence: 2 },
      ),
    ],
  ),
  card(
    "library-volunteering",
    58,
    100,
    "Community",
    "A role in the community",
    "A local library needs help with a weekly reading group. The coordinator can shape the role around your availability.",
    [
      pick(
        "Lead one session a week",
        "You meet people whose lives have taken different paths. The week gains a new rhythm.",
        { happiness: 4, reputation: 2, relationship: 2, skill: "facilitation" },
      ),
      pick(
        "Help behind the scenes",
        "You organize materials and make the room welcoming. The work is quiet and appreciated.",
        { happiness: 3, reputation: 1, skill: "community service" },
      ),
      pick(
        "Pass this season",
        "You thank them and leave the door open for later. Your calendar needs breathing room.",
        { health: 2, stress: -2 },
      ),
    ],
  ),
  card(
    "downsizing",
    55,
    100,
    "Home",
    "A home with too many rooms",
    "The house feels larger than your life needs now. A smaller place means less upkeep, but leaving holds memories in every corner.",
    [
      pick(
        "Visit a few smaller places",
        "You explore without committing. One feels like a beginning rather than an ending.",
        { confidence: 2, money: -100, home: "Considering a smaller home" },
      ),
      pick(
        "Adapt the home you have",
        "You make the space easier to live in and keep the memories close.",
        { money: -180, happiness: 3, home: "Longtime home" },
      ),
      pick(
        "Talk it through with family",
        "You hear practical concerns and sentimental ones. The decision can wait until it feels clear.",
        { relationship: 3, confidence: 1 },
      ),
    ],
  ),
  card(
    "oral-history",
    60,
    100,
    "Family & memory",
    "Tell me about your life",
    "A younger relative asks to record some of your stories. They want to know what you remember, not just what you achieved.",
    [
      pick(
        "Tell a story about a mistake",
        "You share the version that makes you laugh now. They ask what happened next.",
        { relationship: 4, happiness: 3, reputation: 1 },
      ),
      pick(
        "Name the people who helped you",
        "You share the small things people did that changed your path.",
        { relationship: 3, happiness: 4, skill: "storytelling" },
      ),
      pick(
        "Write a few notes first",
        "You choose the stories carefully and leave room for details you may remember later.",
        { smarts: 2, happiness: 2, skill: "reflection" },
      ),
    ],
  ),
  card(
    "new-neighbor",
    5,
    100,
    "Community",
    "Someone new next door",
    "A new neighbor is surrounded by boxes and trying to keep a toddler from running into the hall.",
    [
      pick("Carry a few boxes", "You help with the heavy things and learn their names over tea.", {
        happiness: 2,
        relationship: 3,
        reputation: 1,
      }),
      pick(
        "Share a local guide",
        "You leave a note with the nearest shop, bus stop, and a warm welcome.",
        { relationship: 2, reputation: 1 },
      ),
      pick(
        "Give them space and say hello later",
        "You let them settle in. A week later, you meet by the mailbox.",
        { confidence: 1, relationship: 2 },
      ),
    ],
  ),
  card(
    "teacher-notices",
    7,
    18,
    "School",
    "A teacher sees something in you",
    "A teacher says you ask good questions and suggests a club that meets after school.",
    [
      pick(
        "Go to the first meeting",
        "You find a group of curious people and one topic you cannot stop thinking about.",
        { smarts: 3, confidence: 2, relationship: 2, skill: "curiosity" },
      ),
      pick(
        "Ask for a book list",
        "The teacher gives you a list tailored to your interests and invites more questions.",
        { smarts: 4, happiness: 1 },
      ),
      pick(
        "Thank them and keep exploring solo",
        "You appreciate being noticed, even if you are not ready to join something new.",
        { confidence: 2 },
      ),
    ],
  ),
  card(
    "rent-timing",
    18,
    40,
    "Money",
    "Rent is due",
    "Rent is due before your next paycheck arrives. You are short this month, and avoiding the issue is making the worry worse.",
    [
      pick(
        "Contact the landlord early",
        "You explain the timing and agree on a one-time date. Being proactive keeps the problem small.",
        { confidence: 3, stress: -3, skill: "communication" },
      ),
      pick(
        "Use the emergency cushion",
        "You pay on time and make a plan to refill the cushion on payday.",
        { money: -280, stress: -2, skill: "budgeting" },
      ),
      pick(
        "Ask someone trusted for a short bridge",
        "You explain when you can repay them and write the agreement down. The borrowed amount becomes a real obligation.",
        { relationship: 2, confidence: 2, debt: 120 },
      ),
    ],
  ),
  card(
    "after-hours",
    18,
    75,
    "Work & purpose",
    "The after-hours message",
    "Your manager sends another late-night message marked urgent. It can wait until morning, but you worry about seeming uncommitted.",
    [
      pick(
        "Reply in the morning",
        "Nothing catches fire overnight. The next day, you discuss realistic response times.",
        { health: 2, confidence: 3, stress: -3 },
      ),
      pick(
        "Answer briefly and sign off",
        "You handle the immediate question and say when you will follow up.",
        { confidence: 2, stress: -1 },
      ),
      pick(
        "Ask the team to define urgent",
        "The team makes a shared coverage plan instead of expecting everyone to be always available.",
        { reputation: 2, confidence: 3, skill: "leadership" },
      ),
    ],
  ),
  card(
    "reconcile-old-friend",
    20,
    100,
    "Friendship",
    "A message from an old friend",
    "A friend you drifted away from sends a message. The last time you talked, it ended badly.",
    [
      pick(
        "Suggest a short catch-up",
        "You meet for coffee. There is some awkwardness, then a familiar laugh.",
        { happiness: 3, relationship: 4, confidence: 2 },
      ),
      pick(
        "Reply honestly about the past",
        "You both name what hurt. There is no instant fix, but there is a start.",
        { confidence: 3, relationship: 3, stress: -2 },
      ),
      pick(
        "Wish them well without reopening things",
        "You appreciate the message and choose not to return to a relationship that no longer fits.",
        { happiness: 2, confidence: 2 },
      ),
    ],
  ),
  card(
    "community-mural",
    10,
    100,
    "Self-discovery",
    "A blank wall",
    "The community center wants a mural designed by local residents. You have an idea, but showing unfinished work makes you nervous.",
    [
      pick(
        "Bring a rough sketch",
        "People build on your idea. The finished wall looks different from your sketch and better for it.",
        { confidence: 4, relationship: 2, reputation: 2, skill: "collaboration" },
      ),
      pick(
        "Volunteer to paint",
        "You support someone else's design and discover the joy of making something together.",
        { happiness: 4, relationship: 3, reputation: 1 },
      ),
      pick(
        "Make a small piece at home",
        "You start privately and decide later whether you want anyone else to see it.",
        { happiness: 3, skill: "creativity" },
      ),
    ],
  ),
  card(
    "beginner-class",
    55,
    100,
    "Self-discovery",
    "The beginner's class",
    "A friend invites you to a class where everyone is a beginner. You have spent years being the person who should know what they are doing.",
    [
      pick(
        "Go and be a beginner",
        "You make something lopsided and laugh about it. Nobody is keeping score.",
        { happiness: 4, smarts: 1, confidence: 3, skill: "lifelong learning" },
      ),
      pick(
        "Ask the instructor questions first",
        "A short conversation makes the room feel less intimidating. You decide to attend next week.",
        { confidence: 2, smarts: 1 },
      ),
      pick(
        "Invite the friend to your activity",
        "You trade invitations and share the things you already love doing.",
        { happiness: 3, relationship: 3 },
      ),
    ],
  ),
  card(
    "follow-up-result",
    25,
    100,
    "Wellbeing",
    "A result needs follow-up",
    "A test result needs another appointment. Your clinician says it may be nothing, but recommends checking carefully.",
    [
      pick(
        "Schedule the follow-up",
        "Waiting is hard, but you get clearer information and a plan.",
        { health: 2, confidence: 2, stress: -2 },
      ),
      pick(
        "Bring someone to take notes",
        "They help you ask questions. You leave understanding the next step.",
        { health: 2, relationship: 2, confidence: 2 },
      ),
      pick(
        "Write questions before you go",
        "The list keeps you focused and helps you ask directly about uncertainty.",
        { smarts: 2, confidence: 2, skill: "self-advocacy" },
      ),
    ],
  ),
  card(
    "family-recipe",
    18,
    100,
    "Family & memory",
    "The recipe from home",
    "A relative makes a dish from memory. Nobody has written down the recipe, and the person who taught it is getting older.",
    [
      pick(
        "Cook together and write it down",
        "The measurements are approximate and the stories are exact. You save both.",
        { happiness: 4, relationship: 4, skill: "family history" },
      ),
      pick(
        "Record the story behind it",
        "You capture the dish and the details around it: who made it, when, and why.",
        { relationship: 3, smarts: 1, skill: "preserving memories" },
      ),
      pick(
        "Invite everyone to a shared meal",
        "The table gets crowded. Everyone brings a variation and argues cheerfully about the right one.",
        { happiness: 5, relationship: 3, money: -55 },
      ),
    ],
  ),
  card(
    "missed-role",
    18,
    95,
    "Work & purpose",
    "The opportunity that passed",
    "You hear that a role you wanted went to someone else. You delayed applying because you were waiting to feel ready.",
    [
      pick(
        "Ask for feedback",
        "The hiring manager offers a useful suggestion and encourages you to apply again.",
        { confidence: 2, smarts: 1, skill: "career growth" },
      ),
      pick(
        "Congratulate the person who got it",
        "You feel disappointed and still choose generosity. The relationship stays intact.",
        { relationship: 2, confidence: 1 },
      ),
      pick(
        "Set a date for the next attempt",
        "You turn regret into a calendar reminder and a smaller first step.",
        { confidence: 3, skill: "goal setting" },
      ),
    ],
  ),
  card(
    "moving-home",
    20,
    55,
    "Home",
    "Moving back for a while",
    "A sudden change means you may need to move back in with family temporarily. You are grateful and worried about losing independence.",
    [
      pick(
        "Agree on house rules and a timeline",
        "You talk about privacy, chores, and a check-in date. It feels like a plan, not a failure.",
        { relationship: 3, stress: -3, money: 200, home: "Living with family temporarily" },
      ),
      pick(
        "Find a house-share",
        "You find a room that preserves independence, though the budget stays tight.",
        { money: -160, confidence: 2, home: "Shared rental" },
      ),
      pick(
        "Accept help without judging yourself",
        "You let a difficult season be a difficult season. It does not define your future.",
        { happiness: 3, stress: -3, home: "Living with family temporarily" },
      ),
    ],
  ),
  card(
    "sibling-celebration",
    20,
    85,
    "Family",
    "A family celebration",
    "A sibling asks you to give a speech at an upcoming celebration. You love them, but public speaking is not your favorite thing.",
    [
      pick(
        "Write something honest and short",
        "You share one funny memory and one thing you admire. They say it was exactly right.",
        { confidence: 4, relationship: 4, skill: "public speaking" },
      ),
      pick(
        "Offer to help in another way",
        "You take a practical job that matters and let someone else hold the microphone.",
        { relationship: 3, happiness: 2 },
      ),
      pick(
        "Practice with a trusted friend",
        "The nerves become energy. The speech sounds like you.",
        { confidence: 3, relationship: 2 },
      ),
    ],
  ),
  card(
    "late-life-friend",
    55,
    100,
    "Friendship",
    "A new friend later in life",
    "A regular at your class makes you laugh. You realize you would like to know them better.",
    [
      pick(
        "Invite them for tea",
        "You talk for an hour about ordinary things. A new friendship begins without fanfare.",
        { happiness: 4, relationship: 4, confidence: 2 },
      ),
      pick(
        "Ask them to join a group activity",
        "The shared activity takes the pressure off conversation. You plan to meet again.",
        { happiness: 3, relationship: 3, health: 1 },
      ),
      pick(
        "Keep showing up and let it grow",
        "You exchange a few stories each week. Familiarity becomes trust over time.",
        { relationship: 2, happiness: 2 },
      ),
    ],
  ),
  card(
    "inheritance",
    30,
    100,
    "Money & memory",
    "An unexpected inheritance",
    "A relative leaves you a modest inheritance. It is money, but also memories and a question about what to do with it.",
    [
      pick(
        "Set aside a portion for security",
        "You save most of it and use a little to make life easier now.",
        { money: 1400, confidence: 2, skill: "financial planning" },
      ),
      pick(
        "Honor a cause they cared about",
        "You support a place they loved and keep a sensible amount for yourself.",
        { money: 700, happiness: 3, reputation: 2 },
      ),
      pick(
        "Talk it over with family",
        "You hear different ideas and take time before making a decision that feels right.",
        { relationship: 3, smarts: 1 },
      ),
    ],
  ),
  card(
    "mentor-door",
    12,
    80,
    "Work & purpose",
    "Someone opens a door",
    "A person whose work you admire offers to introduce you to someone in their field. There is no pressure to follow their path.",
    [
      pick(
        "Accept the introduction",
        "You ask thoughtful questions and learn both what attracts you and what does not.",
        { smarts: 2, confidence: 3, reputation: 1, skill: "networking" },
      ),
      pick(
        "Ask for one piece of advice",
        "They give you a practical suggestion you can use this week.",
        { confidence: 2, smarts: 1 },
      ),
      pick(
        "Thank them and choose your own direction",
        "You appreciate the offer and stay honest that your interests are still forming.",
        { confidence: 2, happiness: 1 },
      ),
    ],
  ),
  card(
    "favorite-shop",
    20,
    100,
    "Community",
    "A favorite shop may close",
    "A small shop you have visited for years is struggling. The owner asks the neighborhood what support would actually help.",
    [
      pick(
        "Organize a small community event",
        "A modest event brings in customers and gives the owner breathing room.",
        { money: -30, reputation: 3, relationship: 3, skill: "organizing" },
      ),
      pick(
        "Ask what would be useful",
        "The owner shares a practical need instead of receiving another well-meant idea they cannot use.",
        { confidence: 2, relationship: 2, reputation: 1 },
      ),
      pick(
        "Shop there when you can",
        "You make an intentional purchase and tell a neighbor why the place matters to you.",
        { money: -65, happiness: 1, reputation: 1 },
      ),
    ],
  ),
  card(
    "year-end-reflection",
    21,
    100,
    "Self-discovery",
    "A year-end reflection",
    "The year has been full. You take a quiet moment to think about what to carry forward and what to let go.",
    [
      pick(
        "Write down what you are proud of",
        "The list includes small things you nearly forgot. You feel more capable than this morning.",
        { happiness: 3, confidence: 4, skill: "reflection" },
      ),
      pick(
        "Choose one thing to stop doing",
        "You make a small boundary concrete and put it on the calendar.",
        { stress: -4, health: 1, confidence: 2 },
      ),
      pick(
        "Thank someone who showed up",
        "You send a message while the feeling is fresh. They tell you it meant a lot.",
        { relationship: 4, happiness: 3 },
      ),
    ],
    { repeatable: true },
  ),
  card(
    "passing-work",
    45,
    85,
    "Work & purpose",
    "Passing on the work",
    "A major project is ending. You can keep your expertise to yourself or bring a younger colleague into the next one.",
    [
      pick(
        "Invite them into planning",
        "They bring a perspective you had not considered. You both learn from working together.",
        { reputation: 3, relationship: 3, skill: "mentoring" },
      ),
      pick(
        "Document what you learned",
        "The notes make the next project easier for everyone, including you.",
        { smarts: 2, reputation: 2, skill: "knowledge sharing" },
      ),
      pick(
        "Take a break before the next thing",
        "You let the project end before filling the space. The pause gives you a new idea.",
        { health: 3, happiness: 2, stress: -3 },
      ),
    ],
  ),
  card(
    "routine-change",
    60,
    100,
    "Wellbeing",
    "A routine changes",
    "A familiar routine is no longer working. Your energy is different, and the old schedule feels too crowded.",
    [
      pick(
        "Adjust the routine around your energy",
        "You move important tasks to the hours you feel best and leave room for the rest.",
        { health: 3, happiness: 2, skill: "adaptability" },
      ),
      pick(
        "Make a plan with a friend",
        "A shared walk or meal gives the week a dependable point of connection.",
        { health: 2, relationship: 3 },
      ),
      pick(
        "Ask a professional for advice",
        "You get practical guidance instead of assuming you must push through alone.",
        { health: 4, confidence: 1 },
      ),
    ],
  ),
  card(
    "friend-hard-season",
    18,
    100,
    "Friendship",
    "Showing up after a hard season",
    "A friend has been having a difficult time and stopped replying. You want to help without making them manage your worry.",
    [
      pick(
        "Offer a specific, no-pressure favor",
        "You offer to drop off food on a day they choose. They accept without explaining everything.",
        { relationship: 4, happiness: 2, skill: "care" },
      ),
      pick(
        "Keep checking in gently",
        "You send a short note now and then without demanding a reply. Eventually, they answer.",
        { relationship: 3, confidence: 1 },
      ),
      pick(
        "Ask what kind of support they want",
        "They tell you what helps and what does not. You can be a friend without guessing.",
        { relationship: 5, confidence: 2 },
      ),
    ],
  ),
  card(
    "family-tradition",
    5,
    100,
    "Family & memory",
    "A tradition is changing",
    "A family tradition no longer works for everyone's circumstances. Some relatives want it to stay exactly as it was.",
    [
      pick(
        "Ask what part matters most",
        "You find the heart of the tradition and adapt the details so more people can join.",
        { relationship: 4, smarts: 1, skill: "adaptability" },
      ),
      pick(
        "Start a new version",
        "The first attempt is awkward and sweet. It becomes a tradition because you keep showing up.",
        { happiness: 4, relationship: 3 },
      ),
      pick(
        "Let this year be different",
        "You make room for change without calling it the end of the family story.",
        { confidence: 2, stress: -2 },
      ),
    ],
  ),
  card(
    "small-win",
    7,
    100,
    "Unexpected turns",
    "A small win",
    "Something you have been working at finally goes right. Nobody else may notice, but you know what it took.",
    [
      pick(
        "Celebrate with someone",
        "You tell a friend, and they are happier for you than you expected.",
        { happiness: 4, relationship: 2 },
      ),
      pick(
        "Write down what worked",
        "You notice the habits that got you here and make them easier to repeat.",
        { confidence: 3, smarts: 1, skill: "reflection" },
      ),
      pick(
        "Enjoy the moment quietly",
        "You let yourself feel proud without needing to turn the win into another plan.",
        { happiness: 3, health: 1 },
      ),
    ],
    { repeatable: true },
  ),
  card(
    "decision-next-step",
    18,
    100,
    "Self-discovery",
    "The decision you keep postponing",
    "A decision has been sitting on your list for months. You are waiting for certainty, but it has not arrived.",
    [
      pick(
        "Choose the smallest next step",
        "You do not decide everything today. You do one thing that makes the next choice clearer.",
        { confidence: 3, smarts: 1, skill: "decision making" },
      ),
      pick(
        "Ask someone to challenge your assumptions",
        "A trusted person asks questions you had avoided. The options look different afterward.",
        { smarts: 3, relationship: 2 },
      ),
      pick(
        "Set a date to revisit it",
        "You give yourself a real date instead of letting the decision occupy every quiet moment.",
        { stress: -3, confidence: 1 },
      ),
    ],
  ),
  card(
    "job-first-day",
    16,
    100,
    "Work & purpose",
    "The first day",
    "It is your first day at a new job. Nobody seems to know where anything is, including the person who hired you.",
    [
      pick(
        "Ask questions and take notes",
        "You find the right people and build yourself a small map of how the place works.",
        { smarts: 2, confidence: 2, skill: "onboarding" },
      ),
      pick(
        "Offer to help with a visible task",
        "You make yourself useful without pretending you understand everything yet.",
        { reputation: 2, relationship: 1 },
      ),
      pick(
        "Observe before volunteering",
        "You learn the team's rhythm and spot a simple improvement by the end of the day.",
        { smarts: 2, skill: "observation" },
      ),
    ],
    { repeatable: true },
  ),
  card(
    "school-club",
    9,
    20,
    "School",
    "The club fair",
    "The school club fair has more tables than you expected. You can join one activity this term, but you cannot try everything.",
    [
      pick(
        "Choose the club that scares you a little",
        "You are awkward at first, then start looking forward to the meetings.",
        { confidence: 3, relationship: 2, skill: "trying new things" },
      ),
      pick(
        "Join the subject you already love",
        "You meet people who can talk about the topic for hours without getting bored.",
        { smarts: 3, happiness: 2, relationship: 2 },
      ),
      pick(
        "Start something with a friend",
        "The first meeting has four people. That is enough to make it real.",
        { confidence: 3, relationship: 3, skill: "initiative" },
      ),
    ],
  ),
  card(
    "first-love",
    18,
    75,
    "Relationships",
    "A spark",
    "At a friend's get-together, you meet Alex. Conversation comes easily. They ask if you would like to get coffee sometime.",
    [
      pick(
        "Say yes to a date",
        "Coffee turns into a long walk. You agree to see each other again, taking things at a pace that feels right.",
        { happiness: 5, confidence: 2, partner: "Dating Alex" },
      ),
      pick(
        "Offer friendship",
        "You trade numbers and keep it friendly. There is no rush to make it something else.",
        { happiness: 2, confidence: 2, relationship: 2 },
      ),
      pick(
        "Politely decline",
        "You thank them for asking and head home. A quiet night in sounds good.",
        { happiness: 1 },
      ),
    ],
    { milestone: true },
  ),
  card(
    "career-pivot",
    25,
    80,
    "Work & purpose",
    "A door opens",
    "A former classmate tells you about an opening at a small company doing work you care about. It pays less, but the team seems great.",
    [
      pick(
        "Take the leap",
        "The first months are chaotic. Then you realize you are learning more than you have in years.",
        { happiness: 4, smarts: 2, money: -350, career: "Purpose-led work" },
      ),
      pick(
        "Stay with the steady job",
        "You choose the security you have earned. There is pride in knowing where you stand.",
        { happiness: 2, money: 500 },
      ),
      pick(
        "Ask for better terms",
        "They cannot match the salary, but offer a flexible schedule and training.",
        { confidence: 4, money: 200, skill: "negotiation" },
      ),
    ],
    { milestone: true },
  ),
  card(
    "home-choice",
    28,
    80,
    "Money & home",
    "Where do you want to land?",
    "A small place nearby is for sale. It is not perfect, but it could be yours. Buying would use most of your savings.",
    [
      pick(
        "Start saving for a down payment",
        "You tighten your budget and begin building toward a place of your own.",
        { happiness: 2, money: -500, home: "Saving for a home" },
      ),
      pick("Stay flexible and rent", "Your savings stay yours, and so does your freedom to move.", {
        happiness: 3,
        money: 350,
      }),
      pick(
        "Move to a new neighborhood",
        "A new routine and people you have not met yet give you a fresh start.",
        { happiness: 4, confidence: 2, money: -280, home: "New neighborhood" },
      ),
    ],
    { milestone: true },
  ),
  card(
    "midlife-turn",
    40,
    65,
    "A turning point",
    "The life you built",
    "A younger relative asks what you wish you had done differently. You notice the answer is more complicated than one thing.",
    [
      pick(
        "Make more room for people",
        "You start showing up: calls, dinners, ordinary afternoons. The connections deepen.",
        { happiness: 5, confidence: 2, relationship: 3 },
      ),
      pick(
        "Try something completely new",
        "You sign up for a class you kept putting off. Being a beginner feels freeing.",
        { smarts: 3, happiness: 4, skill: "new beginnings" },
      ),
      pick(
        "Keep building what works",
        "You appreciate the stability you have made and invest in it.",
        { happiness: 3, money: 700 },
      ),
    ],
    { milestone: true },
  ),
  card(
    "later-life-ambition",
    60,
    100,
    "Looking back",
    "A different kind of ambition",
    "You have more perspective now and a little more time. What do you want the coming years to hold?",
    [
      pick(
        "Mentor someone",
        "You share what you know without expecting anything back. Their excitement reminds you of your own beginnings.",
        { happiness: 4, reputation: 4, skill: "mentoring" },
      ),
      pick(
        "See more of the world",
        "You plan a trip you have talked about for years. The world is still full of firsts.",
        { happiness: 5, money: -450 },
      ),
      pick(
        "Get closer to home",
        "You spend more time with family, old friends, and the places that hold your memories.",
        { happiness: 4, health: 2, relationship: 2 },
      ),
    ],
    { milestone: true },
  ),
  card(
    "ordinary-kindness",
    4,
    100,
    "Unexpected turns",
    "A small kindness",
    "Someone notices that you could use a little help and offers it without making a fuss.",
    [
      pick(
        "Accept the kindness",
        "You let yourself receive help. The small moment lightens the day.",
        { happiness: 2, stress: -2 },
      ),
      pick(
        "Return the favor later",
        "You remember the gesture and pass it along when someone else needs it.",
        { happiness: 2, reputation: 1, trait: "generous" },
      ),
      pick(
        "Share a moment together",
        "A brief conversation turns an ordinary day into one you remember.",
        { confidence: 1, relationship: 1 },
      ),
    ],
    { repeatable: true },
  ),
  card(
    "ordinary-friction",
    5,
    100,
    "Everyday life",
    "A minor frustration",
    "A small thing goes wrong at exactly the moment you are already in a hurry.",
    [
      pick(
        "Pause and solve one thing at a time",
        "You take a breath, make a simple plan, and get through it without making the day worse.",
        { confidence: 1, stress: -1, skill: "composure" },
      ),
      pick(
        "Ask someone to lend a hand",
        "They help with the practical problem. You will return the favor another time.",
        { relationship: 1, stress: -1 },
      ),
      pick(
        "Let it go and change the plan",
        "You stop trying to force the original plan and find a workable alternative.",
        { happiness: 1, trait: "flexible" },
      ),
    ],
    { repeatable: true },
  ),

  card(
    "first-pocket-project",
    6,
    12,
    "Making",
    "A project of your own",
    "A cardboard box, some paint, and a free afternoon become an invitation to make something nobody assigned you.",
    [
      pick(
        "Build a tiny neighborhood",
        "The buildings lean, but each has a story. You recruit a cousin to make street signs.",
        { happiness: 4, smarts: 2, hobby: "model making", needs: { autonomy: 8, mastery: 7 } },
      ),
      pick(
        "Make a gift for someone",
        "You spend extra time on the details. Their delighted reaction stays with you.",
        { relationship: 3, confidence: 2, hobby: "crafting", needs: { belonging: 6, mastery: 5 } },
      ),
      pick(
        "Take it apart and experiment",
        "The original plan disappears. The odd little machine you make is more fun anyway.",
        { smarts: 3, trait: "inventive", hobby: "tinkering", needs: { autonomy: 7, mastery: 6 } },
      ),
    ],
  ),
  card(
    "friendship-boundary",
    10,
    19,
    "Friendship",
    "A joke that went too far",
    "A friend keeps teasing you about something you asked them not to bring up. The group laughs; you do not.",
    [
      pick(
        "Tell them plainly, one-on-one",
        "They look surprised, then apologize. The friendship feels more honest afterward.",
        {
          confidence: 4,
          relationship: 3,
          skill: "setting boundaries",
          needs: { belonging: 4, autonomy: 5 },
        },
      ),
      pick(
        "Ask another friend to back you up",
        "You do not have to carry the conversation alone. Your friend listens when they see you are serious.",
        { confidence: 2, relationship: 2, skill: "asking for support" },
      ),
      pick(
        "Step away from the group for now",
        "You give yourself breathing room and decide later what you want from this friendship.",
        { stress: -3, happiness: 1, needs: { rest: 3, autonomy: 4 } },
      ),
    ],
  ),
  card(
    "exam-week-tradeoff",
    14,
    20,
    "School",
    "Two deadlines, one weekend",
    "An exam and a group presentation land on the same Monday. Your friends have already made weekend plans.",
    [
      pick(
        "Make a realistic shared schedule",
        "You divide the project fairly and leave one evening free. It is not perfect, but it is yours.",
        { smarts: 3, stress: -2, skill: "planning", needs: { mastery: 6, security: 4 } },
      ),
      pick(
        "Ask the teacher for an extension",
        "The teacher grants one day after hearing the workload. Asking early matters.",
        { confidence: 3, stress: -4, skill: "self-advocacy", needs: { autonomy: 5 } },
      ),
      pick(
        "Keep the plans and accept a rougher result",
        "You protect your time with friends and learn that one grade is not the whole story.",
        { happiness: 4, relationship: 2, smarts: -1, needs: { belonging: 5, rest: 2 } },
      ),
    ],
  ),
  card(
    "roommate-rhythm",
    18,
    30,
    "Home",
    "Sharing a small place",
    "You and a roommate have different ideas about quiet, guests, and whose turn it is to buy dish soap.",
    [
      pick(
        "Write down a few shared agreements",
        "The list is not romantic, but it prevents the same argument next week.",
        { confidence: 2, stress: -3, skill: "negotiation", needs: { security: 6, autonomy: 4 } },
      ),
      pick(
        "Have a weekly check-in",
        "Ten minutes over tea catches small annoyances before they harden into resentment.",
        { relationship: 3, skill: "communication", needs: { belonging: 4, security: 3 } },
      ),
      pick(
        "Move when the lease ends",
        "You decide that peace at home is worth the hassle of finding another place.",
        {
          happiness: 3,
          money: -180,
          home: "A quieter shared home",
          needs: { rest: 6, autonomy: 6 },
        },
      ),
    ],
  ),
  card(
    "first-raise",
    20,
    55,
    "Work & purpose",
    "The raise conversation",
    "Your manager says the team is doing well, but your pay has not changed in two years. You have prepared notes about what you contribute.",
    [
      pick(
        "Ask directly for a review",
        "You describe your work and ask what a fair next step would look like. The answer is not instant, but the conversation is real.",
        { confidence: 4, money: 250, skill: "advocacy", needs: { security: 5, autonomy: 4 } },
      ),
      pick(
        "Ask for a development plan",
        "You agree on skills and a date to revisit compensation. You leave with something specific to work toward.",
        {
          smarts: 2,
          career: "Growth-track worker",
          skill: "career planning",
          needs: { mastery: 5, security: 4 },
        },
      ),
      pick(
        "Look quietly at other roles",
        "Updating your portfolio reminds you that this job is a choice, not the only door.",
        { stress: 2, confidence: 3, skill: "job search", needs: { autonomy: 6 } },
      ),
    ],
  ),
  card(
    "caregiving-calendar",
    24,
    60,
    "Family",
    "The calendar is full",
    "Someone you love needs more practical help for a while. You want to be there, but your own days are already crowded.",
    [
      pick(
        "Coordinate the family effort",
        "You make a shared calendar and ask each person to take one concrete task.",
        {
          relationship: 4,
          stress: -2,
          skill: "coordination",
          needs: { belonging: 5, security: 4 },
        },
      ),
      pick(
        "Set one reliable day to help",
        "A clear commitment is more sustainable than promising to be available every hour.",
        { relationship: 3, confidence: 2, needs: { autonomy: 4, belonging: 4 } },
      ),
      pick(
        "Find outside support together",
        "A community service fills a gap. Asking for help becomes part of caring, not its opposite.",
        { money: -90, stress: -4, skill: "resourcefulness", needs: { rest: 5, security: 5 } },
      ),
    ],
  ),
  card(
    "creative-block-again",
    16,
    70,
    "Making",
    "Nothing is coming out right",
    "You have been working on something personal and every attempt looks worse than the one before.",
    [
      pick(
        "Show a rough version to a trusted person",
        "Their questions help you see what is already working. You keep the parts that feel true.",
        {
          confidence: 3,
          relationship: 2,
          skill: "creative practice",
          hobby: "writing",
          needs: { mastery: 6, belonging: 3 },
        },
      ),
      pick(
        "Change the medium",
        "A walk, a sketch, or a few notes loosen the problem. The project moves sideways, then forward.",
        {
          happiness: 3,
          trait: "experimental",
          hobby: "creative practice",
          needs: { autonomy: 6, mastery: 4 },
        },
      ),
      pick(
        "Take a deliberate break",
        "You stop treating rest as failure. When you return, the work feels less like a test.",
        { stress: -5, health: 1, needs: { rest: 8 } },
      ),
    ],
  ),
  card(
    "unexpected-repair",
    18,
    90,
    "Money & home",
    "The repair cannot wait",
    "A leak appears under the sink on a week when the budget is already tight. A neighbor knows a reliable repair person.",
    [
      pick(
        "Get two quotes and prioritize the fix",
        "You compare costs and handle the urgent part first. The plan protects your buffer.",
        { money: -130, stress: -2, skill: "practical budgeting", needs: { security: 6 } },
      ),
      pick(
        "Ask the neighbor to teach you",
        "You learn the safe, simple fix together and know when to call a professional next time.",
        {
          money: -45,
          confidence: 3,
          skill: "home maintenance",
          needs: { mastery: 5, autonomy: 4 },
        },
      ),
      pick(
        "Use the emergency fund",
        "The repair is handled today. You set a small automatic amount to rebuild the cushion.",
        { money: -210, happiness: 1, needs: { security: 4 } },
      ),
    ],
  ),
  card(
    "old-friend-reconnect",
    20,
    85,
    "Friendship",
    "A message after years",
    "A name from an earlier chapter appears in your inbox. The message is warm, but neither of you knows where to begin.",
    [
      pick(
        "Suggest a short call",
        "You trade updates and remember how easy it once was to laugh together. You agree to keep the door open.",
        { happiness: 4, relationship: 3, needs: { belonging: 7 } },
      ),
      pick(
        "Reply honestly but slowly",
        "You explain that life is full and answer when you can. The reconnection finds its own pace.",
        { confidence: 2, stress: -1, needs: { autonomy: 3, belonging: 3 } },
      ),
      pick(
        "Wish them well without reopening it",
        "You appreciate the message and let the past stay kind without promising a new chapter.",
        { happiness: 1, trait: "self-aware", needs: { autonomy: 4 } },
      ),
    ],
  ),
  card(
    "community-garden",
    12,
    90,
    "Community",
    "An empty lot becomes a garden",
    "Neighbors are organizing a small garden on a vacant lot. They need people for watering, planning, and making it welcoming.",
    [
      pick(
        "Take a regular watering slot",
        "You meet people by showing up on ordinary Tuesdays. The first tomatoes are shared with everyone.",
        { relationship: 2, reputation: 2, hobby: "gardening", needs: { belonging: 6, purpose: 7 } },
      ),
      pick(
        "Help design an accessible path",
        "You listen to what people need and help make the space easier for more neighbors to use.",
        { confidence: 3, skill: "inclusive design", needs: { purpose: 8, mastery: 4 } },
      ),
      pick(
        "Donate supplies instead",
        "A smaller contribution fits your schedule. The project still benefits from what you can give.",
        { money: -35, reputation: 1, needs: { purpose: 4 } },
      ),
    ],
    { needGate: { key: "purpose", below: 35 } },
  ),
  card(
    "clinic-choice",
    18,
    90,
    "Health & wellbeing",
    "A check-in you keep postponing",
    "A recurring concern is not an emergency, but it has been on your mind. You can book a routine appointment, ask someone to go with you, or keep monitoring it.",
    [
      pick(
        "Book a routine appointment",
        "You get clearer information and a next step. The uncertainty was taking more energy than you realized.",
        { money: -55, stress: -4, skill: "health advocacy", needs: { security: 5, rest: 3 } },
      ),
      pick(
        "Ask a trusted person to come along",
        "Having company makes the appointment feel manageable. You still lead the conversation.",
        { relationship: 2, confidence: 2, needs: { belonging: 4, security: 3 } },
      ),
      pick(
        "Track it and set a date to review",
        "You note what changes and choose a clear point to seek advice if it persists.",
        { skill: "self-monitoring", needs: { autonomy: 3, security: 2 } },
      ),
    ],
  ),
  card(
    "job-values-conflict",
    22,
    75,
    "Work & purpose",
    "A task does not sit right",
    "A new assignment is legal and routine, but it conflicts with something you believe matters. The team is under pressure to finish quickly.",
    [
      pick(
        "Raise the concern with specifics",
        "You name the impact and suggest a workable alternative. The room is tense, but the question is now on the table.",
        {
          confidence: 4,
          reputation: 1,
          skill: "ethical judgment",
          needs: { autonomy: 7, purpose: 5 },
        },
      ),
      pick(
        "Ask a colleague how they see it",
        "Their perspective reveals a detail you missed. Together you find a better way to frame the concern.",
        { relationship: 2, smarts: 2, needs: { belonging: 4, mastery: 3 } },
      ),
      pick(
        "Request another assignment",
        "You explain that you cannot take this one on and offer to cover a different piece of work.",
        { stress: -2, confidence: 2, needs: { autonomy: 5, rest: 2 } },
      ),
    ],
  ),
  card(
    "teen-identity-choice",
    13,
    19,
    "Growing up",
    "Trying on a new version of yourself",
    "A change in music, clothes, interests, or the way you describe yourself feels important. You are deciding who gets to know first.",
    [
      pick(
        "Tell one person who has earned your trust",
        "They listen without demanding a perfect explanation. You feel a little more like yourself.",
        { confidence: 4, relationship: 3, needs: { belonging: 6, autonomy: 5 } },
      ),
      pick(
        "Explore privately first",
        "You take time to find the words and decide what feels comfortable sharing, and when.",
        { happiness: 2, smarts: 1, needs: { autonomy: 7, rest: 2 } },
      ),
      pick(
        "Find a supportive group",
        "A moderated youth group gives you language and peers without pressuring you to label anything.",
        { relationship: 2, confidence: 3, skill: "self-understanding", needs: { belonging: 7 } },
      ),
    ],
  ),
  card(
    "retirement-shape",
    55,
    90,
    "Work & purpose",
    "What will a week look like?",
    "Retirement or reduced work is becoming real. You are excited for the space and unsure what will give the days their shape.",
    [
      pick(
        "Build a loose weekly rhythm",
        "You make room for movement, people, and one thing you are curious about. There is structure without a new boss.",
        { happiness: 4, health: 2, needs: { rest: 5, autonomy: 5 } },
      ),
      pick(
        "Mentor someone starting out",
        "You offer practical lessons and let them find their own style. Their questions make you reconsider what you know.",
        { reputation: 3, skill: "mentoring", needs: { purpose: 8, belonging: 3 } },
      ),
      pick(
        "Try several things before deciding",
        "You give yourself permission to be a beginner again and keep only what feels alive.",
        { confidence: 3, hobby: "lifelong curiosity", needs: { autonomy: 7, mastery: 4 } },
      ),
    ],
  ),
  card(
    "family-recipe-afternoon",
    15,
    100,
    "Family & memory",
    "The recipe with no measurements",
    "A relative makes a dish from memory and cannot say how much of anything goes in. You have a free afternoon to learn it together.",
    [
      pick(
        "Write down the steps as you cook",
        "The recipe becomes a little more shareable without losing the stories attached to it.",
        {
          relationship: 3,
          skill: "family cooking",
          hobby: "cooking",
          needs: { belonging: 5, mastery: 4 },
        },
      ),
      pick(
        "Record their stories instead",
        "You capture the detours and laughter too. The dish matters, but so does the voice explaining it.",
        { happiness: 3, trait: "sentimental", needs: { belonging: 7 } },
      ),
      pick(
        "Invite younger relatives to join",
        "Everyone takes a small job. The kitchen gets messy, and the tradition gets more room to change.",
        { relationship: 4, reputation: 1, needs: { belonging: 6, purpose: 3 } },
      ),
    ],
  ),
  card(
    "local-election",
    18,
    100,
    "Community",
    "A local decision affects your block",
    "A public meeting is discussing a change to a nearby park. People disagree about access, noise, and what the neighborhood needs.",
    [
      pick(
        "Attend and listen before speaking",
        "You learn who uses the park at different hours and ask a question grounded in those experiences.",
        { confidence: 2, smarts: 2, skill: "civic listening", needs: { purpose: 5, mastery: 3 } },
      ),
      pick(
        "Organize a small listening circle",
        "A few neighbors compare concerns and find one request they can support together.",
        {
          reputation: 2,
          relationship: 2,
          skill: "organizing",
          needs: { belonging: 4, purpose: 7 },
        },
      ),
      pick(
        "Send a concise written comment",
        "You explain what matters to you and suggest a practical compromise. It takes less time than attending.",
        { confidence: 2, needs: { autonomy: 3, purpose: 4 } },
      ),
    ],
  ),
  card(
    "caregiver-overload",
    25,
    90,
    "Health & wellbeing",
    "You are running on empty",
    "You have been handling work, errands, and other people's needs. A friend notices you have cancelled your own plans several times.",
    [
      pick(
        "Accept a practical offer of help",
        "They take one errand off your list. You use the saved hour to sleep, not catch up.",
        { stress: -7, health: 2, relationship: 2, needs: { rest: 10, belonging: 4 } },
      ),
      pick(
        "Set a boundary for this week",
        "You tell people what you can and cannot take on. Some plans change, and your breathing gets easier.",
        { confidence: 3, stress: -4, skill: "boundaries", needs: { autonomy: 7, rest: 5 } },
      ),
      pick(
        "Talk with a professional about support",
        "You learn what help is available and make a small plan that does not depend on willpower alone.",
        { money: -60, stress: -5, skill: "support seeking", needs: { security: 5, rest: 5 } },
      ),
    ],
    { needGate: { key: "rest", below: 32 } },
  ),
  card(
    "side-hustle-or-sleep",
    18,
    70,
    "Work & purpose",
    "One more commitment?",
    "A paid side project arrives just as you have started getting your evenings back. The money would help, but the calendar is already full.",
    [
      pick(
        "Take a smaller, clearly scoped version",
        "You agree on limits and a finish date. The extra income helps without taking every evening.",
        {
          money: 180,
          stress: 2,
          skill: "scope setting",
          needs: { security: 5, autonomy: 3, rest: -3 },
        },
      ),
      pick(
        "Decline and protect your recovery time",
        "You pass without apologizing for needing room in your life. The client finds another option.",
        { health: 2, happiness: 2, needs: { rest: 8, autonomy: 4 } },
      ),
      pick(
        "Ask for a later start",
        "You negotiate a start after your current commitment ends. The work stays possible without piling on now.",
        { confidence: 2, skill: "negotiation", needs: { security: 3, rest: 3 } },
      ),
    ],
  ),
  card(
    "empty-nest-shift",
    42,
    75,
    "Family",
    "The house has changed",
    "A child or younger relative has moved out. You are proud of them, and the familiar rhythm at home has shifted.",
    [
      pick(
        "Make a new ritual for the two of you",
        "A standing call or shared meal gives the relationship a new shape instead of trying to freeze the old one.",
        { relationship: 3, happiness: 3, needs: { belonging: 6, autonomy: 3 } },
      ),
      pick(
        "Put energy into a long-delayed interest",
        "You reclaim a corner of the week for something you set aside when life was crowded.",
        { happiness: 3, hobby: "personal project", needs: { autonomy: 7, mastery: 4 } },
      ),
      pick(
        "Let the change feel complicated",
        "You talk honestly about missing them and being glad they are finding their way. Both things can be true.",
        { confidence: 2, stress: -2, needs: { belonging: 4, rest: 3 } },
      ),
    ],
  ),
  card(
    "weather-disruption",
    8,
    100,
    "Community",
    "A rough week for the neighborhood",
    "A storm has disrupted transit and left a few neighbors without power. The local center is coordinating check-ins and supplies.",
    [
      pick(
        "Check on someone nearby",
        "You share what you have and find out who needs a ride to the community center.",
        { relationship: 2, reputation: 2, needs: { belonging: 5, purpose: 5 } },
      ),
      pick(
        "Help sort donated supplies",
        "The work is practical and coordinated. You meet people you had only waved to before.",
        { confidence: 2, skill: "community response", needs: { purpose: 6, mastery: 3 } },
      ),
      pick(
        "Keep your household safe and informed",
        "You prepare essentials and share reliable updates with family. Being useful starts at home.",
        { stress: -2, skill: "preparedness", needs: { security: 8, rest: 2 } },
      ),
    ],
  ),
  card(
    "child-club-choice",
    12,
    70,
    "Family",
    "A club your child wants to quit",
    "Your child has enjoyed a school club for months, but the group no longer feels welcoming. They ask whether they can stop going.",
    [
      pick(
        "Listen and let them choose",
        "They decide to take a break. You tell them they can change their mind without having to defend it.",
        { relationship: 4, confidence: 2, needs: { autonomy: 4, belonging: 3 } },
      ),
      pick(
        "Help them talk to the leader",
        "Their concern is heard, and the leader offers a different role. Your child chooses whether to try it.",
        { relationship: 3, skill: "advocacy", needs: { autonomy: 3, mastery: 2 } },
      ),
      pick(
        "Explore a different activity together",
        "A new class is less about replacing the old one than finding a place that fits now.",
        { money: -35, happiness: 2, needs: { belonging: 4, autonomy: 3 } },
      ),
    ],
    { dependentAge: { min: 7, max: 14 } },
  ),
  card(
    "adult-child-distance",
    35,
    100,
    "Family",
    "A new city, a new chapter",
    "Your adult child has an opportunity far away. They are excited and worried that choosing it might hurt you.",
    [
      pick(
        "Tell them you want them to choose freely",
        "You talk through how to stay close across distance. Pride and missing them can exist together.",
        { relationship: 5, happiness: 3, needs: { belonging: 4, autonomy: 3 } },
      ),
      pick(
        "Ask for a practical plan to stay in touch",
        "You settle on a rhythm that works for both of you rather than making promises no one can keep.",
        { relationship: 3, skill: "family communication", needs: { security: 3, belonging: 4 } },
      ),
      pick(
        "Share your sadness without asking them to fix it",
        "They understand that you will miss them, and that their life is still theirs to lead.",
        { confidence: 3, relationship: 2, needs: { belonging: 3, autonomy: 2 } },
      ),
    ],
    { dependentAge: { min: 18, max: 100 } },
  ),
  card(
    "photo-walk-exhibit",
    13,
    100,
    "Hobby & making",
    "Someone wants to show your photos",
    "A local library is hosting a small community display. Someone has seen your photographs and asks if you would lend a few for the wall.",
    [
      pick(
        "Choose a set that tells one small story",
        "You edit carefully and keep the images that feel honest. Neighbors recognize places they pass every day.",
        {
          confidence: 3,
          reputation: 2,
          skill: "visual storytelling",
          needs: { mastery: 4, purpose: 3 },
        },
      ),
      pick(
        "Ask a friend to curate with you",
        "You hear what they notice and see your work differently. The display feels like a conversation.",
        { relationship: 3, happiness: 2, needs: { belonging: 4, mastery: 3 } },
      ),
      pick(
        "Keep the pictures private this time",
        "You decline kindly. The hobby belongs to you whether anyone sees the results or not.",
        { happiness: 2, needs: { autonomy: 4, rest: 2 } },
      ),
    ],
    { hobbyGate: { name: "photography", level: 2 } },
  ),
  card(
    "writing-circle-reading",
    16,
    100,
    "Hobby & making",
    "Read a page aloud",
    "A small writing group invites you to share a page. You have revised it enough times that you cannot tell whether it is finished.",
    [
      pick(
        "Read the imperfect draft",
        "The room listens. One question opens a door you had not noticed in the piece.",
        { confidence: 4, skill: "revision", needs: { mastery: 4, belonging: 3 } },
      ),
      pick(
        "Share a short passage instead",
        "You choose the part you trust. It is enough to start a real conversation.",
        { confidence: 2, relationship: 2, needs: { autonomy: 3, belonging: 2 } },
      ),
      pick(
        "Offer thoughtful feedback to someone else",
        "You make space for another writer and learn from what they are trying to do.",
        { reputation: 1, smarts: 2, needs: { purpose: 3, mastery: 2 } },
      ),
    ],
    { hobbyGate: { name: "writing", level: 2 } },
  ),
  card(
    "late-life-friendship",
    60,
    100,
    "Friendship",
    "An invitation you nearly ignore",
    "A notice for a local class or club sits on the table. You have been meaning to meet people outside your usual routine.",
    [
      pick(
        "Go once, with no promise to continue",
        "The first meeting is a little awkward. One person shares a book recommendation and asks your opinion.",
        { confidence: 3, relationship: 2, needs: { belonging: 6, autonomy: 4 } },
      ),
      pick(
        "Invite someone you already know",
        "Going together makes it easier to arrive. You both discover you are beginners at something again.",
        { happiness: 3, relationship: 3, needs: { belonging: 5, mastery: 3 } },
      ),
      pick(
        "Choose a quieter way to contribute",
        "You help with a task behind the scenes. Connection can grow without needing to be the loudest person in the room.",
        { reputation: 2, skill: "quiet leadership", needs: { purpose: 5, autonomy: 3 } },
      ),
    ],
  ),
  card(
    "credit-for-the-work",
    18,
    80,
    "Work & purpose",
    "A colleague presents your work as theirs",
    "In a team meeting, someone describes a plan you developed without mentioning your contribution. They may be nervous, careless, or both.",
    [
      pick(
        "Add your context calmly",
        "You build on the idea and explain the part you led. The room gets a clearer picture without a public fight.",
        {
          confidence: 3,
          reputation: 2,
          skill: "credit sharing",
          needs: { autonomy: 4, security: 3 },
        },
      ),
      pick(
        "Talk to them afterward",
        "You explain how it landed and agree on how to present shared work next time.",
        { relationship: 2, skill: "direct feedback", needs: { belonging: 2, autonomy: 4 } },
      ),
      pick(
        "Document your contributions",
        "You keep a clear record and ask your manager how the team can make ownership visible.",
        { skill: "workplace advocacy", stress: 1, needs: { security: 5 } },
      ),
    ],
  ),
  card(
    "training-budget-cut",
    20,
    65,
    "Work & purpose",
    "The training budget disappeared",
    "A course that would help you grow has been paused. Your manager says the team cannot pay for it this year, but has not ruled out other routes.",
    [
      pick(
        "Ask about a smaller learning project",
        "A colleague agrees to share what they know over a few focused sessions. You make progress without waiting for a budget.",
        { smarts: 3, skill: "peer learning", needs: { mastery: 6, belonging: 2 } },
      ),
      pick(
        "Look for a community scholarship",
        "You find a local program with limited seats and prepare a short application.",
        { confidence: 2, skill: "resourcefulness", needs: { autonomy: 3, mastery: 4 } },
      ),
      pick(
        "Revisit it during your next review",
        "You ask for a date to discuss it again and what evidence would support the request.",
        { confidence: 2, stress: -1, needs: { security: 3 } },
      ),
    ],
  ),
  card(
    "first-shift-mistake",
    15,
    30,
    "Work & purpose",
    "A mistake on a busy shift",
    "You enter the wrong detail during a rush. A coworker catches it before it causes trouble, but you feel your face heat up.",
    [
      pick(
        "Own it and correct the record",
        "You fix the detail and ask what check would help you catch it next time.",
        { confidence: 3, skill: "quality checks", needs: { mastery: 4, security: 2 } },
      ),
      pick(
        "Ask the coworker to show you their routine",
        "They walk through their method without making you feel foolish. The next rush feels more manageable.",
        { relationship: 2, smarts: 2, needs: { belonging: 3, mastery: 3 } },
      ),
      pick(
        "Take a minute, then return",
        "A brief pause lets you settle before you finish the shift. One mistake does not define your work.",
        { stress: -3, happiness: 1, needs: { rest: 4, autonomy: 2 } },
      ),
    ],
  ),
  card(
    "landlord-renewal-terms",
    20,
    85,
    "Money & home",
    "The renewal offer is complicated",
    "Your lease renewal adds a fee and changes the notice period. The language is dense, and you do not want to agree before you understand it.",
    [
      pick(
        "Ask for the terms in plain language",
        "The property manager explains the fees and sends a cleaner summary. You can compare the real costs now.",
        { confidence: 2, skill: "tenant advocacy", needs: { security: 6, autonomy: 3 } },
      ),
      pick(
        "Compare another housing option",
        "You check a few realistic alternatives before deciding whether staying is worth the price.",
        { smarts: 2, stress: 1, needs: { autonomy: 5, security: 2 } },
      ),
      pick(
        "Talk it over with someone you trust",
        "They help you list questions, but leave the decision in your hands.",
        { relationship: 2, needs: { belonging: 3, security: 3 } },
      ),
    ],
  ),
  card(
    "shared-savings-choice",
    20,
    90,
    "Money & home",
    "A relative asks to borrow from your cushion",
    "Someone you care about has an urgent expense. They ask to borrow money you set aside for your own rent and emergencies.",
    [
      pick(
        "Offer an amount you can truly spare",
        "You agree on a smaller contribution and make clear it is a gift, not money you need back next week.",
        { money: -120, relationship: 3, needs: { belonging: 3, security: -2 } },
      ),
      pick(
        "Help them find another resource",
        "You look up a local service together. You stay present without putting your own bills at risk.",
        { skill: "resource navigation", relationship: 2, needs: { purpose: 3, security: 4 } },
      ),
      pick(
        "Say no with care and clarity",
        "The answer is hard to give. You explain what you can and cannot do without blaming them for asking.",
        { confidence: 3, stress: -1, needs: { autonomy: 5, security: 3 } },
      ),
    ],
  ),
  card(
    "windfall-with-a-plan",
    18,
    95,
    "Money & home",
    "Money you did not expect",
    "A refund and a small work bonus arrive in the same month. It is enough to make a difference, but not enough to solve every problem at once.",
    [
      pick(
        "Pay down the highest-cost debt",
        "The balance drops and the next bill looks less intimidating.",
        { money: -180, debt: -320, stress: -2, needs: { security: 7 } },
      ),
      pick(
        "Split it between savings and something joyful",
        "You protect part of the cushion and let yourself enjoy part of the surprise.",
        { money: 90, happiness: 3, needs: { security: 4, rest: 2 } },
      ),
      pick(
        "Invest in a skill or useful tool",
        "The purchase has a clear purpose and could open up future work or make daily life easier.",
        {
          money: -140,
          smarts: 2,
          skill: "intentional spending",
          needs: { mastery: 5, autonomy: 3 },
        },
      ),
    ],
  ),
  card(
    "friend-needs-a-room",
    18,
    80,
    "Friendship & home",
    "A friend needs somewhere to stay",
    "A close friend has to leave their current housing unexpectedly. They ask to stay with you while they sort out a next step.",
    [
      pick(
        "Offer a short stay with a clear check-in date",
        "You agree on a time to review the arrangement and what each of you needs at home.",
        { relationship: 4, stress: 2, needs: { belonging: 5, security: -3 } },
      ),
      pick(
        "Help them call other supports",
        "You make calls together and find a safer option that fits more than one person's needs.",
        { relationship: 3, skill: "asking for help", needs: { purpose: 4, security: 3 } },
      ),
      pick(
        "Be honest that you cannot host",
        "You care about them, but your space or finances cannot stretch that far. You offer another kind of support.",
        { confidence: 2, stress: -1, needs: { autonomy: 4, belonging: 2 } },
      ),
    ],
  ),
  card(
    "friendship-distance-reset",
    16,
    90,
    "Friendship",
    "The friendship feels one-sided",
    "You are usually the one who starts conversations and makes plans. You miss your friend, but the pattern is beginning to hurt.",
    [
      pick(
        "Tell them what you have noticed",
        "They explain what has been going on. You agree on a way to stay connected that does not rely on one person doing all the work.",
        { confidence: 3, relationship: 3, needs: { belonging: 4, autonomy: 2 } },
      ),
      pick(
        "Pause initiating for a while",
        "You put the energy somewhere else and see what happens without turning it into a test.",
        { stress: -2, happiness: 1, needs: { autonomy: 4, rest: 2 } },
      ),
      pick(
        "Name that you need a different kind of friendship",
        "You do not erase the good memories, but you stop pretending the current arrangement is enough.",
        { confidence: 3, stress: 1, needs: { autonomy: 5 } },
      ),
    ],
  ),
  card(
    "adult-relationship-pace",
    18,
    90,
    "Relationships",
    "You want different timelines",
    "You and your adult partner care about each other, but one of you wants a major commitment sooner than the other. Neither wants to pressure the other into saying yes.",
    [
      pick(
        "Agree on a time to revisit it",
        "You share what commitment means to each of you and set a date to talk again without treating it as a deadline.",
        { relationship: 4, confidence: 2, needs: { autonomy: 4, belonging: 3 } },
      ),
      pick(
        "Choose a smaller next step together",
        "You make one decision you both feel ready for, leaving the bigger question open.",
        { relationship: 3, happiness: 2, needs: { security: 3, belonging: 3 } },
      ),
      pick(
        "Accept that the mismatch may be real",
        "The conversation is sad and respectful. You do not turn a difference in timing into a verdict on either person.",
        { confidence: 4, happiness: -2, partner: "Single", needs: { autonomy: 5 } },
      ),
    ],
  ),
  card(
    "privacy-before-posting",
    12,
    75,
    "Relationships & community",
    "A photo someone wants to post",
    "A group picture captures a funny moment. One person in it looks uncomfortable and asks if the photo can stay private.",
    [
      pick(
        "Ask everyone before sharing",
        "The group agrees that consent matters more than getting a quick laugh online.",
        {
          confidence: 2,
          reputation: 1,
          skill: "digital boundaries",
          needs: { belonging: 3, autonomy: 4 },
        },
      ),
      pick(
        "Share a different photo",
        "You choose an image everyone is comfortable with and keep the original among the people who were there.",
        { happiness: 2, relationship: 2, needs: { belonging: 3 } },
      ),
      pick(
        "Back up the person who said no",
        "You make sure the request is respected, even when the group would rather move on.",
        { confidence: 4, trait: "respectful", needs: { purpose: 2, autonomy: 4 } },
      ),
    ],
  ),
  card(
    "child-learning-support",
    28,
    75,
    "Family & school",
    "Your child learns differently",
    "A teacher says your child understands the material but is struggling with the way the class is organized. They ask what support might help.",
    [
      pick(
        "Ask your child what works for them",
        "They describe a strategy they already use. You bring their perspective into the school meeting.",
        { relationship: 4, skill: "learning advocacy", needs: { autonomy: 4, belonging: 3 } },
      ),
      pick(
        "Request a practical support plan",
        "The teacher agrees to try a few small changes and check whether they help before adding more.",
        { confidence: 3, smarts: 1, needs: { security: 4, mastery: 2 } },
      ),
      pick(
        "Find another family to compare notes",
        "You trade ideas without treating another child's experience as a guaranteed answer.",
        { relationship: 2, skill: "peer support", needs: { belonging: 4 } },
      ),
    ],
    { dependentAge: { min: 6, max: 17 } },
  ),
  card(
    "teen-first-job-boundary",
    12,
    19,
    "Family & growing up",
    "Your teenager wants a job",
    "Your teen wants to work a few hours a week. They are excited about having their own money, and you are thinking about school, safety, and rest.",
    [
      pick(
        "Help them set limits before they start",
        "Together you agree on hours, transport, and what to do if the job starts crowding out sleep or school.",
        { relationship: 3, skill: "work-life planning", needs: { security: 4, autonomy: 3 } },
      ),
      pick(
        "Support a trial period",
        "They try a short schedule and agree to review how it is affecting the rest of their week.",
        { relationship: 2, confidence: 1, needs: { autonomy: 4, mastery: 2 } },
      ),
      pick(
        "Explain why you are worried and listen back",
        "You talk through practical concerns without dismissing their wish to be trusted with more independence.",
        { relationship: 3, confidence: 2, needs: { belonging: 3, security: 2 } },
      ),
    ],
    { dependentAge: { min: 13, max: 17 } },
  ),
  card(
    "elder-care-sibling-load",
    32,
    90,
    "Family & care",
    "The care work is not being shared",
    "A parent needs help more often. You have taken on most of the appointments and errands, while your sibling says they are too busy to do much.",
    [
      pick(
        "Ask for specific commitments",
        "You name the tasks and ask which ones your sibling can reliably take. The conversation is tense but clearer.",
        { confidence: 3, relationship: 2, needs: { autonomy: 4, security: 3 } },
      ),
      pick(
        "Bring in a neutral coordinator",
        "A community worker helps your family make a plan based on everyone's actual capacity.",
        { money: -45, stress: -3, skill: "care coordination", needs: { rest: 4, security: 4 } },
      ),
      pick(
        "Reduce your own commitment to something sustainable",
        "You stop promising what you cannot keep doing. The family has to make a different plan.",
        { stress: -4, health: 1, needs: { rest: 5, autonomy: 4 } },
      ),
    ],
  ),
  card(
    "community-project-credit",
    14,
    100,
    "Community",
    "The project has your name on it",
    "A neighborhood project is being celebrated, but the public post credits only the organizer. Several people contributed, including you.",
    [
      pick(
        "Ask that the whole team be named",
        "The organizer updates the post. The recognition feels better when it reflects how the work happened.",
        {
          confidence: 3,
          reputation: 2,
          skill: "shared leadership",
          needs: { purpose: 4, autonomy: 3 },
        },
      ),
      pick(
        "Thank the people who helped you",
        "You name their work publicly and send a private note to the organizer about future credit.",
        { relationship: 3, reputation: 1, needs: { belonging: 3, purpose: 2 } },
      ),
      pick(
        "Decide the work mattered more than the post",
        "You let this one pass, while noticing what you would want to be different next time.",
        { happiness: 1, needs: { autonomy: 2 } },
      ),
    ],
  ),
  card(
    "culture-sharing-invitation",
    10,
    100,
    "Community & belonging",
    "An invitation to share a tradition",
    "A school or neighborhood group asks whether you would share a tradition that matters to your family. You want to honor it without feeling like a spokesperson for everyone who shares your background.",
    [
      pick(
        "Share one personal story, on your terms",
        "You explain what the tradition means in your own family and make clear that other families may do it differently.",
        { confidence: 3, reputation: 2, needs: { purpose: 4, autonomy: 4 } },
      ),
      pick(
        "Invite a relative to share with you",
        "The conversation becomes a family memory, not a presentation you have to carry alone.",
        { relationship: 3, skill: "storytelling", needs: { belonging: 4, mastery: 2 } },
      ),
      pick(
        "Decline and suggest another participant",
        "You explain that you would rather not represent a whole community. The group finds another way to learn.",
        { confidence: 2, stress: -1, needs: { autonomy: 4 } },
      ),
    ],
  ),
  card(
    "return-to-study-after-work",
    25,
    75,
    "Education & work",
    "Back in a classroom after years away",
    "A training program could open a new path, but you have not been a student in a long time. Work and family will not pause while you learn.",
    [
      pick(
        "Take one course first",
        "You start with a manageable commitment and learn how to fit study around the rest of your life.",
        {
          smarts: 3,
          money: -120,
          skill: "adult learning",
          needs: { mastery: 5, autonomy: 3, rest: -2 },
        },
      ),
      pick(
        "Ask your employer about flexible hours",
        "The schedule changes slightly, and the course becomes possible without pretending you have extra hours in the day.",
        { confidence: 2, career: "Training-track employee", needs: { security: 3, mastery: 3 } },
      ),
      pick(
        "Wait and build a savings buffer",
        "You set a target amount and a review date, making the pause a plan rather than a quiet surrender.",
        { money: 100, skill: "planning", needs: { security: 5 } },
      ),
    ],
  ),
  card(
    "hobby-showcase-nerves",
    8,
    100,
    "Hobby & making",
    "The garden club wants to show your plot",
    "You have spent months tending a small plot. Now the community garden is holding an open day, but the thought of people judging your work makes you want to stay home.",
    [
      pick(
        "Share one piece and leave room to breathe",
        "You show a single piece, stay for the part you enjoy, and head home when you have had enough.",
        { confidence: 3, reputation: 1, needs: { mastery: 3, autonomy: 4 } },
      ),
      pick(
        "Invite someone supportive",
        "Their familiar face makes the room feel less like a test and more like a place to share something you love.",
        { relationship: 2, confidence: 2, needs: { belonging: 3, mastery: 2 } },
      ),
      pick(
        "Skip this time and keep practicing",
        "You decide your hobby does not owe anyone a performance. You can choose another chance later.",
        { happiness: 2, needs: { autonomy: 4, rest: 2 } },
      ),
    ],
    { hobbyGate: { name: "gardening", level: 2 } },
  ),
  card(
    "school-transfer-map",
    8,
    17,
    "School & change",
    "Finding your place after a transfer",
    "You start at a new school halfway through the year. The timetable makes sense on paper, but every hallway seems to have its own rules.",
    [
      pick(
        "Ask a student guide to show you around",
        "You learn the shortcuts and get an introduction to two people who like the same lunch spot.",
        {
          confidence: 3,
          relationship: 2,
          skill: "navigation",
          needs: { belonging: 5, security: 2 },
        },
      ),
      pick(
        "Keep your old routine for a week",
        "Familiar music and a packed lunch give the new day one steady point while you observe.",
        { stress: -2, needs: { rest: 3, autonomy: 2 } },
      ),
      pick(
        "Join one activity that meets after class",
        "Having a shared task makes conversation less awkward. By the second meeting, you know a few names.",
        { happiness: 2, skill: "joining in", needs: { belonging: 4, mastery: 2 } },
      ),
    ],
  ),
  card(
    "teacher-sees-strength",
    7,
    18,
    "School",
    "A teacher notices what you do well",
    "A teacher asks if you would like to help with a project because they noticed how you explain things to other students.",
    [
      pick(
        "Say yes and ask what the commitment involves",
        "You take the opportunity without promising more time than you have.",
        { confidence: 3, skill: "peer teaching", needs: { mastery: 4, autonomy: 2 } },
      ),
      pick(
        "Recommend a classmate who deserves a chance",
        "You make space for someone else and offer to work alongside them.",
        { relationship: 3, trait: "generous", needs: { belonging: 3, purpose: 2 } },
      ),
      pick(
        "Decline for this term",
        "You explain that your schedule is full. The teacher respects the answer and leaves the door open.",
        { stress: -1, needs: { rest: 3, autonomy: 3 } },
      ),
    ],
  ),
  card(
    "school-budget-change",
    12,
    19,
    "Education",
    "The fee changed after you signed up",
    "A school activity adds a fee halfway through the term. You want to stay, but your family has to weigh the cost against other plans.",
    [
      pick(
        "Ask whether there is a fee waiver",
        "The office explains a quiet assistance option. Asking does not require your family to share more than necessary.",
        { confidence: 2, skill: "resource seeking", needs: { security: 4, autonomy: 2 } },
      ),
      pick(
        "Offer to help with a task instead",
        "The organizer finds a volunteer role that covers part of the fee and teaches you how the event works.",
        { relationship: 2, skill: "event support", needs: { purpose: 4, mastery: 2 } },
      ),
      pick(
        "Step back without blaming yourself",
        "You choose the activity that fits the budget now and keep the interest alive another way.",
        { happiness: 1, stress: -2, needs: { security: 3, autonomy: 2 } },
      ),
    ],
  ),
  card(
    "first-public-transport",
    11,
    18,
    "Growing up",
    "Your first solo trip across town",
    "You need to cross town for a class or activity. The route is manageable, but you have never made the trip alone.",
    [
      pick(
        "Practice the route with someone first",
        "You learn where to transfer and what to do if you miss a stop. The second trip feels like yours.",
        { confidence: 4, skill: "transit confidence", needs: { security: 5, autonomy: 3 } },
      ),
      pick(
        "Plan it carefully and go",
        "You check the timetable, keep a backup route, and arrive with time to spare.",
        { smarts: 2, skill: "route planning", needs: { autonomy: 5, mastery: 2 } },
      ),
      pick(
        "Ask if the meeting can be remote this time",
        "The organizer says yes. You can try the trip another day when the stakes feel lower.",
        { stress: -2, needs: { rest: 2, autonomy: 2 } },
      ),
    ],
  ),
  card(
    "school-record-correction",
    15,
    24,
    "Education",
    "A mistake in your application",
    "A training program says one of your school records is missing. You know you submitted it, and the deadline is close.",
    [
      pick(
        "Call and ask them to check the file",
        "A staff member finds the document under a different name and updates the application.",
        {
          confidence: 3,
          skill: "administrative follow-through",
          needs: { security: 4, autonomy: 3 },
        },
      ),
      pick(
        "Ask your school to resend it",
        "The office sends a verified copy and explains how to track future records.",
        { relationship: 1, stress: -1, needs: { security: 3 } },
      ),
      pick(
        "Submit a backup copy and keep a record",
        "You send the copy with a short note and save proof of delivery for your own files.",
        { smarts: 2, skill: "documentation", needs: { mastery: 2, security: 3 } },
      ),
    ],
  ),
  card(
    "apprenticeship-interview",
    16,
    30,
    "Work & purpose",
    "A practical apprenticeship interview",
    "A local workshop invites you to talk about an apprenticeship. They care more about reliability and curiosity than polished answers.",
    [
      pick(
        "Bring a small project you made",
        "You talk about what went wrong and how you fixed it. The supervisor likes your honesty.",
        {
          confidence: 3,
          skill: "craft practice",
          career: "Apprenticeship candidate",
          needs: { mastery: 4, autonomy: 2 },
        },
      ),
      pick(
        "Ask what a normal week looks like",
        "The conversation becomes concrete: hours, supervision, pay, and how mistakes are handled.",
        { smarts: 2, skill: "interview questions", needs: { security: 4, autonomy: 3 } },
      ),
      pick(
        "Request time to compare the offer",
        "You say you are interested but want to review the schedule with your family before answering.",
        { confidence: 2, needs: { autonomy: 4, security: 2 } },
      ),
    ],
  ),
  card(
    "first-team-lead",
    24,
    70,
    "Work & purpose",
    "Your first day leading the team",
    "You are responsible for a small project now. The team knows the work better than you do, and one person is waiting to see how you handle that.",
    [
      pick(
        "Ask the team what would make the work smoother",
        "You learn what is already working before changing anything. People begin to bring you problems earlier.",
        { reputation: 2, skill: "facilitation", needs: { belonging: 4, mastery: 3 } },
      ),
      pick(
        "Set a clear goal and invite pushback",
        "The team leaves with direction and a way to raise concerns before the deadline.",
        { confidence: 3, skill: "team leadership", needs: { autonomy: 3, security: 3 } },
      ),
      pick(
        "Ask an experienced lead to mentor you",
        "You get a private sounding board. Delegating becomes a skill instead of a guess.",
        { relationship: 2, skill: "delegation", needs: { mastery: 4, belonging: 2 } },
      ),
    ],
  ),
  card(
    "workplace-reorganization",
    25,
    75,
    "Work & purpose",
    "The organization is changing shape",
    "A reorganization moves people between teams. Your manager cannot promise exactly what your role will look like next quarter.",
    [
      pick(
        "Ask for the decisions and dates that are known",
        "You get a timeline and a list of what is still uncertain. It is not a guarantee, but it is something to plan around.",
        { confidence: 2, skill: "change navigation", needs: { security: 5 } },
      ),
      pick(
        "Talk with colleagues about shared priorities",
        "You find a few people who want to keep the important work visible through the transition.",
        { relationship: 2, reputation: 1, needs: { belonging: 3, purpose: 2 } },
      ),
      pick(
        "Update your options without panic-applying",
        "You refresh your portfolio and decide what conditions would make a move worthwhile.",
        { skill: "career reflection", needs: { autonomy: 5, security: 2 } },
      ),
    ],
  ),
  card(
    "mentor-disagrees",
    18,
    80,
    "Work & purpose",
    "Your mentor recommends a path you do not want",
    "Someone who has helped you grow encourages you to pursue a role that sounds impressive but does not fit what you want your days to feel like.",
    [
      pick(
        "Explain what you want instead",
        "They are disappointed at first, then ask better questions. The relationship has room for disagreement.",
        {
          confidence: 4,
          relationship: 2,
          skill: "career self-advocacy",
          needs: { autonomy: 5, belonging: 2 },
        },
      ),
      pick(
        "Try a short project before deciding",
        "You test one part of the work without committing your whole direction to it.",
        { smarts: 2, needs: { mastery: 3, autonomy: 3 } },
      ),
      pick(
        "Thank them and choose your own route",
        "You honor the support they gave without handing them the decision.",
        { confidence: 3, stress: -1, needs: { autonomy: 5 } },
      ),
    ],
  ),
  card(
    "portfolio-review",
    19,
    80,
    "Work & purpose",
    "A portfolio review with mixed feedback",
    "A reviewer likes your work but says the collection is hard to follow. You had hoped for praise, and the comment stings more than you expected.",
    [
      pick(
        "Ask which piece they remember most",
        "Their answer gives you a useful anchor. You can reorganize around the work that feels most like you.",
        { smarts: 2, skill: "curation", needs: { mastery: 4 } },
      ),
      pick(
        "Ask someone outside the field to review it",
        "A fresh reader spots where the story gets confusing without judging the work itself.",
        { relationship: 2, skill: "clear communication", needs: { belonging: 2, mastery: 3 } },
      ),
      pick(
        "Keep the current order and submit elsewhere",
        "The portfolio is not for everyone. You choose an audience that may understand the work differently.",
        { confidence: 2, needs: { autonomy: 4 } },
      ),
    ],
  ),
  card(
    "care-team-accessibility",
    22,
    85,
    "Health & wellbeing",
    "The appointment setup does not work for you",
    "A routine service offers only a time or format that is hard for you to use. You should not have to choose between access and being taken seriously.",
    [
      pick(
        "Ask for a reasonable adjustment",
        "A staff member finds another format and notes the preference for next time.",
        { confidence: 3, skill: "access advocacy", needs: { autonomy: 4, security: 3 } },
      ),
      pick(
        "Bring a trusted support person",
        "You decide what you want them to help with, keeping the conversation centered on your needs.",
        { relationship: 2, needs: { belonging: 3, security: 2 } },
      ),
      pick(
        "Look for a provider that fits better",
        "You compare options and choose one that can meet your needs without making you explain everything twice.",
        { money: -35, stress: -1, needs: { security: 4, autonomy: 3 } },
      ),
    ],
  ),
  card(
    "long-recovery-patience",
    18,
    90,
    "Health & wellbeing",
    "Progress is slower than you hoped",
    "You are recovering from an illness or injury. The small gains are real, but they are not happening on the schedule you had pictured.",
    [
      pick(
        "Ask your care team what progress can look like",
        "You get a clearer set of milestones and a chance to adjust what you expect of yourself.",
        { stress: -3, skill: "self-advocacy", needs: { security: 4, rest: 3 } },
      ),
      pick(
        "Find an activity you can adapt",
        "You change the plan instead of abandoning it. A little movement or creativity fits the day you have.",
        { happiness: 2, hobby: "adaptive practice", needs: { autonomy: 3, mastery: 2 } },
      ),
      pick(
        "Tell someone you are frustrated",
        "They do not try to fix it. Being believed makes the slow days feel less lonely.",
        { relationship: 2, stress: -2, needs: { belonging: 4 } },
      ),
    ],
  ),
  card(
    "health-cost-estimate",
    20,
    90,
    "Health & money",
    "The estimate is more than you expected",
    "A recommended service comes with an out-of-pocket estimate that would strain your budget. You want to understand the choices before agreeing.",
    [
      pick(
        "Ask about payment or lower-cost options",
        "The office explains a different schedule and a community resource you can contact.",
        { confidence: 2, skill: "cost navigation", needs: { security: 5, autonomy: 3 } },
      ),
      pick(
        "Ask what is time-sensitive and what can wait",
        "A qualified professional explains the options without treating every choice as an emergency.",
        { smarts: 2, stress: -1, needs: { security: 4 } },
      ),
      pick(
        "Bring someone to help take notes",
        "You stay in charge of the decision while making sure you remember the details afterward.",
        { relationship: 2, needs: { belonging: 2, security: 3 } },
      ),
    ],
  ),
  card(
    "sibling-inheritance-object",
    30,
    95,
    "Family & memory",
    "Two people want the same keepsake",
    "A relative leaves a much-loved everyday object to the family without saying who should keep it. You and a sibling both have a story attached to it.",
    [
      pick(
        "Take turns keeping it",
        "The object travels between homes with a small note about the memories each person connects to it.",
        { relationship: 3, skill: "family negotiation", needs: { belonging: 3, purpose: 2 } },
      ),
      pick(
        "Make a copy of the story, not the object",
        "You record the memories together and let the person with the clearest practical use keep it.",
        { confidence: 2, skill: "oral history", needs: { mastery: 2, belonging: 3 } },
      ),
      pick(
        "Pause the decision until grief is less raw",
        "You agree not to settle it in the middle of a hard week. No one loses the memory by waiting.",
        { stress: -2, needs: { rest: 3, autonomy: 2 } },
      ),
    ],
  ),
  card(
    "grief-anniversary",
    16,
    100,
    "Family & memory",
    "A date that brings everything back",
    "An anniversary of a loss arrives. Other people seem to have returned to normal, while the day still carries its own weight for you.",
    [
      pick(
        "Make a small ritual that fits this year",
        "You light a candle, visit a place, or share a meal. It does not have to look the same every time.",
        { happiness: 2, needs: { belonging: 3, purpose: 2 } },
      ),
      pick(
        "Tell someone you would like company",
        "They ask what would help instead of guessing. The day feels less like something to get through alone.",
        { relationship: 2, stress: -2, needs: { belonging: 4 } },
      ),
      pick(
        "Keep the day quiet",
        "You step back from plans and let the date be what it is without explaining your grief to everyone.",
        { stress: -2, needs: { rest: 4, autonomy: 3 } },
      ),
    ],
  ),
  card(
    "digital-family-photos",
    20,
    90,
    "Family & memory",
    "The family photos are scattered",
    "Pictures are on several phones and old drives. A younger relative asks whether anyone has saved the stories that go with them.",
    [
      pick(
        "Make a shared album with captions",
        "Everyone can add what they remember. A photo becomes more than a date and a face.",
        { skill: "digital archiving", needs: { mastery: 3, belonging: 3 } },
      ),
      pick(
        "Ask relatives to record one memory each",
        "The collection grows slowly, in many voices, without requiring one person to know every story.",
        { relationship: 3, needs: { purpose: 3, belonging: 3 } },
      ),
      pick(
        "Choose a few favorites and start there",
        "A small finished collection is easier to keep safe than a perfect archive nobody begins.",
        { confidence: 2, skill: "project scoping", needs: { mastery: 3, autonomy: 2 } },
      ),
    ],
  ),
  card(
    "volunteer-overcommitment",
    18,
    90,
    "Community & wellbeing",
    "The group depends on you for everything",
    "You joined a local effort because it mattered. Now the organizers assume you will cover every gap, and you are running out of evenings.",
    [
      pick(
        "Name the hours you can actually give",
        "The group adjusts the rota. Some tasks remain undone, but your contribution becomes sustainable.",
        {
          confidence: 3,
          stress: -2,
          skill: "volunteer boundaries",
          needs: { rest: 4, autonomy: 5 },
        },
      ),
      pick(
        "Help recruit and train another person",
        "You share what you know instead of becoming the only person who can do the work.",
        { skill: "succession planning", reputation: 1, needs: { purpose: 4, mastery: 2 } },
      ),
      pick(
        "Take a planned month away",
        "You step back without disappearing. The group knows when you may be ready to return.",
        { health: 2, happiness: 1, needs: { rest: 6, autonomy: 3 } },
      ),
    ],
  ),
  card(
    "neighborhood-noise-meeting",
    16,
    100,
    "Community",
    "The neighborhood meeting gets heated",
    "Residents disagree about a late-night space. Some need somewhere safe to gather; others are losing sleep. Both concerns are real.",
    [
      pick(
        "Suggest a trial with shared measures",
        "The group agrees to test quieter closing hours and review what happens after a month.",
        { skill: "conflict facilitation", reputation: 2, needs: { purpose: 4, mastery: 2 } },
      ),
      pick(
        "Ask who is missing from the room",
        "You notice that the people most affected are not represented. The group plans another way to hear them.",
        { confidence: 2, skill: "inclusive facilitation", needs: { belonging: 2, purpose: 4 } },
      ),
      pick(
        "Offer to help with one practical change",
        "You volunteer for a specific task without pretending you can solve the whole disagreement.",
        { reputation: 1, relationship: 1, needs: { purpose: 3, autonomy: 2 } },
      ),
    ],
  ),
  card(
    "community-tool-library",
    14,
    90,
    "Community",
    "A tool library needs a better system",
    "Neighbors lend tools to one another, but people keep forgetting who borrowed what. A volunteer asks if you can help organize a simple process.",
    [
      pick(
        "Build a sign-out sheet that is easy to use",
        "The tool returns become more predictable. You learn that a boring system can protect generosity.",
        { skill: "inventory systems", reputation: 2, needs: { mastery: 4, purpose: 3 } },
      ),
      pick(
        "Ask borrowers what would make returns easier",
        "The group discovers the system is inconvenient for people with tight schedules. A pickup window helps.",
        { skill: "service design", relationship: 2, needs: { belonging: 2, mastery: 3 } },
      ),
      pick(
        "Take one shift a month",
        "You choose a commitment you can keep, rather than becoming the person who has to solve everything.",
        { reputation: 1, needs: { purpose: 3, security: 2 } },
      ),
    ],
  ),
  card(
    "first-solo-home-bill",
    18,
    40,
    "Money & home",
    "The first utility bill in your name",
    "Your first bill arrives with a charge you do not recognize. You are unsure whether it is a one-time setup fee or a mistake.",
    [
      pick(
        "Call and ask for an itemized explanation",
        "The provider identifies a one-time charge and confirms what next month's bill should look like.",
        { confidence: 2, skill: "consumer advocacy", needs: { security: 4, autonomy: 2 } },
      ),
      pick(
        "Compare the meter reading and keep a record",
        "You save the statement and learn what information will make the next call easier.",
        { smarts: 2, skill: "bill tracking", needs: { mastery: 2, security: 3 } },
      ),
      pick(
        "Ask a trusted person to walk through it with you",
        "They explain the unfamiliar terms without taking over the call. You feel more capable next time.",
        { relationship: 2, needs: { belonging: 2, security: 2 } },
      ),
    ],
  ),
  card(
    "car-repair-vs-transit",
    18,
    85,
    "Money & mobility",
    "A repair quote changes the plan",
    "A mechanic finds another issue while checking your vehicle. The repair is not urgent today, but the quote would use much of your savings.",
    [
      pick(
        "Ask what is safety-critical and what can wait",
        "You receive a clear explanation and decide what to address first with a qualified mechanic.",
        { skill: "maintenance planning", needs: { security: 5, autonomy: 2 } },
      ),
      pick(
        "Compare transit and repair costs for a month",
        "The numbers show whether you can manage temporarily without making a rushed decision.",
        { smarts: 2, needs: { mastery: 3, security: 3 } },
      ),
      pick(
        "Ask for a second estimate",
        "Another shop gives you a comparison. The first quote may still be fair, but now you know more.",
        { money: -20, confidence: 2, skill: "cost comparison", needs: { security: 3 } },
      ),
    ],
  ),
  card(
    "first-home-inspection",
    26,
    75,
    "Money & home",
    "The home inspection finds a problem",
    "A place you hoped to buy has a repair issue. The seller says it is minor, while the inspector recommends getting more detail.",
    [
      pick(
        "Ask a qualified professional for a second opinion",
        "You understand the likely cost before committing. The home may still work, but only with clear numbers.",
        { money: -80, smarts: 2, needs: { security: 5, autonomy: 2 } },
      ),
      pick(
        "Negotiate based on the written report",
        "The seller agrees to discuss the issue with the documented estimate in front of both of you.",
        { confidence: 3, skill: "property negotiation", needs: { autonomy: 4, security: 3 } },
      ),
      pick(
        "Walk away from this place",
        "You feel disappointed and relieved. A home is not a good choice if the uncertainty is too much right now.",
        { stress: -2, needs: { security: 3, autonomy: 3 } },
      ),
    ],
  ),
  card(
    "family-name-pronunciation",
    12,
    100,
    "Family & belonging",
    "People keep getting your name wrong",
    "A new group keeps shortening or mispronouncing your name. You are deciding whether to correct them again or let it pass this time.",
    [
      pick(
        "Correct them and offer a pronunciation cue",
        "Several people practice until they get it. You feel more at home in the room.",
        { confidence: 3, skill: "self-advocacy", needs: { autonomy: 4, belonging: 2 } },
      ),
      pick(
        "Ask one ally to help set the tone",
        "A friend models saying your name correctly. The correction no longer rests on you alone.",
        { relationship: 2, needs: { belonging: 4 } },
      ),
      pick(
        "Choose the version you want to use here",
        "You decide what feels comfortable in this setting. The choice remains yours, not theirs.",
        { confidence: 2, needs: { autonomy: 4 } },
      ),
    ],
  ),
  card(
    "relative-tradition-change",
    14,
    100,
    "Family & memory",
    "A tradition no longer fits everyone",
    "Your family is planning a gathering the old way. Some relatives want to change it because the timing, cost, or expectations have become difficult.",
    [
      pick(
        "Ask what the tradition means to each person",
        "You discover that the important part is being together, not repeating every detail exactly.",
        { relationship: 3, skill: "family listening", needs: { belonging: 4, purpose: 2 } },
      ),
      pick(
        "Keep one familiar ritual and change the rest",
        "A shared meal stays; the expensive travel and complicated schedule do not.",
        { happiness: 2, needs: { security: 2, autonomy: 2 } },
      ),
      pick(
        "Offer a smaller gathering this year",
        "The event is quieter and easier to attend. People still have a place to show up.",
        { stress: -2, relationship: 2, needs: { rest: 3, belonging: 2 } },
      ),
    ],
  ),
  card(
    "adult-child-career-detour",
    38,
    100,
    "Family & growing up",
    "Your adult child changes direction",
    "Your adult child leaves a secure path to try something uncertain. They ask what you think, but they are not asking you to decide for them.",
    [
      pick(
        "Ask what they have already considered",
        "They explain the risks and what they want to learn. You listen before offering advice.",
        { relationship: 3, needs: { belonging: 3, autonomy: 2 } },
      ),
      pick(
        "Share one concern and one confidence",
        "You are honest about being worried and equally honest that you believe they can make their own choices.",
        { confidence: 2, relationship: 2, needs: { security: 2, belonging: 2 } },
      ),
      pick(
        "Offer a practical safety net with clear limits",
        "You agree on a specific form of help that protects both their independence and your household.",
        { money: -100, relationship: 3, needs: { security: -2, purpose: 2 } },
      ),
    ],
    { dependentAge: { min: 18, max: 100 } },
  ),
  card(
    "teen-privacy-parent-check",
    30,
    70,
    "Family & trust",
    "Your teenager wants more privacy",
    "You notice your teenager closes their door more often. They say they are fine but want more space, and you are balancing trust with safety.",
    [
      pick(
        "Agree on privacy and clear safety check-ins",
        "You set a small number of boundaries together. They get more room and you keep a way to reach each other.",
        { relationship: 3, skill: "family boundaries", needs: { autonomy: 4, security: 3 } },
      ),
      pick(
        "Ask what privacy means to them",
        "The conversation reveals a practical concern you can address without demanding access to every thought.",
        { relationship: 2, needs: { belonging: 3, autonomy: 2 } },
      ),
      pick(
        "Give them space and set a time to revisit",
        "You avoid turning one quiet week into a conflict. You agree to check in again if either of you is worried.",
        { stress: -1, needs: { rest: 2, autonomy: 3 } },
      ),
    ],
    { dependentAge: { min: 13, max: 17 } },
  ),
  card(
    "caregiving-work-schedule",
    28,
    90,
    "Work & family",
    "Care responsibilities collide with work",
    "A family appointment lands during a critical work week. You are trying to be dependable at work and present for someone who needs you.",
    [
      pick(
        "Ask your manager about a temporary schedule shift",
        "You explain the time window you need and propose how to keep the work moving.",
        { confidence: 3, skill: "schedule negotiation", needs: { security: 3, autonomy: 3 } },
      ),
      pick(
        "Ask family to rotate the appointment",
        "Another relative takes one visit. The care work becomes a shared plan, not a private test of endurance.",
        { relationship: 3, needs: { belonging: 3, rest: 3 } },
      ),
      pick(
        "Use a support service for one appointment",
        "A trained helper covers the visit. You stay involved without being the only available person.",
        { money: -60, stress: -2, needs: { security: 3, rest: 2 } },
      ),
    ],
  ),
  card(
    "career-pivot-after-burnout",
    25,
    75,
    "Work & wellbeing",
    "You do not want to keep succeeding this way",
    "Your performance reviews are strong, but you are tired of the hours and have started wondering whether the work is worth its cost.",
    [
      pick(
        "Ask for a sustainable workload",
        "You discuss which responsibilities matter most and which can be delayed or shared.",
        {
          confidence: 3,
          stress: -3,
          skill: "workload negotiation",
          needs: { rest: 4, autonomy: 3 },
        },
      ),
      pick(
        "Explore a neighboring role",
        "You look for a path that uses your experience without repeating the parts that are wearing you down.",
        { smarts: 2, skill: "career transition", needs: { autonomy: 4, mastery: 2 } },
      ),
      pick(
        "Set a date to review how you feel",
        "You make one small change now and choose a clear point to decide whether it is helping.",
        { stress: -2, needs: { rest: 3, security: 2 } },
      ),
    ],
  ),
  card(
    "late-life-digital-help",
    55,
    100,
    "Family & technology",
    "You are tired of being rushed through the new system",
    "A service you have used for years moves online. The instructions assume everyone already knows what the icons and terms mean.",
    [
      pick(
        "Ask for a person to walk through it slowly",
        "Someone explains the steps at your pace and writes down the parts you want to remember.",
        { confidence: 2, skill: "digital confidence", needs: { mastery: 3, security: 3 } },
      ),
      pick(
        "Ask a relative to learn it with you",
        "You learn together, and they hear which parts of the old service were important to keep.",
        { relationship: 2, needs: { belonging: 3, autonomy: 2 } },
      ),
      pick(
        "Request a non-digital alternative",
        "The service offers a phone route. You do not have to use the most fashionable tool to get the help you need.",
        { confidence: 2, skill: "service advocacy", needs: { autonomy: 4, security: 2 } },
      ),
    ],
  ),
  card(
    "retirement-partner-different-rhythm",
    55,
    90,
    "Relationships & change",
    "You and your partner imagined retirement differently",
    "One of you wants a full calendar; the other wants unplanned mornings. Neither expectation is wrong, but sharing every hour is not working.",
    [
      pick(
        "Design separate and shared time",
        "You protect one activity together and each keep room for an independent rhythm.",
        { relationship: 3, needs: { autonomy: 4, belonging: 2 } },
      ),
      pick(
        "Try a short weekly planning conversation",
        "You compare the week without asking the other person to want the same things.",
        { confidence: 2, skill: "shared planning", needs: { security: 3, belonging: 2 } },
      ),
      pick(
        "Take one solo day to reset",
        "You return with more patience. Time apart turns out not to be a rejection.",
        { stress: -2, happiness: 1, needs: { rest: 3, autonomy: 3 } },
      ),
    ],
  ),
];

export type CareerDefinition = {
  id: string;
  title: string;
  field: string;
  annualPay: number;
  minimumGrade: number;
  education?: "secondary" | "college";
  requiredSkill?: string;
  description: string;
};
export const careerPaths: CareerDefinition[] = [
  {
    id: "service-specialist",
    title: "Service specialist",
    field: "People & operations",
    annualPay: 1750,
    minimumGrade: 45,
    description: "Build expertise through customer-facing or operational work.",
  },
  {
    id: "skilled-trades",
    title: "Skilled trades trainee",
    field: "Practical craft",
    annualPay: 2200,
    minimumGrade: 50,
    requiredSkill: "first job",
    description: "Learn alongside experienced tradespeople and earn as your skills grow.",
  },
  {
    id: "community-coordinator",
    title: "Community coordinator",
    field: "Civic & nonprofit",
    annualPay: 1850,
    minimumGrade: 50,
    requiredSkill: "organizing",
    description: "Bring people and local projects together.",
  },
  {
    id: "education-assistant",
    title: "Education assistant",
    field: "Learning & care",
    annualPay: 1950,
    minimumGrade: 55,
    education: "college",
    description: "Support learners and the educators around them.",
  },
  {
    id: "research-analyst",
    title: "Research analyst",
    field: "Research & technology",
    annualPay: 2700,
    minimumGrade: 65,
    education: "college",
    requiredSkill: "research",
    description: "Turn careful research into decisions teams can use.",
  },
  {
    id: "independent-creator",
    title: "Independent creator",
    field: "Creative work",
    annualPay: 1500,
    minimumGrade: 45,
    requiredSkill: "creativity",
    description: "Build a portfolio and find a sustainable audience for your work.",
  },
  {
    id: "health-administrator",
    title: "Health services administrator",
    field: "Health & support",
    annualPay: 2450,
    minimumGrade: 62,
    education: "college",
    requiredSkill: "planning",
    description: "Help care teams coordinate resources and access.",
  },
  {
    id: "small-business",
    title: "Small business operator",
    field: "Independent work",
    annualPay: 2050,
    minimumGrade: 55,
    requiredSkill: "planning",
    description: "Run a local service with real costs, customers, and uncertainty.",
  },
  {
    id: "craft-apprentice",
    title: "Craft apprenticeship",
    field: "Skilled trades",
    annualPay: 2250,
    minimumGrade: 48,
    requiredSkill: "craft practice",
    description:
      "Learn a practical trade with supervised work, clear safety practices, and a route to qualification.",
  },
  {
    id: "peer-learning-coach",
    title: "Peer learning coach",
    field: "Education & community",
    annualPay: 1900,
    minimumGrade: 52,
    requiredSkill: "peer teaching",
    description:
      "Help students practice, ask questions, and find the learning approach that fits them.",
  },
  {
    id: "community-mediator",
    title: "Community mediator",
    field: "Civic & nonprofit",
    annualPay: 2150,
    minimumGrade: 58,
    requiredSkill: "conflict facilitation",
    description:
      "Help groups surface shared concerns and make practical agreements without choosing sides for them.",
  },
  {
    id: "digital-archivist",
    title: "Digital archivist",
    field: "Culture & information",
    annualPay: 2550,
    minimumGrade: 62,
    education: "college",
    requiredSkill: "digital archiving",
    description:
      "Organize records and oral histories so people can find and understand them later.",
  },
  {
    id: "access-coordinator",
    title: "Access coordinator",
    field: "Health & public services",
    annualPay: 2350,
    minimumGrade: 58,
    requiredSkill: "access advocacy",
    description:
      "Work with service teams to make appointments and information usable for more people.",
  },
  {
    id: "housing-navigator",
    title: "Housing support navigator",
    field: "Community support",
    annualPay: 2050,
    minimumGrade: 55,
    requiredSkill: "tenant advocacy",
    description:
      "Help residents understand options, prepare questions, and find local housing support.",
  },
  {
    id: "transit-planner",
    title: "Transit service planner",
    field: "Civic & infrastructure",
    annualPay: 2650,
    minimumGrade: 66,
    education: "college",
    requiredSkill: "route planning",
    description: "Use rider experiences and service information to improve routes and schedules.",
  },
  {
    id: "care-coordinator",
    title: "Family care coordinator",
    field: "Health & support",
    annualPay: 2400,
    minimumGrade: 60,
    education: "college",
    requiredSkill: "care coordination",
    description: "Coordinate practical support among families, providers, and community services.",
  },
];

export const annualActions = [
  {
    id: "study",
    label: "Study",
    description: "Improve grades, learn a skill, or build expertise",
    minAge: 5,
  },
  { id: "work", label: "Work", description: "Earn income and build experience", minAge: 15 },
  {
    id: "connect",
    label: "Reach out",
    description: "Invest in a friendship or family bond",
    minAge: 1,
  },
  { id: "care", label: "Take care", description: "Support health and lower stress", minAge: 1 },
  {
    id: "create",
    label: "Make something",
    description: "Practice a hobby, build mastery, and claim some time as your own",
    minAge: 4,
  },
  {
    id: "community",
    label: "Show up locally",
    description: "Help a group or neighbor; build belonging and purpose",
    minAge: 8,
  },
  {
    id: "explore",
    label: "Explore",
    description: "Try somewhere or something new; build autonomy",
    minAge: 12,
  },
  {
    id: "plan",
    label: "Plan ahead",
    description: "Review money and reduce uncertainty",
    minAge: 15,
  },
] as const;
