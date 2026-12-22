import type { Day, DayFunction } from "@day";
import { splitChars } from "../../../lib/helper/splitChars";

const TAPE = "roygbvroygbv";

const silver: DayFunction = async (input) => {
  const chars = splitChars(input);
  return countSteps(chars);
};

const gold: DayFunction = async (input) => {
  const chars = splitChars(input);
  const instructionCounts = new Map<string, number>();

  for (const char of chars) {
    if (!instructionCounts.has(char)) {
      instructionCounts.set(char, 1);
      continue;
    }

    instructionCounts.set(char, instructionCounts.get(char)! + 1);
  }

  const instructions = [
    new Array(instructionCounts.get("r") ?? 0).fill("r"),
    new Array(instructionCounts.get("v") ?? 0).fill("v"),
    new Array(instructionCounts.get("b") ?? 0).fill("b"),
    new Array(instructionCounts.get("g") ?? 0).fill("g"),
    new Array(instructionCounts.get("y") ?? 0).fill("y"),
    new Array(instructionCounts.get("o") ?? 0).fill("o"),
  ].flat();

  return countSteps(instructions);
};

const countSteps = (program: string[]) => {
  let startPosition = "r";

  let steps = 0;

  for (const instruction of program) {
    const startIndex = TAPE.indexOf(startPosition);
    const cutTape = TAPE.slice(startIndex + 1);
    steps += cutTape.indexOf(instruction) + 1;
    startPosition = instruction;
  }

  return steps;
}

export default {
  silver,
  gold,
} satisfies Day;
