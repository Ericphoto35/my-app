/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'blanc-pur': '#FFFFFF',
        'blanc-ivoire': '#F8F9FA',
        'blanc-coquille': '#F5F5F5',
        'blanc-lin': '#FAF9F6',
        'blanc-perle': '#F0EAE6',
        'blanc-creme': '#FFFDD0',
        'blanc-neige': '#FFFAFA',
        'gris-ardoise': '#334155',
      },
    },
  },
  plugins: [],
}
