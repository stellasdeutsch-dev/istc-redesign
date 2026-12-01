"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

/** Runs before paint so the stored theme never flashes. Injected in the layout. */
export const themeScript = `(function(){try{var s=localStorage.getItem("istc-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    setReady(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("istc-theme", next);
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition duration-200 ease-out hover:border-border-strong hover:text-text active:scale-95 motion-reduce:active:scale-100"
      aria-label={ready ? `Switch to ${theme === "dark" ? "light" : "dark"} theme` : "Switch theme"}
      aria-pressed={ready ? theme === "dark" : undefined}
    >
      <svg
        viewBox="0 0 20 20"
        width="17"
        height="17"
        fill="none"
        aria-hidden
        className="transition-transform duration-300 ease-out motion-reduce:transform-none"
        style={{ transform: theme === "dark" ? "rotate(-18deg)" : "rotate(0deg)" }}
      >
        {theme === "dark" ? (
          <path
            d="M15.5 12.3A6.2 6.2 0 0 1 7.7 4.5a6.2 6.2 0 1 0 7.8 7.8Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.4" />
            <path
              d="M10 2v2m0 12v2M2 10h2m12 0h2M4.4 4.4l1.4 1.4m8.4 8.4 1.4 1.4m0-11.2-1.4 1.4m-8.4 8.4-1.4 1.4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </button>
  );
}
