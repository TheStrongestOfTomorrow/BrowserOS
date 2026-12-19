# SecondLife

A branching, text-driven life simulator. Start a new life, make choices as you grow up, build relationships, take care of yourself, and see where each year leads. The current version is an early playable prototype—not a complete life simulator.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Current playable foundation — milestones 1.1–2.0

- Create a character and choose a hometown.
- Age up into a new, age-appropriate story event every year; 177 original event cards currently offer three choices each.
- Milestones, school, work, money, family, friendship, wellbeing, community, and unexpected turns appear across the life stages. One-off cards do not repeat within a life; a small set of everyday moments can recur.
- Each choice can change stats, money, reputation, stress, relationships, education, career, home, skills, traits, and family.
- After making the year's story choice, choose up to two of eight age-gated actions: study, work, connect, care, create, join community efforts, explore, or plan.
- Continue a saved life in the same browser; import/export portable JSON saves; older saves migrate into the new event system.
- Relationships have names, affinity, trust, shared moments, and gradual drift; spend an action to check in, repair, celebrate, or have an honest conversation.
- The career board offers sixteen selectable paths with visible skill/grade/education requirements and distinct annual pay; study/work choices build qualifications and experience.
- Children have their own ages, life stages, interests, school engagement, care, connection, and independence. Their age-specific family stories unlock as they grow.
- Track six needs (rest, belonging, mastery, autonomy, security, purpose), levelled hobbies with focus-specific story unlocks, five optional goals, care habits, generation history, and eligible next-generation continuation. Unmet needs can surface targeted story cards and carry wellbeing costs.
- Romance is adult-only and described non-explicitly with consent-forward framing.

## Product direction

SecondLife is an original life-simulation game inspired by the broad genre, not a recreation of another game's text, characters, branding, or presentation. The goal is to grow into a deeply branching simulation where relationships, work, family, health, money, chance, and player-created goals interact across a whole lifetime. It should feel authored and human—not like a long list of random pop-ups.

There is no account, backend, cloud save, or multiplayer. Saves currently live in the browser and can be lost if browser data is cleared.

## Checks

```sh
npm run test:all
npm run lint
npm run format:check
npx tsc --noEmit
npm run build
```
