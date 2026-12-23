const API_HOST = "api-football-v1.p.rapidapi.com";
const API_BASE_URL = `https://${API_HOST}/v3`;
const PREMIER_LEAGUE_ID = 39;
const CURRENT_SEASON = 2026;

export type GameweekPhase = "upcoming" | "active" | "finalizing" | "finished";

export interface GameweekState {
  currentGameweek: number;
  phase: GameweekPhase;
  deadline: string;
  kickoff: string;
  lastKickoff: string;
  finalizationAt: string;
  locked: boolean;
}

export function deriveGameweekPhase(
  nowMs: number,
  deadlineMs: number,
  kickoffMs: number,
  finalizationMs: number,
  allPlayed = false,
): GameweekPhase {
  if (nowMs < deadlineMs) return "upcoming";
  if (nowMs < kickoffMs) return "active";
  if (nowMs < finalizationMs || !allPlayed) return "finalizing";
  return "finished";
}

function finalizationAtFor(lastKickoffMs: number): number {
  const londonParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(lastKickoffMs));
  const year = Number(londonParts.find((part) => part.type === "year")?.value);
  const month = Number(londonParts.find((part) => part.type === "month")?.value);
  const day = Number(londonParts.find((part) => part.type === "day")?.value);
  return Date.UTC(year, month - 1, day + 1, 9, 0, 0);
}

export interface Round { id: number; kickoff: number; lastKickoff: number; finished: boolean }

const DAY = 24 * 60 * 60 * 1000;
const DEADLINE_LEAD_MS = 90 * 60 * 1000;

/** Groups EPL fixtures into rounds. Matches moved more than 4 days from the rest are ignored. */
export function buildRounds(fixtures: Array<{ round: string; date: string; status: string }>): Round[] {
  const byRound = new Map<number, Array<{ at: number; done: boolean }>>();
  for (const f of fixtures) {
    const id = Number(f.round.match(/(\d+)\s*$/)?.[1]);
    const at = Date.parse(f.date);
    if (!id || !Number.isFinite(at) || ["PST", "CANC", "TBD"].includes(f.status)) continue;
    byRound.set(id, [...(byRound.get(id) ?? []), { at, done: ["FT", "AET", "PEN"].includes(f.status) }]);
  }
  return [...byRound].map(([id, all]) => {
    const sorted = all.map((m) => m.at).sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    const main = all.filter((m) => Math.abs(m.at - median) <= 4 * DAY);
    const times = main.map((m) => m.at);
    return { id, kickoff: Math.min(...times), lastKickoff: Math.max(...times), finished: main.every((m) => m.done) };
  }).sort((a, b) => a.id - b.id);
}

let cache: { expiresAt: number; rounds: Round[] } | null = null;

async function getRounds(): Promise<Round[]> {
  if (cache && cache.expiresAt > Date.now()) return cache.rounds;
  const key = process.env.RAPIDAPI_KEY;
  if (!key) throw new Error("RAPIDAPI_KEY is not set on the server");
  const query = new URLSearchParams({ league: String(PREMIER_LEAGUE_ID), season: String(CURRENT_SEASON) });
  const upstream = await fetch(`${API_BASE_URL}/fixtures?${query}`, {
    headers: { "x-rapidapi-key": key, "x-rapidapi-host": API_HOST },
  });
  if (!upstream.ok) throw new Error(`Gameweek fixture lookup failed with status ${upstream.status}`);
  const body = await upstream.json() as {
    response?: Array<{ fixture: { date: string; status: { short: string } }; league: { round: string } }>;
  };
  const rounds = buildRounds((body.response ?? []).map((f) => ({ round: f.league.round, date: f.fixture.date, status: f.fixture.status.short })));
  if (!rounds.length) throw new Error("No fixtures found; refusing to guess the gameweek");
  cache = { expiresAt: Date.now() + 10 * 60 * 1000, rounds };
  return rounds;
}

/** From this gameweek's deadline up to the next one (all five leagues). */
export async function getGameweekWindow(gameweek: number) {
  const rounds = await getRounds();
  const round = rounds.find((r) => r.id === gameweek);
  if (!round) throw new Error(`Unknown gameweek ${gameweek}`);
  const next = rounds.find((r) => r.id === gameweek + 1);
  const from = round.kickoff - DEADLINE_LEAD_MS;
  return { from, to: next ? next.kickoff - DEADLINE_LEAD_MS : from + 7 * DAY };
}

export async function getAuthoritativeGameweekState(now = new Date()): Promise<GameweekState> {
  return getGameweekState(undefined, now);
}

export async function getGameweekState(gameweek?: number, now = new Date()): Promise<GameweekState> {
  const rounds = await getRounds();
  const nowMs = now.getTime();
  const round = gameweek != null
    ? rounds.find((r) => r.id === gameweek)
    : rounds.find((r) => nowMs < finalizationAtFor(r.lastKickoff)) ?? rounds[rounds.length - 1];
  if (!round) throw new Error("Could not determine the gameweek; refusing to guess");

  const deadlineMs = round.kickoff - DEADLINE_LEAD_MS;
  const finalizationMs = finalizationAtFor(round.lastKickoff);
  const phase = deriveGameweekPhase(nowMs, deadlineMs, round.kickoff, finalizationMs, round.finished);
  return {
    currentGameweek: round.id,
    phase,
    deadline: new Date(deadlineMs).toISOString(),
    kickoff: new Date(round.kickoff).toISOString(),
    lastKickoff: new Date(round.lastKickoff).toISOString(),
    finalizationAt: new Date(finalizationMs).toISOString(),
    locked: phase !== "upcoming",
  };
}
