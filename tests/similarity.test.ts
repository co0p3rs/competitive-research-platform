import assert from "node:assert/strict";
import test from "node:test";
import { groupSimilar, jaccardSimilarity } from "../src/similarity.js";

test("calculates token similarity", () => {
  assert.equal(jaccardSimilarity("red blue", "red green"), 1 / 3);
});

test("groups similar documents", () => {
  const groups = groupSimilar([{ text: "skin care routine" }, { text: "skin care routine guide" }, { text: "running shoes" }], 0.7);
  assert.equal(groups.length, 2);
});
