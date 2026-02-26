export default {
  darkMode: "class", // 👈 important
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "bg-deep": "#e5dec1",
      },
    },
  },
  plugins: [],
};