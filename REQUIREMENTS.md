# NovaBrew Coffee Taste Profile Quiz - Requirements

## Overview
A web-based personality quiz that matches coffee subscribers to their "coffee personality" and recommends specific NovaBrew coffees based on their results. The experience should feel playful, warm, and highly shareable while still looking polished enough to represent a real consumer brand.

## Personality Types
### Bold Explorer
Bold Explorer subscribers are drawn to intensity, momentum, and strong points of view. They like coffee that feels confident and energizing, and they enjoy choices that make a statement.

### Smooth Operator
Smooth Operator subscribers value balance, polish, and reliability. Their ideal coffee feels easy to love, approachable, and consistently good without being boring.

### Cozy Classic
Cozy Classic subscribers want comfort, ritual, and warmth. Their coffee experience should feel familiar, soft, and inviting, like a slow weekend morning.

### Wild Card
Wild Card subscribers are motivated by novelty and surprise. They enjoy trying unusual flavor notes, limited releases, and anything that feels a little unexpected.

## Coffee Pairings
- **Bold Explorer:** `Double Down` and `Midnight Summit`
  - Extra-bold espresso roast or a smoky dark roast for subscribers who want intensity and presence.
- **Smooth Operator:** `Sunrise Blend`
  - A balanced medium roast with caramel and chocolate notes that works as an easy everyday favorite.
- **Cozy Classic:** `Sunday Paper` and `Campfire Stories`
  - Comfort-first blends with hazelnut, vanilla, or dessert-inspired notes that feel warm and familiar.
- **Wild Card:** `Off the Map` and `Wildflower`
  - Experimental or floral options for subscribers who want bright, unusual, and conversation-starting coffees.

## Quiz Questions
**Question 1:** Your ideal Saturday morning looks like:
- A) An espresso and a full day of plans ahead. `Bold Explorer`
- B) Brunch at your go-to spot with your favorite people. `Smooth Operator`
- C) A blanket, a book, and no pressure to be anywhere. `Cozy Classic`
- D) A spontaneous detour to somewhere you have never been. `Wild Card`

**Question 2:** Pick the vibe that feels most like home:
- A) Lively, high-energy, and a little intense. `Bold Explorer`
- B) Clean, calm, and effortlessly put together. `Smooth Operator`
- C) Warm lighting, soft textures, and comfort everywhere. `Cozy Classic`
- D) Colorful, surprising, and full of personality. `Wild Card`

**Question 3:** If your friends had to describe your taste, they would say:
- A) Bold and opinionated in a way that usually works. `Bold Explorer`
- B) Consistently good, polished, and hard not to like. `Smooth Operator`
- C) Thoughtful, comforting, and a little nostalgic. `Cozy Classic`
- D) Unexpected, playful, and impossible to predict. `Wild Card`

**Question 4:** Choose a mini escape:
- A) A buzzing city weekend with a packed itinerary. `Bold Explorer`
- B) A boutique hotel with great service and zero stress. `Smooth Operator`
- C) A cabin with snacks, sweaters, and a view. `Cozy Classic`
- D) A last-minute flight somewhere your group chat did not see coming. `Wild Card`

**Question 5:** Which playlist are you pressing play on first?
- A) High-tempo tracks that make you walk faster. `Bold Explorer`
- B) Smooth favorites that work for literally any mood. `Smooth Operator`
- C) Acoustic songs that make everything feel softer. `Cozy Classic`
- D) A weirdly good mix you found five minutes ago. `Wild Card`

**Question 6:** Pick a little daily luxury:
- A) The first strong sip that wakes up your whole brain. `Bold Explorer`
- B) A routine that always delivers exactly what you wanted. `Smooth Operator`
- C) A slow morning that stretches longer than planned. `Cozy Classic`
- D) Discovering something new before everyone else does. `Wild Card`

## Quiz Logic
- Each answer maps to one personality type.
- Track a running tally across all questions.
- At the end, the personality with the highest count is the primary result.
- Also show the second-highest personality as a secondary trait.
- In the event of a tie, prioritize the most recent tied answer to keep the result deterministic.

## Visual Style
The visual direction should lean playful over premium. Use warm colors, rounded shapes, and light personality cues so the quiz feels inviting and fun rather than corporate or overly serious. The design should still feel intentional and modern: soft gradients, upbeat accent colors, friendly typography, large tap targets for mobile, and subtle motion between questions. It should feel like a high-quality branded personality quiz, not a generic form.

## Extra Features
- **Images:** No result images for the first version.
- **Icons/emoji:** Yes. Use light icons or emoji next to answer options and result sections to improve scanability and personality.
- **Shareability:** The results page should feel screenshot-worthy and easy to share.

## Technical Notes
- Built with Next.js + Tailwind CSS.
- Single-page app with smooth transitions between questions.
- Mobile-responsive and optimized for phone screens first.
- Results page should be visually strong and shareable.
