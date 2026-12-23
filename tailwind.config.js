/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ripple: {
          ivory: "#FAF8F5",
          cream: "#F3EFE8",
          beige: "#E7DFD3",
          sand: "#D8CEC0",
          taupe: "#9E9183",
          bronze: "#C59B27",
          bronzeLight: "#DFBE5F",
          bronzeDark: "#9A7718",
          espresso: "#1F1D1B",
          charcoal: "#46423E",
          sage: "#6D7668",
        },
        // Preserved semantic aliases for shared backend/admin/modal components
        royal: {
          crimson: "#C59B27",
          ruby: "#9A7718",
          darkRed: "#1F1D1B",
          gold: "#D4AF37",
          goldBright: "#EBD17E",
          goldLight: "#F2E2A6",
          goldDark: "#9A7718",
          cream: "#F3EFE8",
          ivory: "#FAF8F5",
          charcoal: "#1F1D1B",
        },
      },
      fontFamily: {
        display: ['"Tenor Sans"', "sans-serif"],
        serif: ['"Tenor Sans"', "sans-serif"],
        sans: ['"Montserrat"', "sans-serif"],
        script: ['"Tenor Sans"', "sans-serif"],
      },
      boxShadow: {
        royal: "0 12px 32px -8px rgba(35, 31, 29, 0.08)",
        "card-hover": "0 20px 40px -12px rgba(35, 31, 29, 0.12)",
        "gold-glow": "0 0 24px rgba(179, 147, 107, 0.25)",
      },
    },
  },
  plugins: [],
};
