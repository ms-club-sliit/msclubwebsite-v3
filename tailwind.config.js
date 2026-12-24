/** @type {import('tailwindcss').Config} */

// Colors come from CSS variables in src/app/globals.css (":root" = light, ".dark" = dark),
// so one class like `bg-card text-fg` works in both themes without `dark:` variants.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ink neutral ramp
        deep: v("deep"), // deepest surface: footer, hero scrim
        page: v("page"), // page background
        card: v("card"), // cards, panels
        raised: v("raised"), // inputs, active tab, hover rows
        fg: {
          DEFAULT: v("fg"), // primary text
          2: v("fg-2"), // secondary text
          3: v("fg-3"), // muted text, icons, meta
        },
        line: {
          DEFAULT: "rgb(var(--fg) / 0.09)", // hairline border
          strong: "rgb(var(--fg) / 0.16)", // hover / focus border
        },
        // The one accent: the club's blue
        accent: {
          DEFAULT: "#2563eb", // fills (white text on it passes 4.5:1)
          hover: "#1d4ed8",
          ink: v("accent-ink"), // accent used as text
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        DEFAULT: "150ms",
      },
      maxWidth: {
        site: "72rem", // 1152px content width used by every section
      },
    },
  },
  plugins: [],
};
