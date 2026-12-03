/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#4A101B",
          light: "#6B1A29",
          dark: "#2E0A11",
        },
        obsidian: "#18090D",
        charcoal: "#151515",
        steel: "#6B6B6B",
        mist: "#D8D5D2",
        cream: "#F4F1EC",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        heading: ["'Manrope'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      fontSize: {
        "fluid-xs": "clamp(0.75rem, 0.7rem + 0.2vw, 0.875rem)",
        "fluid-sm": "clamp(0.875rem, 0.8rem + 0.3vw, 1rem)",
        "fluid-base": "clamp(1rem, 0.95rem + 0.3vw, 1.125rem)",
        "fluid-lg": "clamp(1.25rem, 1.1rem + 0.6vw, 1.75rem)",
        "fluid-xl": "clamp(1.75rem, 1.4rem + 1.5vw, 2.75rem)",
        "fluid-2xl": "clamp(2.25rem, 1.6rem + 2.8vw, 4rem)",
        "fluid-3xl": "clamp(2.75rem, 1.8rem + 4vw, 5.5rem)",
        "fluid-4xl": "clamp(3.25rem, 1.6rem + 6.5vw, 8rem)",
        "fluid-hero": "clamp(2.75rem, 1.2rem + 7vw, 9rem)",
      },
      letterSpacing: {
        tightest2: "-0.04em",
        wide2: "0.15em",
        wide3: "0.25em",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      zIndex: {
        1: 1,
        2: 2,
        60: 60,
        70: 70,
        80: 80,
        90: 90,
        100: 100,
      },
      screens: {
        xs: "375px",
      },
    },
  },
  plugins: [],
};
