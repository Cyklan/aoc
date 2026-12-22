import { join } from "path";
import { SOLUTION_DIR, SOLUTION_FILE } from "./constants";
import type { Day } from "@day";
import { loadInput } from "./loadInput";

export type ExecutionLevel = "silver" | "gold" | "all";

async function runLevel<T>(label: string, bench: boolean, run: () => Promise<T>) {
  const start = bench ? performance.now() : 0;
  let elapsed = 0;
  try {
    const result = await run();
    if (bench) elapsed = performance.now() - start;
    console.log(`\x1b[1m${label}\x1b[0m\n` + result);
  } catch (e) {
    if (bench) elapsed = performance.now() - start;
    console.error(`${label}: Error / Not implemented\n`, e);
  } finally {
    if (bench) console.log(`${elapsed}ms`);
  }
}

export async function execute(
  day: string,
  year: string,
  executionLevel: ExecutionLevel,
  bench: boolean
) {
  const file = join(process.cwd(), SOLUTION_DIR, year, day, SOLUTION_FILE);
  const solution = (await import(file)).default as Day;
  const input = await loadInput(day, year);
  if (["silver", "all"].includes(executionLevel)) {
    await runLevel("Silver", bench, () => solution.silver(input));
  }

  if (["gold", "all"].includes(executionLevel)) {
    await runLevel("Gold", bench, () => solution.gold(input));
  }
}
