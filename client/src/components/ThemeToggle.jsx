
import React from "react";
import { useTheme } from "../context/ThemeContext";
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      aria-pressed={theme === "dark"}
      title="Toggle theme"
    >
      <span className="theme-icon">
        {theme === "light" ? "☀️" : "🌙"}
      </span>

      <span className="theme-label">
        {theme === "light" ? "Light Mode" : "Night Study"}
      </span>
    </button>
  );
};

export default ThemeToggle;
