# Second Story

A branching, text-driven life simulator. Start a new life, make choices as you grow up, build relationships, take care of yourself, and see where each year leads. The current version is an early playable prototype—not a complete life simulator.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Current prototype

- Create a character and choose a hometown.
- Make choices at milestone events from childhood through later life.
- Spend up to two actions each year on studying, work, relationships, or wellbeing.
- Track health, happiness, smarts, looks, confidence, savings, and a life journal.
- Continue a saved life in the same browser using local storage.
- Romance is adult-only and described non-explicitly with consent-forward framing.

## Product direction

Second Story is an original life-simulation game inspired by the broad genre, not a recreation of another game's text, characters, branding, or presentation. The goal is to grow into a deeply branching simulation where relationships, work, family, health, money, chance, and player-created goals interact across a whole lifetime. It should feel authored and human—not like a long list of random pop-ups.

There is no account, backend, cloud save, or multiplayer. Saves currently live in the browser and can be lost if browser data is cleared.

## Checks

```sh
npm run lint
npx tsc --noEmit
npm run build
```
