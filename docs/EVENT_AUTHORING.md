# Writing SecondLife story cards

This guide keeps new content playable, varied, and safe as the catalog grows. A card is a small narrative system: eligibility decides when it may appear, three responses express distinct player values, and effect data gives the choice a persistent footprint.

## Card checklist

1. Give the event a stable, unique kebab-case ID. Never recycle an old ID; saves store seen IDs.
2. Set an inclusive age interval. A first job should not appear in preschool; adult romance starts at 18.
3. Name a concrete moment in the title and explain the tension in two or three sentences.
4. Write three choices that differ in intent, not merely in tone. Common useful contrasts include asking directly, seeking support, and stepping back; they should not collapse into one obviously correct answer.
5. Let each choice resolve the moment with a specific consequence. Avoid promising a future branch unless state or content can actually deliver it.
6. Choose effects that match the result. A confident conversation can raise confidence; it should not magically create a degree, a partner, or a large fortune.
7. Check the annual life loop. The story resolves first; the player then has at most two actions before aging up.
8. Consider whether the card should be one-off, repeatable, gated by an unmet need, gated by a child's life stage, or unlocked by practiced skill/hobby.
9. Run `npm run test:content` and `npm run test:engine` after adding or changing content.

## Current card shape

The catalog exports `LifeEvent` values from `src/game/content.ts`. The `card` helper creates a card with an ID, age range, category, title, body, exactly three `pick` choices, and optional metadata. A choice has a player-facing label, an outcome paragraph, an effects object, and optional journal follow-up text.

Effects currently support:

- Bounded character attributes: health, happiness, smarts, looks, and confidence.
- Household and financial changes: money and debt.
- Life needs: rest, belonging, mastery, autonomy, security, and purpose.
- Social consequences: relationship affinity, adult partner status, and child count.
- Long-lived development: education, career labels, skills, traits, hobbies, and home.
- Public or personal context: reputation and stress.

New effect keys require engine application, restore behavior when they add persistent state, UI previews if they should be shown before choosing, and an invariant in the content audit or engine smoke test.

## Eligibility metadata

Age ranges are necessary but sometimes not sufficient. Use the existing gate fields when the situation depends on context:

- `needGate` surfaces a card only when a named need is below a threshold. It is a narrative opportunity, not a punishment card; offer a humane response.
- `dependentAge` surfaces family stories only when at least one child is at the relevant age. Do not show a teacher meeting to a character with no children.
- `hobbyGate` requires a player to practice the hobby to a particular level. The focus must be reachable in the hobby selector or through an authored choice.
- Milestones are prioritized at their exact starting age. Keep milestone cards sparse enough that they feel special.
- Repeatable cards should describe situations that plausibly recur. A first day, graduation, or first meeting should not repeat.

A future gate should be added only when the engine can enforce it. Hiding a button in the interface is not an age or eligibility rule.

## Consequences and balance

Effects are persistent, bounded, and intentionally modest. Repeated actions, economic pressure, age drift, and other choices compound them. In particular:

- Large financial changes should be rare and should make sense at the character's age and situation.
- Negative money can become debt; use a debt effect only when the story explicitly creates an obligation or pays one down.
- Need increases should reflect the activity, not act as a universal reward. A social commitment may restore belonging while costing rest.
- Do not use reputation as a proxy for moral worth. It represents how visible or trusted a character is in a given context.
- Relationship changes currently affect a persistent person as well as a legacy summary. Avoid wording that implies a specific person changed unless the event has a person-targeting mechanic.
- A career title effect does not enroll the character in a full job simulation. Prefer the career board when a formal qualification is required.
- Underage characters can have friendship, boundaries, care, and identity stories; romance is adult-only and non-explicit.

## Originality and tone

Use genre research for system breadth, never as a source for copied prose, character names, branded terms, exact layouts, or event sequences. Start from ordinary lived dilemmas and write the response options in SecondLife's own voice. Avoid assuming one culture, family structure, disability, gender, or income level is the default. Do not make a protected identity the entire plot of a character. Let players decline disclosure, ask for help, or set a boundary without making that choice a failure.

## Review before merging

- Does every choice make sense without reading the effects preview?
- Are the three routes genuinely different and emotionally plausible?
- Does the story avoid medical, legal, or financial certainty where the character should seek qualified support?
- Could this card appear in an inappropriate age or family context?
- Will the event be understandable in a later generation or a different hometown?
- Does the journal preserve a memorable consequence without repeating the whole event?
- Have duplicate IDs, inaccessible gates, impossible career skills, and out-of-range effects been checked?

The goal is not simply a larger number of cards. The goal is a larger space of lives in which choices make coherent, remembered differences.
