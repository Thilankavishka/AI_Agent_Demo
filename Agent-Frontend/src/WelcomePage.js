import React, { useContext } from "react";
import { UserContext } from "./context";
import { ThemeContext } from "./context_"; // Imported to use the theme

const WelcomePage = () => {
  const user = useContext(UserContext);
  const theme = useContext(ThemeContext); // Consumes "dark"

  return (
    <div className={`page-${theme}`}>
      <h1>Welcome User:</h1>
      <p>
        Name: {user?.name} id: {user?.id}
      </p>
      <p>Current Theme: {theme}</p>
    </div>
  );
};

export default WelcomePage;
