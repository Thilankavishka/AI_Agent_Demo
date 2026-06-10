import React from "react";
import UserProvider from "./context"; // Provides UserContext
import { ThemeContext } from "./context_"; // Provides ThemeContext
import Agent from "./Agent";

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <UserProvider>
        <Agent />
      </UserProvider>
    </ThemeContext.Provider>
  );
}

export default App;
