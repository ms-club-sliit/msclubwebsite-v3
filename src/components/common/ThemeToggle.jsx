"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "theme";

const getInitialTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  const savedTheme = window.localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const applyTheme = (theme) => {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.setAttribute("data-theme", theme);
};

const ThemeToggle = ({ mobile = false }) => {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const initialTheme = getInitialTheme();
    setTheme(initialTheme);
    applyTheme(initialTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }
    applyTheme(theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const isDark = mounted && theme === "dark";
  const Icon = isDark ? Sun : Moon;
  const label = `Switch to ${isDark ? "light" : "dark"} mode`;

  if (mobile) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        className="flex h-11 w-full items-center justify-between rounded-lg px-3 text-[15px] text-fg-2 transition-colors hover:bg-raised hover:text-fg"
      >
        <span>{isDark ? "Light mode" : "Dark mode"}</span>
        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="hidden h-9 w-9 items-center justify-center rounded-lg text-fg-2 transition-colors hover:bg-raised hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:inline-flex"
    >
      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
