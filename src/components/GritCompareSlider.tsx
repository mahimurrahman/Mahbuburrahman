"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

type EffectMode = "Pencil Sketch" | "Ink Line" | "Print Grain";

export function GritCompareSlider({
  finalSrc = "/images/mahbub/islamic-calendar.webp",
  title = "Final Artwork",
}: {
  finalSrc?: string;
  title?: string;
}) {
  const [split, setSplit] = useState(50);
  const [mode, setMode] = useState<EffectMode>("Pencil Sketch");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const renderEffect = useCallback((activeMode: EffectMode) => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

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

    if (activeMode === "Pencil Sketch") {
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = (y * w + x) * 4;
          const lum = (p: number) =>
            0.299 * data.data[p] + 0.587 * data.data[p + 1] + 0.114 * data.data[p + 2];
          const gx = Math.abs(lum(i + 4) - lum(i - 4));
          const gy = Math.abs(lum(i + w * 4) - lum(i - w * 4));
          const edge = Math.min(255, (gx + gy) * 1.45);
          const v = Math.max(24, Math.min(248, 246 - edge * 0.88));
          out.data[i] = v;
          out.data[i + 1] = v - 2;
          out.data[i + 2] = v - 5;
          out.data[i + 3] = 255;
        }
      }
      ctx.putImageData(out, 0, 0);
    } else if (activeMode === "Ink Line") {
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = (y * w + x) * 4;
          const lum = (p: number) =>
            0.299 * data.data[p] + 0.587 * data.data[p + 1] + 0.114 * data.data[p + 2];
          const edge = Math.abs(lum(i + 4) - lum(i - 4)) + Math.abs(lum(i + w * 4) - lum(i - w * 4));
          const ink = edge > 34 ? 22 : 246;
          out.data[i] = ink;
          out.data[i + 1] = ink;
          out.data[i + 2] = ink - 2;
          out.data[i + 3] = 255;
        }
      }
      ctx.putImageData(out, 0, 0);
    } else {
      ctx.fillStyle = "#f4f2ec";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#183668";
      const step = 9;
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          const i = (Math.floor(y) * w + Math.floor(x)) * 4;
          const lum = (0.299 * data.data[i] + 0.587 * data.data[i + 1] + 0.114 * data.data[i + 2]) / 255;
          const r = Math.max(0.5, (1 - lum) * step * 0.58);
          if (r > 0.7) {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }, []);

  useEffect(() => {
    const img = new window.Image();
    img.src = finalSrc;
    img.onload = () => {
      imgRef.current = img;
      renderEffect(mode);
    };
  }, [finalSrc, mode, renderEffect]);

  useEffect(() => {
    if (imgRef.current) {
      renderEffect(mode);
    }
  }, [mode, renderEffect]);

  return (
    <div role="group" aria-label="Compare study with final artwork" className="mt-[20px]">
      <div className="relative aspect-[1200/740] w-full rounded-[8px] overflow-hidden border border-[var(--border-hairline)] select-none bg-[#f5f3ed]">
        <Image
          src={finalSrc}
          alt={title}
          width={1200}
          height={740}
          className="w-full h-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <canvas
            ref={canvasRef}
            width={1200}
            height={740}
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="pointer-events-none absolute top-[14px] left-[14px] right-[14px] flex items-center justify-between text-[11.5px] font-medium">
          <span className="px-[9px] py-[4px] rounded-[6px] bg-black/65 text-white backdrop-blur-sm">
            {mode}
          </span>
          <span className="px-[9px] py-[4px] rounded-[6px] bg-black/65 text-white backdrop-blur-sm">
            Final Artwork
          </span>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white/90 shadow-[0_0_8px_rgba(0,0,0,0.4)]"
          style={{ left: `${split}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32px] h-[32px] rounded-full bg-white text-neutral-900 shadow-[0_4px_16px_rgba(0,0,0,0.28)] flex items-center justify-center">
            <ChevronsLeftRight className="w-[14px] h-[14px]" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Study comparison width"
          aria-valuetext={`${split}% study`}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />

        <div className="absolute bottom-[14px] left-1/2 -translate-x-1/2 z-20 inline-flex items-center p-[4px] rounded-full bg-neutral-900/85 backdrop-blur-md border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
          {(["Pencil Sketch", "Ink Line", "Print Grain"] as EffectMode[]).map((item) => {
            const active = mode === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(item)}
                className={`h-[28px] px-[12px] rounded-full text-[12px] font-medium transition-[background-color,color,transform] duration-180 active:scale-[0.96] cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-white text-neutral-950"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
