# Emberroad

Emberroad is a browser-based fantasy travel survival game inspired by classic trail games. You lead a small company from the royal capital of Dawnspire to Thornmere Reach, where the party hopes to found a new village at the edge of the wilderness.

## Play

Open `index.html` in a browser. The game is fully static and has no build step or external dependencies.

## Gameplay

At the start of a journey, the player receives a randomly generated party, some gold, and a chance to outfit the company. Gold can be spent on supplies and vehicles before departure. Once the journey begins, outfitting is locked and the party must survive using what they brought and what they can find along the road.

The goal is to reach Thornmere Reach. The player wins by arriving with at least one living party member. The player loses if the entire party dies.

## Current Features

- Randomized party members with fantasy professions and skill ratings
- Vehicle choices with different costs, capacities, and travel speeds
- Supply management for rations, healing tonics, arrows, ward charms, and repair tools
- A load meter showing current carried weight against vehicle capacity
- Adjustable travel pace:
  - Cautious: slower, safer, uses less food
  - Steady: balanced, with a small injury risk
  - Hard: faster, riskier, uses more food
- Temporary travel injuries that can slow the party
- Healing tonics that can cure slowing injuries
- Towns where the party can rest and resupply
- Random fantasy events with skill-based choices
- Separate success and failure effects for event outcomes
- Immediate road feedback plus a chronicle log
- Win and loss states

## Project Structure

- `index.html` contains the app layout.
- `styles.css` contains all presentation and responsive layout styles.
- `app.js` contains game state, event data, rendering, and gameplay logic.

## Notes

This is a single-page static prototype. State is kept in memory, so refreshing the browser starts over. There is currently no save system, build tooling, or backend.
