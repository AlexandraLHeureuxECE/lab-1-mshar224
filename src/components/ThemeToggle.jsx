import React from "react";
import "./ThemeToggle.css";

const OPTIONS = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export default function ThemeToggle({ mode, setMode }) {
  return (
    <div className="themeToggle" role="group" aria-label="Theme mode">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`themeBtn ${mode === opt.value ? "active" : ""}`}
          onClick={() => setMode(opt.value)}
          aria-pressed={mode === opt.value}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
