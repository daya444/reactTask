import React, { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./ThemeContext";
import { FormProvider } from "./FormContext";

import "./App.css";
import Wizard from "./Wizard";

function MainScreen() {
  const themeStuff = useContext(ThemeContext);

  return (
    <div className={themeStuff.darkMode ? "page dark" : "page"}>
      <div className="top-bar">
        <span className="logo-text">QuickForm</span>
        <button onClick={themeStuff.flipTheme}>
          {themeStuff.darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <FormProvider>
        <Wizard />
      </FormProvider>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MainScreen />
    </ThemeProvider>
  );
}

export default App;