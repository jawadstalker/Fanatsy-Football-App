import assert from "node:assert/strict";
import test from "node:test";
import { calculateSquadTotal, score } from "./scoring";

test("60 minutes, one goal and a clean sheet score by position", () => {
  const base = { games: { minutes: 60 }, goals: { total: 1, assists: 0, saves: 0 }, penalty: { saved: 0, missed: 0 }, cards: { yellow: 0, red: 0 } };
  assert.equal(score(base, "GK", 0), 16);
  assert.equal(score(base, "DEF", 0), 12);
  assert.equal(score(base, "MID", 0), 8);
  assert.equal(score(base, "FWD", 0), 6);
});

test("triple captain multiplies the effective captain by three", () => {
  const points = new Map([[1, 10], [2, 6], [12, 5]]);
  const ids = Array.from({ length: 12 }, (_, i) => i + 1);
  assert.equal(calculateSquadTotal(points, ids, 1, 2, ["tripleCaptain"], ids.slice(0, 11)), 36);
});

test("vice captain replaces a captain who did not play", () => {
  const points = new Map([[2, 6], [3, 5]]);
  assert.equal(calculateSquadTotal(points, [1, 2, 3], 1, 2, [], [1, 2]), 17);
});

test("bench boost includes all 15 players", () => {
  const points = new Map([[1, 2], [2, 3], [3, 4], [4, 5]]);
  assert.equal(calculateSquadTotal(points, [1, 2, 3, 4], 1, 2, ["benchBoost"], [1, 2, 3]), 16);
});
