"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, PenLine, X } from "lucide-react";
import { useDrawboardSketches } from "@/components/DrawboardStrip";
import { SketchCanvasPreview } from "@/components/SketchCanvasPreview";
import { DrawboardSketch } from "@/lib/data";

export default function DrawboardGalleryPage() {
  const { sketches, deleteSketch } = useDrawboardSketches();
  const [selected, setSelected] = useState<DrawboardSketch | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--bg-shell)]">
      <div className="max-w-[880px] mx-auto px-[20px] md:px-[40px] py-[28px]">
        <header className="flex items-center justify-between gap-[12px]">
          <Link
            href="/"
            className="inline-flex items-center gap-[5px] text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-[13px] h-[13px]" aria-hidden="true" />
            <span>Home</span>
          </Link>

          <Link
            href="/drawboard/"
            className="inline-flex items-center gap-[7px] h-[34px] px-[14px] rounded-full bg-[#efefed] dark:bg-white/10 hover:bg-[#e5e5e2] dark:hover:bg-white/16 text-[13px] font-medium text-[var(--text-primary)] transition-colors"
          >
            <PenLine className="w-[13.5px] h-[13.5px]" aria-hidden="true" />
            <span>Draw something</span>
          </Link>
        </header>

        <h1 className="mt-[20px] mb-[26px] text-[28px] md:text-[32px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
          Sketch{" "}
          <em
            className="not-italic text-[#2f5bd8] text-[36px] md:text-[40px] leading-none"
            style={{ fontFamily: "var(--font-script)" }}
          >
            gallery
          </em>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[24px] gap-y-[26px]">
          {sketches.map((sketch) => (
            <figure key={sketch.id}>
              <button
                type="button"
                onClick={() => {
                  setConfirmDelete(false);
                  setSelected(sketch);
                }}
                aria-label={`Open sketch · ${sketch.author}`}
                className="block w-full aspect-[16/10] rounded-[8px] overflow-hidden border border-[var(--border-hairline)] bg-[#f9f6ee] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <SketchCanvasPreview sketch={sketch} width={640} height={400} />
              </button>
              <figcaption className="mt-[7px] text-[12.5px] text-[var(--text-muted)] italic">
                {sketch.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-[16px] bg-black/40 backdrop-blur-[4px]"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Drawing preview"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-shell)] p-[16px] shadow-2xl"
          >
            <div className="flex items-center justify-between mb-[12px]">
              <span className="text-[14px] font-medium text-[var(--text-primary)]">
                {selected.author}
              </span>
              <div className="flex items-center gap-[8px]">
                {!selected.seedKind && !confirmDelete && (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="h-[30px] px-[10px] rounded-[6px] text-[12.5px] text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    Delete
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="h-[30px] px-[10px] rounded-[6px] text-[12.5px] bg-[var(--bg-subtle)] text-[var(--text-primary)] inline-flex items-center gap-[4px] cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-[13px] h-[13px]" />
                </button>
              </div>
            </div>

            <div className="aspect-[16/10] w-full rounded-[8px] overflow-hidden border border-[var(--border-hairline)] bg-[#f9f6ee]">
              <SketchCanvasPreview sketch={selected} width={640} height={400} />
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
                    className="h-[30px] px-[10px] rounded-[6px] text-[12.5px] text-[var(--text-secondary)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteSketch(selected.id);
                      setSelected(null);
                    }}
                    className="h-[30px] px-[10px] rounded-[6px] text-[12.5px] bg-red-600 text-white cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
