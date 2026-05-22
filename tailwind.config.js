export default {
    darkMode: 'class', // 🩵 Add this line
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      keyframes: {
        scrollLTR: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
       
      },
      animation: {
        scrollLTR: 'scrollLTR 25s linear infinite',
        
      },
      colors: {
        "luxury-black": "#0e0e0e",
        "luxury-white": "#f8f8f8",
        "luxury-gold": "#ff711fff",
        "luxury-gold-dark": "#f7910bff",
      },
    },
  },
  plugins: [],
};
