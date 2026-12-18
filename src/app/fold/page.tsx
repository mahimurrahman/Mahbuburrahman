"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Bookmark, Moon, Sun } from "lucide-react";
import { FOLD_ITEMS, FoldItem } from "@/lib/data";
import { StudioRoom } from "@/components/StudioRoom";
import {
  BanglaSpecimenCard,
  BrandSwatchesCard,
  CopyPromptButton,
  PrintSpreadZoomCard,
  SketchToFinalCard,
} from "@/components/UiPlayground";
import { BrandLogo } from "@/components/BrandLogo";
import { useTheme } from "@/components/ThemeProvider";

function CraftCardPreview({ item }: { item: FoldItem }) {
  switch (item.id) {
    case "sketch-to-final":
      return <SketchToFinalCard />;
    case "brand-swatches":
      return <BrandSwatchesCard />;
    case "bangla-specimen":
      return <BanglaSpecimenCard />;
    case "print-spread-zoom":
      return <PrintSpreadZoomCard />;
    case "mr-monogram":
      return (
        <StudioRoom>
          <div className="flex flex-col items-center gap-[12px]">
            <div className="w-[76px] h-[76px] rounded-[16px] bg-[var(--bg-shell)] border border-[var(--border-hairline)] shadow-lg flex items-center justify-center">
              <BrandLogo className="w-[42px] h-[42px] text-[var(--text-primary)]" />
            </div>
            <span className="font-mono text-[11px] text-neutral-500">48×48 grid · adaptive ink</span>
          </div>
        </StudioRoom>
      );
    case "islamic-calligraphy-grid":
      return (
        <StudioRoom>
          <div className="w-[82%] h-[78%] rounded-[8px] overflow-hidden border border-black/10 shadow-lg">
            <Image
              src="/images/mahbub/islamic-calendar.webp"
              alt="Islamic Calendar Calligraphy"
              width={720}
              height={540}
              className="w-full h-full object-cover"
            />
          </div>
        </StudioRoom>
      );
    case "swift-grid-lockup":
      return (
        <StudioRoom>
          <div className="w-[82%] h-[78%] rounded-[8px] overflow-hidden border border-black/10 shadow-lg bg-white">
            <Image
              src="/images/mahbub/swift-code-identity.webp"
              alt="Swift Code Isometric Grid"
              width={720}
              height={720}
              className="w-full h-full object-cover"
            />
          </div>
        </StudioRoom>
      );
    default:
      return (
        <StudioRoom>
          <div className="w-[82%] h-[78%] rounded-[8px] overflow-hidden border border-black/10 shadow-lg bg-white">
            <Image
              src="/images/mahbub/annual-integrated-report.webp"
              alt="Bank Asia Annual Integrated Report 2022"
              width={720}
              height={540}
              className="w-full h-full object-cover"
            />
          </div>
        </StudioRoom>
      );
  }
}

export default function FoldCraftLabPage() {
  const { theme, toggleTheme } = useTheme();
  const [tab, setTab] = useState<"designs" | "saved">("designs");
  const [savedIds, setSavedIds] = useState<string[]>(["sketch-to-final", "brand-swatches"]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const visibleItems =
    tab === "saved" ? FOLD_ITEMS.filter((i) => savedIds.includes(i.id)) : FOLD_ITEMS;

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-shell)]">
      <header className="sticky top-0 z-40 h-[68px] px-[20px] md:px-[36px] flex items-center justify-between bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="flex items-center gap-[14px]">
          <Link
            href="/"
            className="inline-flex items-center gap-[8px] text-[15px] font-medium tracking-[-0.02em] text-[var(--text-primary)]"
          >
            <ArrowLeft className="w-[14px] h-[14px] text-[var(--text-muted)]" />
            <BrandLogo className="w-[18px] h-[18px]" />
            <span>Craft Lab</span>
          </Link>
        </div>

        <div className="inline-flex items-center p-[4px] rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] shadow-sm">
          <button
            type="button"
            onClick={() => setTab("designs")}
            className={`h-[30px] px-[14px] rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
              tab === "designs"
                ? "bg-[var(--bg-shell)] text-[var(--text-primary)] shadow-xs"
                : "text-[var(--text-muted)]"
            }`}
          >
            Studies
          </button>
          <button
            type="button"
            onClick={() => setTab("saved")}
            className={`h-[30px] px-[14px] rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
              tab === "saved"
                ? "bg-[var(--bg-shell)] text-[var(--text-primary)] shadow-xs"
                : "text-[var(--text-muted)]"
            }`}
          >
            Saved
          </button>
        </div>

        <button
          type="button"
          onClick={handleThemeClick}
          aria-label="Toggle theme"
          className="w-[34px] h-[34px] rounded-full inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
        >
          {theme === "dark" ? <Sun className="w-[15px] h-[15px]" /> : <Moon className="w-[15px] h-[15px]" />}
        </button>
      </header>

      <main className="max-w-[1280px] mx-auto px-[20px] md:px-[36px] pt-[12px] pb-[72px]">
        {visibleItems.length === 0 ? (
          <div className="py-[100px] text-center text-[14px] text-[var(--text-muted)]">
            No saved studies yet. Click a bookmark to save one.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[24px] gap-y-[28px]">
            {visibleItems.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <article key={item.id} id={`designs/${item.id}`}>
                  <CraftCardPreview item={item} />
                  <div className="mt-[10px] flex items-center justify-between gap-[12px]">
                    <div className="flex items-center gap-[8px]">
                      <a
                        href={`#designs/${item.id}`}
                        className="inline-flex items-center gap-[4px] text-[13px] font-medium text-[var(--text-primary)] hover:underline underline-offset-4"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight className="w-[12px] h-[12px] text-[var(--text-muted)]" />
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleSave(item.id)}
                        aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                        className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Bookmark
                          className="w-[13px] h-[13px]"
                          fill={isSaved ? "currentColor" : "none"}
                        />
                      </button>
                    </div>
                    <CopyPromptButton prompt={item.prompt} label={item.title} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
