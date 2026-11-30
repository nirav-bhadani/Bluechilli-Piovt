import type { Config } from "tailwindcss";

// Tailwind is used for the chat UI only. The cloned home page is styled by the
// Pivot theme stylesheet (public/css/pivot-theme.css), so Tailwind's global
// reset is switched off and a scoped reset for `.pv-chat` lives in globals.css.
// Colours come from the theme's CSS variables on pivot-group.uk.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  corePlugins: {
    preflight: false,
    // The Pivot footer uses its own `.container` class; keep Tailwind's
    // max-width container from capping it.
    container: false,
  },
  theme: {
    extend: {
      colors: {
        // Navy: header, footer, buttons
        ink: {
          DEFAULT: "#15263a",
          deep: "#101e2d",
        },
        // Pink: accent. `dark` is the text-safe shade on white.
        brand: {
          DEFAULT: "#e25494",
          dark: "#b4286a",
        },
        // Light blue: accent. `dark` is the text-safe shade on white.
        sky: {
          DEFAULT: "#46b0d4",
          dark: "#116f91",
          soft: "#e9f6fb",
        },
        // Orange: the "Contact" button
        orange: {
          DEFAULT: "#fbaf44",
          hover: "#f59e1f",
        },
        leaf: "#99c558",
        mute: "#5b6673",
        line: "#e3e7ec",
        surface: "#f4f6f8",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
        display: ["Raleway", "Poppins", "system-ui", "sans-serif"],
      },
      spacing: {
        4.5: "1.125rem",
      },
      borderRadius: {
        pill: "80px",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(16,24,40,0.05)",
        soft: "0 2px 10px -4px rgba(16,24,40,0.12)",
        card: "0 8px 24px -12px rgba(16,24,40,0.18)",
        premium: "0 30px 70px -30px rgba(16,30,45,0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
