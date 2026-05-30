// tailwind.config.cjs
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#050A14",
        bg2: "#080E1C",
        cyan: "#00F5FF",
        violet: "#BF5FFF",
        white: "#FFFFFF",
        gray: "#8892A4",
        "card-bg": "rgba(255,255,255,0.04)",
        "card-border": "rgba(0,245,255,0.15)"
      },
      keyframes: {
        drift1: {
          "0%,100%": { transform: "translate(0,0)" },
          "33%": { transform: "translate(60px,-40px)" },
          "66%": { transform: "translate(-30px,60px)" }
        },
        drift2: {
          "0%,100%": { transform: "translate(0,0)" },
          "33%": { transform: "translate(-70px,30px)" },
          "66%": { transform: "translate(40px,-50px)" }
        },
        drift3: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-80px,40px)" }
        },
        drift4: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(50px,-60px)" }
        },
        drift5: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-40px,50px)" }
        },
        fadeDown: {
          "from": { opacity: "0", transform: "translateY(-20px)" },
          "to": { opacity: "1", transform: "translateY(0)" }
        },
        fadeUp: {
          "from": { opacity: "0", transform: "translateY(40px)" },
          "to": { opacity: "1", transform: "translateY(0)" }
        },
        floatName: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        floatPhoto: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        spinSlow: {
          "from": { transform: "rotate(0deg)" },
          "to": { transform: "rotate(360deg)" }
        },
        ping: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(0,245,255,0.7)" },
          "50%": { boxShadow: "0 0 0 8px rgba(0,245,255,0)" }
        }
      },
      animation: {
        "drift1": "drift1 18s ease-in-out infinite",
        "drift2": "drift2 22s ease-in-out infinite",
        "drift3": "drift3 15s ease-in-out infinite",
        "drift4": "drift4 25s ease-in-out infinite",
        "drift5": "drift5 20s ease-in-out infinite",
        "fadeDown": "fadeDown 0.8s ease forwards",
        "fadeUp": "fadeUp 1s ease both",
        "floatName": "floatName 3s ease-in-out infinite",
        "floatPhoto": "floatPhoto 4s ease-in-out infinite",
        "spinSlow": "spinSlow 20s linear infinite",
        "ping": "ping 2s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
