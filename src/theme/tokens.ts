import { League } from "@/types";
import { THEMES } from "./themes";

// Shared visual language for the fantasy matchday experience.
// Mutable on purpose: the root view remounts when the theme changes.
export const colors = { ...THEMES.indigo };

export const LEAGUES: League[] = [
  { id: "epl", label: "Premier League", color: "#8B5CF6" },
  { id: "laliga", label: "La Liga", color: "#F59E0B" },
  { id: "seriea", label: "Serie A", color: "#38BDF8" },
  { id: "bundesliga", label: "Bundesliga", color: "#F87171" },
  { id: "ligue1", label: "Ligue 1", color: "#D9E65B" },
];

export const leagueColor = (id: string): string =>
  LEAGUES.find((l) => l.id === id)?.color ?? colors.muted;
