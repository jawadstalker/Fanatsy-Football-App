import { strict as assert } from "node:assert";
import { test } from "node:test";
import { deriveGameweekPhase, buildRounds } from "./gameweek";

const base = {
  deadline: Date.UTC(2026, 7, 15, 10),
  kickoff: Date.UTC(2026, 7, 15, 11),
  finalization: Date.UTC(2026, 7, 16, 9),
};

test("gameweek is upcoming before the official deadline", () => {
  assert.equal(deriveGameweekPhase(base.deadline - 1, base.deadline, base.kickoff, base.finalization), "upcoming");
});

test("gameweek becomes active after deadline and before kickoff", () => {
  assert.equal(deriveGameweekPhase(base.kickoff - 1, base.deadline, base.kickoff, base.finalization), "active");
});

test("gameweek remains finalizing until official finalization boundary", () => {
  assert.equal(deriveGameweekPhase(base.finalization - 1, base.deadline, base.kickoff, base.finalization, true), "finalizing");
});

test("gameweek is finished only after finalization and every match is played", () => {
  assert.equal(deriveGameweekPhase(base.finalization, base.deadline, base.kickoff, base.finalization, true), "finished");
});

test("a round with unplayed matches cannot be treated as finished early", () => {
  assert.equal(deriveGameweekPhase(base.finalization, base.deadline, base.kickoff, base.finalization, false), "finalizing");
});

test("a postponed match does not stretch its gameweek", () => {
  const [round] = buildRounds([
    { round: "Regular Season - 3", date: "2026-09-05T14:00:00Z", status: "FT" },
    { round: "Regular Season - 3", date: "2026-09-06T14:00:00Z", status: "FT" },
    { round: "Regular Season - 3", date: "2026-11-25T19:00:00Z", status: "NS" },
  ]);
  assert.equal(new Date(round.lastKickoff).toISOString(), "2026-09-06T14:00:00.000Z");
  assert.equal(round.finished, true);
});
