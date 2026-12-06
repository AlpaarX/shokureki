import React from "react";
import useLanguage from "../hooks/useLanguage";
import ThemeToggle from "./ThemeToggle";

export default function Header({ onThemeChange, theme }) {
  const { language, setLanguage, text } = useLanguage();

  return (
    <header className="workspace-header">
      <div className="workspace-header-actions">
        <select
          className="language-switch"
          aria-label={text.language}
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
        >
          <option value="en" lang="en">English</option>
          <option value="ja" lang="ja">日本語</option>
        </select>
        <ThemeToggle theme={theme} onChange={onThemeChange} />
      </div>
    </header>
  );
}
