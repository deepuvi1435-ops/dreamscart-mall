/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#f6f6ff",
        "surface-bright": "#f6f6ff",
        "surface-container": "#e2e7ff",
        "surface-container-high": "#d9e2ff",
        "surface-container-highest": "#d1dcff",
        "surface-container-low": "#eef0ff",
        "surface-container-lowest": "#ffffff",
        "surface-dim": "#c7d4fa",
        "surface-tint": "#0050d4",
        "surface-variant": "#d1dcff",
        primary: "#0050d4",
        "primary-container": "#7b9cff",
        "primary-dim": "#0046bb",
        "primary-fixed": "#7b9cff",
        "primary-fixed-dim": "#658eff",
        "on-primary": "#f1f2ff",
        secondary: "#4d5d73",
        "secondary-container": "#c8d8f3",
        tertiary: "#815100",
        "tertiary-container": "#f8a010",
        error: "#b31b25",
        "error-container": "#fb5151",
        "on-surface": "#272e42",
        "on-surface-variant": "#535b71",
        outline: "#6f768e",
        "outline-variant": "#a5adc6",
        accent: "#F59E0B",
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"], // Default is inter
      },
      boxShadow: {
        ambient: "0px 20px 40px rgba(39, 46, 66, 0.06)",
      },
      backgroundImage: {
        "primary-gradient": "linear-gradient(135deg, #0050d4, #7b9cff)",
      },
      borderRadius: {
        xl: "0.75rem",
        full: "9999px",
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
      }
    },
  },
  plugins: [],
}
