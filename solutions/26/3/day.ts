import type { Day, DayFunction } from "@day";
import { splitLines } from "../../../lib/helper/splitLines";
import { splitChars } from "../../../lib/helper/splitChars";
import { indexOfAll } from "../../../lib/helper/indexOfAll";

const TREE = "#";
const EMPTY = ".";

const silver: DayFunction = async (input) => {
  const grid = splitLines(input).map(splitChars);
 
  return regularSquareDetection(grid);
};

const gold: DayFunction = async (input) => {
  const grid = splitLines(input).map(splitChars);
  let squareCount = regularSquareDetection(grid);
  squareCount += rotatedSquareDetection(grid);

  return squareCount;
};

const regularSquareDetection = (grid: string[][]) => {
 let squareCount = 0;

  for (let y = 0; y < grid.length - 1; y++) {
    for (let x = 0; x < grid[y]!.length - 1; x++) {
      if (grid[y]![x] === EMPTY) {
        continue;
      }

      const x1 = x;
      const y1 = y;

      const otherTreesAtY1 = indexOfAll(grid[y1]!, TREE, x1);

      for (const x2 of otherTreesAtY1) {
        const squareSize = x2 - x1;
        if (squareSize === 0) {
          continue;
        }
        const y2 = y1 + squareSize;
        if (grid[y2]?.[x1] === TREE && grid[y2]?.[x2] === TREE) {
          squareCount++;
          continue;
        }
      }
    }
  }

  return squareCount;
}

const rotatedSquareDetection = (grid: string[][]) => {
  let squareCount = 0;

  const treePositions: number[][] = [];
  for (let y = 0; y < grid.length; y++) {
    treePositions.push(indexOfAll(grid[y]!, TREE));
  }

  for (let y = 0; y < grid.length - 1; y++) {
    for (let x = 1; x < grid[y]!.length - 1; x++) {
      if (grid[y]![x] === EMPTY) {
        continue;
      }

      const x1 = x;
      let y1 = y;

      for (let y2 = y1 + 1; y2 < grid.length - 1; y2++) {
        const trees = treePositions[y2]!.filter(treeIndex => treeIndex !== x1);
        if (trees.length === 0) {
          continue;
        }

        for (const xTree of trees)  {
          const xDelta = xTree - x1;
          const yDelta = y2 - y1;

          const x3 = x1 + (xDelta - yDelta);
          const y3 = y1 + xDelta + yDelta;

          if (grid[y3]?.[x3] !== TREE) {
            continue;
          }

          const x4 = x1 - yDelta;
          const y4 = y1 + xDelta;

          if (grid[y4]?.[x4] !== TREE) {
            continue;
          }

          if ([y2, y3, y4].some(y => y < y1)) {
            continue;
          }

          squareCount++;
        }
      }
    }
  }

  return squareCount;
} 

export default {
  silver,
  gold,
} satisfies Day;
