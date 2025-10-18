/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    // include html generated for popup and content
    "./src/pages/**/*.{ts,tsx,html}",
  ],
  theme: { extend: {} },
  plugins: [],
}
