/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rialoLight: "#e8e3d5",
        rialoDark: "#010101",
      },
    },
  },
  plugins: [],
};
