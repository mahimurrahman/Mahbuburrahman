"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

export function StudioRoom({
  warm = false,
  ambientColor,
  children,
  className = "",
}: {
  warm?: boolean;
  ambientColor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isDark = theme === "dark";
    const bgBase = isDark
      ? warm
        ? "#1b1714"
        : "#151517"
      : warm
        ? "#f4ece4"
        : "#f1f2f5";
    const lineColor = isDark
      ? "rgba(255, 255, 255, 0.08)"
      : warm
        ? "rgba(130, 95, 70, 0.14)"
        : "rgba(20, 20, 25, 0.075)";

    // Room base gradient
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.44, 18, w * 0.5, h * 0.5, w * 0.72);
    if (isDark) {
      grad.addColorStop(0, warm ? "#241e1a" : "#1c1c20");
      grad.addColorStop(1, bgBase);
    } else {
      grad.addColorStop(0, warm ? "#faf5ef" : "#fbfbfc");
      grad.addColorStop(1, warm ? "#eadfd5" : "#e7e8ec");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 3D perspective room box
    const padX = w * 0.16;
    const padTop = h * 0.13;
    const padBottom = h * 0.25;
    const ix0 = padX;
    const iy0 = padTop;
    const ix1 = w - padX;
    const iy1 = h - padBottom;

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1;

    // Back wall grid
    const cols = 7;
    const rows = 4;
    for (let i = 0; i <= cols; i++) {
      const x = ix0 + ((ix1 - ix0) * i) / cols;
      ctx.beginPath();
      ctx.moveTo(x, iy0);
      ctx.lineTo(x, iy1);
      ctx.stroke();

      // Ceiling & floor radial perspective lines
      const outerX = (w * i) / cols;
      ctx.beginPath();
      ctx.moveTo(x, iy0);
      ctx.lineTo(outerX, 0);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x, iy1);
      ctx.lineTo(outerX, h);
      ctx.stroke();
    }

    for (let j = 0; j <= rows; j++) {
      const y = iy0 + ((iy1 - iy0) * j) / rows;
      ctx.beginPath();
      ctx.moveTo(ix0, y);
      ctx.lineTo(ix1, y);
      ctx.stroke();

      // Side walls perspective lines
      const outerY = (h * j) / rows;
      ctx.beginPath();
      ctx.moveTo(0, outerY);
      ctx.lineTo(ix0, y);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(w, outerY);
      ctx.lineTo(ix1, y);
      ctx.stroke();
    }

    // Side wall vertical depth ticks
    [0.33, 0.66].forEach((t) => {
      const lx = ix0 * t;
      const ly0 = iy0 * t;
      const ly1 = h - (h - iy1) * t;
      ctx.beginPath();
      ctx.moveTo(lx, ly0);
      ctx.lineTo(lx, ly1);
      ctx.stroke();

      const rx = w - (w - ix1) * t;
      ctx.beginPath();
      ctx.moveTo(rx, ly0);
      ctx.lineTo(rx, ly1);
      ctx.stroke();
    });

    // Floor & ceiling horizontal depth lines
    [0.34, 0.68].forEach((t) => {
      const fy = iy1 + (h - iy1) * t;
      const fx0 = ix0 * (1 - t);
      const fx1 = w - (w - ix1) * (1 - t);
      ctx.beginPath();
      ctx.moveTo(fx0, fy);
      ctx.lineTo(fx1, fy);
      ctx.stroke();

      const cy = iy0 * (1 - t);
      ctx.beginPath();
      ctx.moveTo(fx0, cy);
      ctx.lineTo(fx1, cy);
      ctx.stroke();
    });

    // Subtle film grain speckling
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const n = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 7 - 3.5;
      data[i] = Math.max(0, Math.min(255, data[i] + n));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
    }
    ctx.putImageData(imgData, 0, 0);
  }, [theme, warm]);

  return (
    <div
      className={`studio-room aspect-[386/292] w-full rounded-[6px] border border-[var(--border-hairline)] flex items-center justify-center ${className}`}
    >
      <canvas
        ref={canvasRef}
        width={480}
        height={364}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
      />
      {ambientColor && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-colors duration-300"
          style={{ backgroundColor: ambientColor }}
        />
      )}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
