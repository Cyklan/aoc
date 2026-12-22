import type { Day, DayFunction } from "@day";
import { splitLines } from "../../../lib/helper/splitLines";
import { sortAscByKey, sortDescByKey } from "../../../lib/helper/sort";
import { lessThanByKey, moreThanByKey } from "../../../lib/helper/compare";

const silver: DayFunction = async (input) => {
  const lines = splitLines(input).map((id) => parseInt(id));
  const count = parseLines(lines);

  return getThreeMultiplied(count, "asc");
};

const gold: DayFunction = async (input) => {
  const lines = splitLines(input).map((id) => parseInt(id)).filter(n => !Number.isNaN(n));
  const count = parseLines(lines);

  return getThreeMultiplied(count, "desc");
};

const parseLines = (input: number[]) => {
  const count = new Map<number, number>();
  for (const line of input) {
    if (!count.has(line)) {
      count.set(line, 1);
    } else {
      count.set(line, count.get(line)! + 1)
    }
  }

  return count;
}

const getThreeMultiplied = (count: Map<number, number>, sortDir: "asc" | "desc") => {
  let three: { count: number, id: number }[] = [];

  for (const [id, amount] of count.entries()) {
    if (three.some(sortDir === "asc"
      ? lessThanByKey("count", amount)
      : moreThanByKey("count", amount))
      || three.length < 3
    ) {
      three.unshift({ count: amount, id });
      three = three.slice(0, 3);
      three.sort(sortDir === "asc" ? sortAscByKey("count") : sortDescByKey("count"));
    }
  }

  return three.reduce((prev, curr) => {
    return prev * curr.id
  }, 1).toString();
}



export default {
  silver,
  gold,
} satisfies Day;
