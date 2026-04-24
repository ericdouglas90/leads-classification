module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        ocean: "#0b4f6c",
        mint: "#0f766e",
        ember: "#b45309",
        ruby: "#b91c1c",
        steel: "#475569"
      },
      boxShadow: {
        plate: "0 18px 40px -18px rgba(2, 6, 23, 0.35)",
        glow: "0 0 0 1px rgba(148, 163, 184, 0.2), 0 20px 50px -25px rgba(8, 47, 73, 0.45)"
      },
      fontFamily: {
        headline: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: []
};