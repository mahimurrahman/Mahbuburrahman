"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { DrawboardSketch, SEED_DRAWINGS } from "@/lib/data";
import { SketchCanvasPreview } from "./SketchCanvasPreview";

export const DRAWBOARD_STORAGE_KEY = "drawboard-sketches-v1";

function subscribeSketches(cb: () => void) {
  window.addEventListener("drawboard-sketches-change", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("drawboard-sketches-change", cb);
    window.removeEventListener("storage", cb);
  };
}

function getSketchesRaw(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(DRAWBOARD_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export function useDrawboardSketches() {
  const raw = useSyncExternalStore(subscribeSketches, getSketchesRaw, () => "");

  const sketches = useMemo<DrawboardSketch[]>(() => {
    if (!raw) return SEED_DRAWINGS;
    try {
      const userSketches = JSON.parse(raw) as DrawboardSketch[];
      if (Array.isArray(userSketches) && userSketches.length > 0) {
        return [...userSketches, ...SEED_DRAWINGS];
      }
    } catch {
      // ignore
    }
    return SEED_DRAWINGS;
  }, [raw]);

  const deleteSketch = (id: string) => {
    const userOnly = sketches.filter((s) => !s.seedKind && s.id !== id);
    try {
      localStorage.setItem(DRAWBOARD_STORAGE_KEY, JSON.stringify(userOnly));
      window.dispatchEvent(new Event("drawboard-sketches-change"));
    } catch {
      // ignore
    }
  };

  return { sketches, deleteSketch };
}

export function DrawboardStrip() {
  const { sketches, deleteSketch } = useDrawboardSketches();
  const [paused, setPaused] = useState(false);
  const [activeSketch, setActiveSketch] = useState<DrawboardSketch | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const loopItems = [...sketches, ...sketches];

  return (
    <section
      id="guestbook"
      className="shell-inset pt-[40px] pb-[54px] border-t border-[var(--border-hairline)] scroll-mt-[84px]"
    >
      <div className="flex items-center justify-between mb-[16px]">
        <h2 className="text-[13.5px] font-normal text-[var(--text-muted)]">
          Drawboard
        </h2>
        <div className="flex items-center gap-[16px] text-[13.5px]">
          <Link
            href="/drawboard/"
            className="font-medium text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            Draw one
          </Link>
          <Link
            href="/drawboard/gallery/"
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            View gallery
          </Link>
        </div>
      </div>

      <div className="drawboard-marquee-wrap overflow-hidden -mx-[2px] px-[2px]">
        <div
          className="drawboard-marquee-track"
          data-paused={paused ? "true" : "false"}
        >
          {loopItems.map((sketch, idx) => (
            <figure key={`${sketch.id}-${idx}`} className="w-[188px] shrink-0">
              <button
                type="button"
                onClick={() => {
                  setConfirmDelete(false);
                  setActiveSketch(sketch);
                }}
                aria-label={`Open sketch · ${sketch.author}`}
                className="block w-[188px] h-[118px] rounded-[6px] overflow-hidden border border-[var(--border-hairline)] bg-[#f9f6ee] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <SketchCanvasPreview sketch={sketch} width={376} height={236} />
              </button>
              <figcaption className="mt-[6px] text-[12px] text-[var(--text-muted)] truncate">
                {sketch.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-[14px]">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="text-[12.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4 cursor-pointer"
        >
          {paused ? "Play gallery" : "Pause gallery"}
        </button>
      </div>

      {activeSketch && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-[16px] bg-black/40 backdrop-blur-[4px]"
          onClick={() => setActiveSketch(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Drawing preview"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-shell)] p-[16px] shadow-[0_24px_64px_rgba(0,0,0,0.24)]"
          >
            <div className="flex items-center justify-between mb-[12px]">
              <span className="text-[14px] font-medium text-[var(--text-primary)]">
                {activeSketch.author}
              </span>
              <div className="flex items-center gap-[8px]">
                {!activeSketch.seedKind && !confirmDelete && (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="h-[30px] px-[10px] rounded-[6px] text-[12.5px] text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                  >
                    Delete
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveSketch(null)}
                  aria-label="Close"
                  className="h-[30px] px-[10px] rounded-[6px] text-[12.5px] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:opacity-80 inline-flex items-center gap-[4px] cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-[13px] h-[13px]" />
                </button>
              </div>
            </div>

            <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[var(--border-hairline)] bg-[#f9f6ee]">
              <SketchCanvasPreview sketch={activeSketch} width={640} height={400} />
            </div>

            {confirmDelete && (
              <div className="mt-[12px] pt-[12px] border-t border-[var(--border-hairline)] flex items-center justify-between gap-[12px]">
                <p role="status" className="text-[13px] text-[var(--text-secondary)]">
                  Delete this drawing? This can’t be undone.
                </p>
                <div className="flex items-center gap-[8px]">
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="h-[30px] px-[10px] rounded-[6px] text-[12.5px] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteSketch(activeSketch.id);
                      setActiveSketch(null);
                    }}
                    className="h-[30px] px-[10px] rounded-[6px] text-[12.5px] bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
