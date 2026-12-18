"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ChevronsLeftRight, Copy, ZoomIn, ZoomOut } from "lucide-react";
import { FOLD_ITEMS } from "@/lib/data";
import { StudioRoom } from "./StudioRoom";

export function CopyPromptButton({
  prompt,
  label = "Copy spec",
}: {
  prompt: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard?.writeText(prompt).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy spec for ${label}`}
      className="press-scale inline-flex items-center gap-[5px] px-[8px] py-[4px] rounded-[6px] text-[12.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[#f7f7f5] dark:hover:bg-white/10 transition-colors duration-180 cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-[12.5px] h-[12.5px] text-[#2c7a4b]" aria-hidden="true" />
          <span className="text-[#2c7a4b]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-[12.5px] h-[12.5px]" aria-hidden="true" />
          <span>Copy spec</span>
        </>
      )}
    </button>
  );
}

/* 1. Before/After Sketch-to-Final Slider */
export function SketchToFinalCard() {
  const [split, setSplit] = useState(48);
  const [artwork, setArtwork] = useState<"patakopi" | "portrait">("patakopi");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const src =
    artwork === "patakopi"
      ? "/images/mahbub/bangla-typography.webp"
      : "/images/mahbub/portrait-art.webp";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new window.Image();
    img.src = src;
    img.onload = () => {
      const w = canvas.width;
      const h = canvas.height;
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;

      const imgAspect = img.width / img.height;
      const boxAspect = w / h;
      let drawW = w;
      let drawH = h;
      let dx = 0;
      let dy = 0;
      if (imgAspect > boxAspect) {
        drawW = h * imgAspect;
        dx = (w - drawW) / 2;
      } else {
        drawH = w / imgAspect;
        dy = (h - drawH) / 2;
      }
      octx.drawImage(img, dx, dy, drawW, drawH);
      const data = octx.getImageData(0, 0, w, h);
      const out = ctx.createImageData(w, h);

      // Convert into crisp graphite pencil sketch on warm paper
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = (y * w + x) * 4;
          const lum = (p: number) =>
            0.299 * data.data[p] + 0.587 * data.data[p + 1] + 0.114 * data.data[p + 2];
          const gx = Math.abs(lum(i + 4) - lum(i - 4));
          const gy = Math.abs(lum(i + w * 4) - lum(i - w * 4));
          const edge = Math.min(255, (gx + gy) * 1.45);
          const shade = lum(i) * 0.25;
          const val = Math.max(24, Math.min(248, 246 - edge * 0.88 - (60 - shade * 0.24)));
          out.data[i] = val;
          out.data[i + 1] = val - 2;
          out.data[i + 2] = val - 6;
          out.data[i + 3] = 255;
        }
      }
      ctx.putImageData(out, 0, 0);
    };
  }, [src]);

  return (
    <StudioRoom>
      <div className="relative w-[86%] h-[82%] rounded-[8px] overflow-hidden border border-black/10 dark:border-white/15 shadow-[0_12px_28px_rgba(0,0,0,0.12)] select-none bg-[#f5f3ed]">
        <img
          src={src}
          alt="Final artwork"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <canvas ref={canvasRef} width={440} height={330} className="w-full h-full object-cover" />
        </div>

        {/* Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white shadow"
          style={{ left: `${split}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26px] h-[26px] rounded-full bg-white text-neutral-900 shadow-md flex items-center justify-center">
            <ChevronsLeftRight className="w-[12px] h-[12px]" />
          </div>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Sketch vs final split"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />

        <div className="absolute top-[8px] left-[8px] right-[8px] flex items-center justify-between pointer-events-none text-[10.5px] font-medium">
          <span className="px-[7px] py-[2px] rounded bg-black/65 text-white">Sketch</span>
          <span className="px-[7px] py-[2px] rounded bg-black/65 text-white">Final</span>
        </div>

        <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 z-20 inline-flex items-center p-[3px] rounded-full bg-neutral-900/85 text-white text-[11px] backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setArtwork("patakopi")}
            className={`px-[9px] py-[2px] rounded-full cursor-pointer ${
              artwork === "patakopi" ? "bg-white text-neutral-950 font-medium" : "text-white/80"
            }`}
          >
            পাতাকপি
          </button>
          <button
            type="button"
            onClick={() => setArtwork("portrait")}
            className={`px-[9px] py-[2px] rounded-full cursor-pointer ${
              artwork === "portrait" ? "bg-white text-neutral-950 font-medium" : "text-white/80"
            }`}
          >
            Portrait
          </button>
        </div>
      </div>
    </StudioRoom>
  );
}

