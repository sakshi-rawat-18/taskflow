// context/ThemeContext.jsx
// Ye file 3 kaam karti hai:
// 1. Context banao
// 2. State aur functions banao
// 3. Provider se wrap karo

import { createContext, useContext, useState } from 'react';

// Step 1 — Context banao — ek khaali "container"
// ThemeContext = wo container jisme theme data rahega
export const ThemeContext = createContext();

// Step 2 — Provider component banao
// Ye component poori app ko wrap karega
// Andar ke sab components ko theme data milega
export const ThemeProvider = ({ children }) => {
  // theme state — "light" ya "dark"
  const [theme, setTheme] = useState("light");

  // toggle function — light → dark → light → dark
  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
    //              ↑ pehle kya tha    ↑ ulta kar do
  };

  // dark mode ke liye colors
  // ye object har component mein use hoga
  const colors = {
    light: {
      background: "#ffffff",
      text: "#111111",
      border: "#e5e7eb",
      cardBg: "#ffffff",
      headerBg: "#ffffff",
      inputBg: "#ffffff",
      secondaryText: "#6b7280"
    },
    dark: {
      background: "#1a1a2e",
      text: "#e2e8f0",
      border: "#374151",
      cardBg: "#16213e",
      headerBg: "#0f0f23",
      inputBg: "#16213e",
      secondaryText: "#9ca3af"
    }
  };

  // value — ye sab context mein available hoga
  // koi bhi component useContext se ye le sakta hai
  const value = {
    theme,           // "light" ya "dark"
    toggleTheme,     // toggle karne ka function
    colors: colors[theme]  // current theme ke colors
  };

  return (
    // Provider ke andar jo bhi hai — usse value milegi
    <ThemeContext.Provider value={value}>
      {children}
      {/* children = jo bhi Provider ke andar wrap kiya hai */}
      {/* yaani poori App */}
    </ThemeContext.Provider>
  );
};

// Step 3 — Custom hook banao
// Ye sirf shortcut hai — har jagah useContext(ThemeContext) likhne ki jagah
// useTheme() likhenge — chhota aur clean
export const useTheme = () => {
  return useContext(ThemeContext);
};