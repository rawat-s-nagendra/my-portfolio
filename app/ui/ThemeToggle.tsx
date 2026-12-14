"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.querySelector(".v2")?.classList.contains("dark") ?? false);
  }, []);

  const toggle = () => {
    const root = document.querySelector(".v2");
    const next = !dark;
    root?.classList.toggle("dark", next);
    localStorage.setItem("lf-theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <button className={`lf-toggle ${dark ? "on" : ""}`} onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>
      <span className="lf-toggle-knob">{dark ? "🌜" : "🌞"}</span>
    </button>
  );
}