/* 2. Swift Code & Bank Asia Interactive Color Swatches */
const BRAND_PALETTES = {
  "Swift Code": [
    { name: "Signal Orange", hex: "#F26522" },
    { name: "Grid Charcoal", hex: "#2B2B2B" },
    { name: "Studio Paper", hex: "#F6F6F4" },
  ],
  "Bank Asia": [
    { name: "Heritage Blue", hex: "#0054A6" },
    { name: "Calligraphy Teal", hex: "#008B8B" },
    { name: "Boishakh Red", hex: "#D93829" },
  ],
} as const;

export function BrandSwatchesCard() {
  const [brand, setBrand] = useState<"Swift Code" | "Bank Asia">("Swift Code");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const swatches = BRAND_PALETTES[brand];

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1300);
  };

  return (
    <StudioRoom>
      <div className="w-[84%] rounded-[14px] bg-white/95 dark:bg-neutral-900/95 border border-black/10 dark:border-white/15 p-[14px] shadow-[0_14px_30px_rgba(0,0,0,0.1)]">
        <div className="flex items-center justify-between gap-[8px] mb-[12px]">
          <div className="inline-flex p-[3px] rounded-full bg-neutral-100 dark:bg-neutral-800 text-[11.5px]">
            {(["Swift Code", "Bank Asia"] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrand(b)}
                className={`px-[10px] py-[4px] rounded-full font-medium transition-colors cursor-pointer ${
                  brand === b
                    ? "bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs"
                    : "text-neutral-500"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10.5px] text-neutral-400">Click to copy</span>
        </div>

        <div className="grid grid-cols-3 gap-[8px]">
          {swatches.map((s) => (
            <button
              key={s.hex}
              type="button"
              onClick={() => copyHex(s.hex)}
              className="group text-left rounded-[8px] border border-black/8 dark:border-white/10 p-[6px] hover:border-black/25 dark:hover:border-white/30 active:scale-[0.97] transition-[border-color,transform] cursor-pointer"
            >
              <div
                className="w-full h-[54px] rounded-[5px] border border-black/5"
                style={{ backgroundColor: s.hex }}
              />
              <div className="mt-[6px] font-mono text-[11px] font-medium text-neutral-900 dark:text-white">
                {copiedHex === s.hex ? "Copied!" : s.hex}
              </div>
              <div className="text-[10.5px] text-neutral-500 truncate">{s.name}</div>
            </button>
          ))}
        </div>
      </div>
    </StudioRoom>
  );
}

/* 3. Interactive Bangla Typography Specimen */
const BANGLA_PHRASES = [
  { bn: "পাতাকপি", en: "Patakopi · Organic Lettering" },
  { bn: "নব আনন্দে বর্ণিল হোক জীবন", en: "Pohela Boishakh 1433" },
  { bn: "তর্ক ও আবেগের সমন্বয়", en: "Synergy of Logic & Emotion" },
];

export function BanglaSpecimenCard() {
  const [idx, setIdx] = useState(0);
  const [bold, setBold] = useState(true);
  const active = BANGLA_PHRASES[idx];

  return (
    <StudioRoom warm>
      <div className="w-[84%] rounded-[14px] bg-white/95 dark:bg-neutral-900/95 border border-black/10 dark:border-white/15 p-[16px] shadow-[0_14px_30px_rgba(0,0,0,0.09)] flex flex-col justify-between min-h-[172px]">
        <div className="flex items-center justify-between gap-[8px]">
          <span className="text-[11px] font-mono text-neutral-500">Noto Serif Bengali</span>
          <div className="flex items-center gap-[6px]">
            <button
              type="button"
              onClick={() => setBold((b) => !b)}
              className="px-[8px] py-[2px] rounded-full border border-black/10 dark:border-white/15 text-[11px] font-medium cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              {bold ? "700 Bold" : "400 Regular"}
            </button>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % BANGLA_PHRASES.length)}
              className="px-[8px] py-[2px] rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-[11px] font-medium cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>

        <div className="py-[12px] text-center">
          <p
            lang="bn"
            className="text-[24px] sm:text-[26px] leading-[1.35] text-neutral-900 dark:text-white transition-all"
            style={{
              fontFamily: "var(--font-bengali), var(--font-satoshi)",
              fontWeight: bold ? 700 : 400,
            }}
          >
            {active.bn}
          </p>
        </div>

        <div className="text-center text-[11.5px] text-neutral-500">{active.en}</div>
      </div>
    </StudioRoom>
  );
}

/* 4. Interactive Print Spread Zoom */
const PRINT_SPREADS = [
  {
    label: "Wall 13×21\"",
    src: "/images/mahbub/calendar-design.webp",
    title: "CALENDAR design 2024",
  },
  {
    label: "Islamic 2024",
    src: "/images/mahbub/islamic-calendar.webp",
    title: "Islamic Calendar 2024",
  },
  {
    label: "400p Report",
    src: "/images/mahbub/corporate-outlook-booklet.webp",
    title: "Corporate Outlook Booklet",
  },
];

export function PrintSpreadZoomCard() {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const active = PRINT_SPREADS[spreadIdx];

  return (
    <StudioRoom>
      <div className="relative w-[86%] h-[82%] rounded-[8px] overflow-hidden border border-black/10 dark:border-white/15 shadow-[0_12px_28px_rgba(0,0,0,0.12)] bg-white">
        <Image
          src={active.src}
          alt={active.title}
          width={720}
          height={540}
          className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            zoomed ? "scale-[1.65]" : "scale-100"
          }`}
        />

        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          aria-label={zoomed ? "Zoom out spread" : "Zoom in spread"}
          aria-pressed={zoomed}
          className="absolute top-[8px] right-[8px] w-[30px] h-[30px] rounded-full bg-white/90 text-neutral-900 shadow inline-flex items-center justify-center hover:bg-white cursor-pointer"
        >
          {zoomed ? <ZoomOut className="w-[14px] h-[14px]" /> : <ZoomIn className="w-[14px] h-[14px]" />}
        </button>

        <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 inline-flex items-center p-[3px] rounded-full bg-neutral-900/85 text-white text-[10.5px] backdrop-blur-sm whitespace-nowrap">
          {PRINT_SPREADS.map((sp, i) => (
            <button
              key={sp.label}
              type="button"
              onClick={() => setSpreadIdx(i)}
              className={`px-[8px] py-[2px] rounded-full cursor-pointer ${
                spreadIdx === i ? "bg-white text-neutral-950 font-medium" : "text-white/80"
              }`}
            >
              {sp.label}
            </button>
          ))}
        </div>
      </div>
    </StudioRoom>
  );
}

