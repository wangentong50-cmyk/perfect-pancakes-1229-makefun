// One-line recipe for the perfect pancakes: measured, rested, flipped once.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe: string =
  "Whisk 2 cups flour, 2 tbsp sugar, 1 tsp baking powder and a pinch of salt with 1.5 cups milk, 2 eggs and melted butter; rest 10 minutes, then flip once when bubbles pop and stay open.";

function assertOneLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("recipe must be exactly one non-empty line");
  }
  if (!trimmed.toLowerCase().includes("flip")) {
    throw new Error("recipe must say when to flip");
  }
  return trimmed;
}

const line = assertOneLine(recipe);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
