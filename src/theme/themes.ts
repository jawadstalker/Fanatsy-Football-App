export const THEMES = {
  indigo: { base: "#1b1464", surface: "#2a2180", elevated: "#34299a", line: "#4a3fb0", turf: "#ffd23f", turfDim: "#9c8230", gold: "#ffd23f", ink: "#ffffff", muted: "#bdb8f0", danger: "#ff4d6d" },
  night: { base: "#07080d", surface: "#171a26", elevated: "#212535", line: "#2e3346", turf: "#5ef2c2", turfDim: "#2f7d66", gold: "#f4c96b", ink: "#f4f7ff", muted: "#99a0b8", danger: "#ff6b7d" },
  sunset: { base: "#3b0d3f", surface: "#5a1a58", elevated: "#6d2469", line: "#86367f", turf: "#ff9f45", turfDim: "#99602f", gold: "#ffd23f", ink: "#ffffff", muted: "#e6b8de", danger: "#ff6b81" },
  day: { base: "#f2f4ff", surface: "#ffffff", elevated: "#e0e4fb", line: "#c9cef0", turf: "#2f36c9", turfDim: "#8a8fe0", gold: "#8a5a00", ink: "#14163a", muted: "#545a85", danger: "#c4213f" },
};
export type ThemeName = keyof typeof THEMES;
