"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";
import { SITE_PROFILE } from "@/lib/data";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "LinkedIn", href: "/#linkedin" },
  { label: "Projects", href: "/#projects" },
  { label: "Design", href: "/#design" },
  { label: "Craft Lab", href: "/#ui" },
  { label: "Experience", href: "/#experience" },
];

export function Navbar({ isHome = false }: { isHome?: boolean }) {
  const { theme, toggleTheme, setSearchOpen } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 h-[68px] w-full shell-inset flex items-center justify-between transition-colors duration-240 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop-blur-[14px]"
        style={{
          backgroundColor: scrolled ? "var(--bg-nav-scrolled)" : "var(--bg-nav)",
          borderBottom: scrolled
            ? "1px solid var(--border-hairline)"
            : "1px solid transparent",
        }}
      >
        <Link
          href={isHome ? "#top" : "/"}
          className="brand-link inline-flex items-center gap-[9px] text-[15px] font-medium tracking-[-0.01em] text-[var(--text-primary)] no-underline group"
        >
          <BrandLogo className="w-[20px] h-[20px] transition-transform duration-300 ease-out group-hover:scale-105" />
          <span>{SITE_PROFILE.brandName}</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-[18px]">
          <div id="nav-links" className="flex items-center gap-[16px]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-normal text-[var(--text-primary)] hover:underline underline-offset-4 decoration-[var(--border-strong)] whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search (Ctrl+K)"
            className="inline-flex items-center gap-[8px] h-[34px] px-[10px] rounded-[7px] text-[13px] text-[var(--text-secondary)] border border-[var(--border-hairline)] transition-colors duration-180 ease-out cursor-pointer shrink-0"
            style={{ backgroundColor: "var(--bg-pill)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--bg-pill-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--bg-pill)";
            }}
          >
            <Search className="w-[13.5px] h-[13.5px] text-[var(--text-muted)]" />
            <span>Search</span>
            <kbd className="font-mono text-[10.5px] px-[5px] py-[2px] rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-shell)] text-[var(--text-secondary)] leading-none">
              Ctrl K
            </kbd>
          </button>

          <span className="h-[16px] w-[1px] bg-[var(--border-hairline)]" aria-hidden="true" />

          <button
            type="button"
            onClick={handleThemeClick}
            aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
            aria-pressed={theme === "dark"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="w-[32px] h-[32px] rounded-full inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[rgba(20,20,20,0.07)] dark:hover:bg-[rgba(255,255,255,0.1)] active:scale-[0.96] transition-[background-color,transform] duration-180 cursor-pointer shrink-0"
          >
            {theme === "dark" ? (
              <Sun className="w-[16px] h-[16px]" />
            ) : (
              <Moon className="w-[16px] h-[16px]" />
            )}
          </button>
        </nav>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-[8px]">
          <button
            type="button"
            onClick={handleThemeClick}
            aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
            aria-pressed={theme === "dark"}
            className="w-[36px] h-[36px] rounded-full inline-flex items-center justify-center bg-[var(--bg-pill)] border border-[var(--border-hairline)] text-[var(--text-primary)] active:scale-95 transition-transform cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-[16px] h-[16px]" />
            ) : (
              <Moon className="w-[16px] h-[16px]" />
            )}
          </button>
          <span className="h-[16px] w-[1px] bg-[var(--border-hairline)]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="w-[36px] h-[36px] rounded-full inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[rgba(20,20,20,0.06)] active:scale-95 transition-transform cursor-pointer"
          >
            {mobileOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </header>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="md:hidden sticky top-[68px] z-30 bg-[var(--bg-shell)] border-b border-[var(--border-hairline)] px-[20px] py-[16px] flex flex-col gap-[12px]">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-[15px] py-[4px] text-[var(--text-primary)]"
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen(true);
            }}
            className="mt-[4px] inline-flex items-center justify-between h-[40px] px-[12px] rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[14px] text-[var(--text-secondary)]"
          >
            <span className="inline-flex items-center gap-[8px]">
              <Search className="w-[14px] h-[14px]" />
              Search portfolio
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">Ctrl K</span>
          </button>
        </div>
      )}
    </>
  );
}
