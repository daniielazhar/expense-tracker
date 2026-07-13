/** @type {import('tailwindcss').Config} */
export default {
  // "content" tells Tailwind which files to scan for class names,
  // so it only generates CSS for classes you actually use (keeps the file small).
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
