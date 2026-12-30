import "server-only";

// USD za milion tokenów wejścia i wyjścia. Źródło: openrouter.ai/<identyfikator>.
// To stawki orientacyjne. Nie obejmują obrazów, wyszukiwania i rabatów za pamięć podręczną.
const prices = new Map<string, [number, number]>([
  ["google/gemini-3.8-flash", [0.75, 3.75]],
  ["openai/text-embedding-3-small", [0.02, 0]],
]);

export function tokenCost(model: string | null, input: number, output: number) {
  const price = prices.get(model ?? "");
  if (!price || input + output === 0 || (output && !price[1])) return null;
  return (input * price[0] + output * price[1]) / 1_000_000;
}