export function UiSection() {
  const getPrompt = (id: string) =>
    FOLD_ITEMS.find((i) => i.id === id)?.prompt ?? "";

  const cards = [
    { id: "sketch-to-final", title: "Sketch to Final", node: <SketchToFinalCard /> },
    { id: "brand-swatches", title: "Brand Swatches", node: <BrandSwatchesCard /> },
    { id: "bangla-specimen", title: "Bangla Type Specimen", node: <BanglaSpecimenCard /> },
    { id: "print-spread-zoom", title: "Print Spread Zoom", node: <PrintSpreadZoomCard /> },
  ];

  return (
    <section id="ui" className="shell-inset pt-[24px] pb-[56px] scroll-mt-[84px]">
      <div className="flex items-baseline justify-between mb-[22px]" data-reveal="">
        <h2 className="text-[22px] md:text-[24px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
          Visual Craft Lab
        </h2>
        <Link
          href="/fold/#designs"
          aria-label="Open full Craft Lab archive"
          className="inline-flex items-center gap-[4px] text-[13.5px] text-[var(--text-primary)] hover:underline underline-offset-4"
        >
          <span>View all</span>
          <ArrowRight className="w-[13.5px] h-[13.5px]" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[28px] gap-y-[32px]">
        {cards.map((card) => (
          <article key={card.id} id={`ui-${card.id}`} data-reveal="">
            {card.node}
            <div className="mt-[10px] flex items-center justify-between gap-[12px]">
              <span className="text-[13.5px] text-[var(--text-secondary)]">
                {card.title}
              </span>
              <CopyPromptButton prompt={getPrompt(card.id)} label={card.title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
