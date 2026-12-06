import React from "react";
import useLanguage from "../hooks/useLanguage";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ theme, onChange }) {
  const { text } = useLanguage();
  const nextTheme = theme === "light" ? "dark" : "light";

  const label = nextTheme === "dark" ? text.darkTheme : text.lightTheme;

  return (
    <button
      className="icon-button theme-toggle"
      type="button"
      onClick={() => onChange(nextTheme)}
      title={label}
      aria-label={label}
    >
      {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
