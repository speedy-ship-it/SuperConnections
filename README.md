# SuperConnections

A mobile word-connection puzzle game built with **Expo / React Native**.

Inspired by the NYT Connections game — find the four hidden groups of four words.

---

## How to play

- You are shown a **4 × 4 grid of 16 words or phrases**.
- The 16 words are secretly divided into **four groups of four** that share a common theme.
- **Tap** up to four words to select them, then press **Submit**.
- A correct guess removes those four words from the grid and reveals the category name.
- An incorrect guess costs you one of your **four mistakes**.
- Solve all four groups without running out of mistakes to win!

### Colour difficulty legend

| Colour | Difficulty |
|--------|------------|
| 🟨 Yellow | Easiest |
| 🟩 Green | Medium |
| 🟦 Blue | Hard |
| 🟪 Purple | Hardest (often a tricky trick!) |

### Tips

- The **Shuffle** button rearranges the remaining tiles — sometimes a fresh layout helps you spot a pattern.
- **Deselect** clears your current selection without penalty.
- If your guess is wrong but three of the four words are right, the game tells you **"One away…"**

---

## Getting started

```bash
# Install dependencies
npm install

# Start the development server
npx expo start
```

Then scan the QR code with the **Expo Go** app (iOS / Android) or press `i` / `a` to open in a simulator.

---

## Project structure

```
SuperConnections/
├── App.tsx              # Entry point
├── app.json             # Expo config
├── babel.config.js
├── package.json
├── tsconfig.json
└── src/
    ├── types.ts         # TypeScript types
    ├── puzzles.ts       # All puzzle data (5 puzzles included)
    └── GameScreen.tsx   # Complete game UI + logic
```

## Adding puzzles

Open `src/puzzles.ts` and add a new entry to the `puzzles` array following the existing pattern.
Each puzzle needs exactly **four categories**, each with exactly **four words**.
