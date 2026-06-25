import React, { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider(props) {
  const [darkMode, setDarkMode] = useState(false);

  function flipTheme() {
    setDarkMode(!darkMode);
  }

  return (
    <ThemeContext.Provider value={{ darkMode, flipTheme }}>
      {props.children}
    </ThemeContext.Provider>
  );
}