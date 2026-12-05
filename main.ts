import { mkdirSync, writeFileSync } from "node:fs";

// One complete omelette recipe: exact amounts, timed steps with heat,
// two variations and three tips for a fluffy, golden omelette.
const entry = `One Pan, One Perfect Omelette
You need: 3 large eggs, 15 g butter, a pinch of salt, 1 tbsp chives, 30 g grated Gruyere.
1. Beat the eggs and salt with a fork for 20 seconds, just until blended -- stop before it froths.
2. Melt the butter in a 20 cm non-stick pan over medium-high heat until foaming and nutty, about 30 seconds.
3. Pour in the eggs, stir constantly with a fork for 20 seconds, then shake the pan to spread the curds.
4. After about 45 seconds, while the top is still wet, scatter cheese and chives over one half, fold in thirds, slide onto a warm plate, shiny side up.
Variations: (1) Mushroom and thyme -- fry 60 g sliced mushrooms in the butter 2 minutes first. (2) Smoked salmon and dill -- use 40 g salmon and lemon instead of cheese.
Tips: (1) Use room-temperature eggs, out 20 minutes early. (2) Pull the pan off the heat while the eggs are glossy; residual heat finishes them on the plate. (3) Golden, never brown: low heat and fast hands beat a hot pan every time.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
