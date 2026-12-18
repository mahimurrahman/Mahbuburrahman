"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Copy,
  FolderKanban,
  Layers,
  Moon,
  Palette,
  PenTool,
  Phone,
  Search,
  Sun,
  X,
} from "lucide-react";
import { DESIGNS, FOLD_ITEMS, LINKEDIN_POSTS, PROJECTS, SITE_PROFILE } from "@/lib/data";
import { useTheme } from "./ThemeProvider";

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  group: "Pages" | "LinkedIn" | "Projects" | "Designs" | "Craft Lab" | "Actions";
  href?: string;
  external?: boolean;
  action?: () => void;
}

export function SearchDialog() {
  const { searchOpen, setSearchOpen, theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const entries = useMemo<SearchEntry[]>(() => {
    const pages: SearchEntry[] = [
      { id: "page-home", title: "Home", subtitle: "Mahbubur Rahman portfolio", group: "Pages", href: "/" },
      { id: "page-projects", title: "All Projects", subtitle: "Curated 2023–2024 Behance case studies", group: "Pages", href: "/projects/" },
      { id: "page-designs", title: "Designs", subtitle: "Curated posters, identities & digital art", group: "Pages", href: "/designs/" },
      { id: "page-fold", title: "Visual Craft Lab", subtitle: "Interactive studies & specs", group: "Pages", href: "/fold/#designs" },
      { id: "page-drawboard", title: "Drawboard", subtitle: "Full-screen sketching studio", group: "Pages", href: "/drawboard/" },
      { id: "page-gallery", title: "Drawboard Gallery", subtitle: "Community sketch wall", group: "Pages", href: "/drawboard/gallery/" },
    ];

    const linkedin: SearchEntry[] = LINKEDIN_POSTS.map((p) => ({
      id: `li-${p.id}`,
      title: p.title,
      subtitle: `${p.type} · ${p.date}`,
      group: "LinkedIn",
      href: p.href,
      external: true,
    }));

    const projects: SearchEntry[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      title: p.title,
      subtitle: p.summary,
      group: "Projects",
      href: `/projects/${p.slug}/`,
    }));

    const designs: SearchEntry[] = DESIGNS.map((d) => ({
      id: `design-${d.id}`,
      title: d.title,
      subtitle: `${d.subtitle} · ${d.year}`,
      group: "Designs",
      href: d.caseSlug ? `/projects/${d.caseSlug}/` : "/designs/",
    }));

    const craft: SearchEntry[] = FOLD_ITEMS.map((u) => ({
      id: `ui-${u.id}`,
      title: u.title,
      subtitle: "Visual Craft Lab study",
      group: "Craft Lab",
      href: `/fold/#designs/${u.id}`,
    }));

    const actions: SearchEntry[] = [
      {
        id: "act-theme",
        title: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        subtitle: "Toggle ink-spread theme",
        group: "Actions",
        action: () => toggleTheme(),
      },
      {
        id: "act-copy-email",
        title: "Copy email address",
        subtitle: SITE_PROFILE.email,
        group: "Actions",
        action: () => {
          navigator.clipboard?.writeText(SITE_PROFILE.email).catch(() => {});
          setCopiedNotice(true);
          setTimeout(() => setCopiedNotice(false), 1400);
        },
      },
      {
        id: "act-whatsapp",
        title: "Message on WhatsApp",
        subtitle: SITE_PROFILE.phoneDisplay,
        group: "Actions",
        href: SITE_PROFILE.whatsappUrl,
        external: true,
      },
    ];

    return [...pages, ...linkedin, ...projects, ...craft, ...designs, ...actions];
  }, [theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 14);
    return entries.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.subtitle.toLowerCase().includes(q) ||
        e.group.toLowerCase().includes(q)
    );
  }, [entries, query]);

  const closeDialog = () => {
    setQuery("");
    setActiveIndex(0);
    setSearchOpen(false);
  };

  useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDialog();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        const item = filtered[activeIndex];
        if (item.action) {
          item.action();
        } else if (item.href) {
          closeDialog();
          if (item.external) {
            window.open(item.href, "_blank", "noopener,noreferrer");
          } else {
            router.push(item.href);
          }
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen, filtered, activeIndex, router]);

  if (!searchOpen) return null;

  const iconForGroup = (group: SearchEntry["group"]) => {
    switch (group) {
      case "Projects":
        return <FolderKanban className="w-[15px] h-[15px]" />;
      case "Designs":
        return <Palette className="w-[15px] h-[15px]" />;
      case "Craft Lab":
        return <Layers className="w-[15px] h-[15px]" />;
      case "Actions":
        return theme === "dark" ? <Sun className="w-[15px] h-[15px]" /> : <Moon className="w-[15px] h-[15px]" />;
      default:
        return <PenTool className="w-[15px] h-[15px]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-[16px] bg-black/35 backdrop-blur-[4px]"
      onClick={closeDialog}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-dialog-label"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-shell)] shadow-[0_24px_64px_rgba(0,0,0,0.22)] overflow-hidden"
      >
        <div className="flex items-center justify-between px-[16px] py-[12px] border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-[10px] flex-1">
            <Search className="w-[16px] h-[16px] text-[var(--text-muted)] shrink-0" />
            <h2 id="search-dialog-label" className="sr-only">
              Search
            </h2>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              aria-label="Search the portfolio"
              placeholder="Search LinkedIn posts, projects, craft lab..."
              className="w-full bg-transparent text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
            />
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close"
            className="w-[28px] h-[28px] rounded-[6px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            <X className="w-[15px] h-[15px]" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-[8px]">
          {filtered.length === 0 ? (
            <p className="py-[28px] text-center text-[13.5px] text-[var(--text-muted)]">
              No matches for &ldquo;{query}&rdquo;
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    if (item.action) {
                      item.action();
                    } else if (item.href) {
                      closeDialog();
                      if (item.external) {
                        window.open(item.href, "_blank", "noopener,noreferrer");
                      } else {
                        router.push(item.href);
                      }
                    }
                  }}
                  className={`w-full text-left px-[12px] py-[9px] rounded-[8px] flex items-center justify-between gap-[12px] transition-colors duration-120 cursor-pointer ${
                    active ? "bg-[var(--bg-subtle)]" : "bg-transparent"
                  }`}
                >
                  <div className="flex items-center gap-[10px] min-w-0">
                    <span className="text-[var(--text-muted)] shrink-0">
                      {item.id === "act-copy-email" ? (
                        <Copy className="w-[15px] h-[15px]" />
                      ) : item.id === "act-whatsapp" ? (
                        <Phone className="w-[15px] h-[15px]" />
                      ) : (
                        iconForGroup(item.group)
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium text-[var(--text-primary)] truncate">
                        {item.id === "act-copy-email" && copiedNotice ? "Copied email!" : item.title}
                      </div>
                      <div className="text-[12.5px] text-[var(--text-muted)] truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-[4px] text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                    {item.group}
                    <ArrowUpRight className="w-[12px] h-[12px]" />
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
