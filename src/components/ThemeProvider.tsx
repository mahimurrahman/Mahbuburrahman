"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { runInkThemeTransition } from "@/lib/theme-ink";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setTheme: (next: Theme) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribeTheme(cb: () => void) {
  window.addEventListener("portfolio-theme-change", cb);
  return () => window.removeEventListener("portfolio-theme-change", cb);
}

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getThemeServerSnapshot(): Theme {
  return "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const applyTheme = useCallback((next: Theme) => {
    if (next === "dark") {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore
    }
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      runInkThemeTransition(origin, (isDark) => {
        applyTheme(isDark ? "dark" : "light");
      });
    },
    [applyTheme]
  );

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, setTheme: applyTheme, searchOpen, setSearchOpen }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
