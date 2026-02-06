import { useEffect, useState } from "react";

const STORAGE_KEY = "theme-mode"; // "system" | "light" | "dark"

function applyTheme(mode) {
  const root = document.documentElement;

  if (mode === "system") {
    // Remove override so CSS prefers-color-scheme can take over
    root.removeAttribute("data-theme");
    return;
  }

  root.setAttribute("data-theme", mode);
}

export function useTheme() {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" || saved === "system"
      ? saved
      : "system";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode);
    applyTheme(mode);
  }, [mode]);

  return { mode, setMode };
}
