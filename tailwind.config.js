/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        base: "rgb(var(--base) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        elevated: "rgb(var(--elevated) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        turf: "rgb(var(--turf) / <alpha-value>)",
        turfdim: "rgb(var(--turfdim) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        danger: "rgb(var(--danger) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Oswald_500Medium"],
        "display-bold": ["Oswald_700Bold"],
        body: ["Vazirmatn_400Regular"],
        "body-medium": ["Vazirmatn_600SemiBold"],
      },
    },
  },
  plugins: [],
};
