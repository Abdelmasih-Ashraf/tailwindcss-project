 /** @type {import('tailwindcss').Config} */
export default {
    content: ["./*.{html,js}"],
    theme: {
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
      extend: {},
      keyframes: {
        move: {
          "50%": { transform: "translateY(-1rem)" }
        }
      },
      animation: {
        movingY: "move 3s linear infinite"
      }

    },
    plugins: [],
  }