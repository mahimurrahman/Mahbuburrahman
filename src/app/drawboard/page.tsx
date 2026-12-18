"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Download,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Moon,
  PenTool,
  Redo2,
  Sun,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useTheme } from "@/components/ThemeProvider";
import { DRAWBOARD_STORAGE_KEY } from "@/components/DrawboardStrip";
import { DrawboardSketch, SITE_PROFILE } from "@/lib/data";

type PaperType = "paper" | "white" | "cream";
type ToolType = "pen" | "marker" | "highlighter" | "eraser";

interface Stroke {
  tool: ToolType;
  color: string;
  size: number;
  points: { x: number; y: number }[];
}

const SWATCHES = [
  "#161616",
  "#575757",
  "#999995",
  "#ffffff",
  "#a83129",
  "#e03131",
  "#f76707",
  "#f59f00",
  "#ffda26",
  "#74b816",
  "#2f9e44",
  "#0ca678",
  "#1098ad",
  "#1c7ed6",
  "#395eea",
  "#7048e8",
  "#ae3ec9",
  "#d6336c",
];

const SIZES = [2, 5, 10, 18];

function ToolIllustration({
  tool,
  tipColor,
  active,
}: {
  tool: ToolType;
  tipColor: string;
  active: boolean;
}) {
  if (tool === "pen") {
    return (
      <svg
        viewBox="0 0 27 85"
        aria-hidden="true"
        className={`w-[22px] h-[64px] transition-transform duration-200 ${
          active ? "-translate-y-[8px]" : "translate-y-[4px]"
        }`}
      >
        <path d="M13.5 2 L16.5 24 L10.5 24 Z" fill={tipColor} />
        <rect x="7" y="24" width="13" height="8" rx="1.5" fill="#2b2b2b" />
        <rect x="6" y="32" width="15" height="53" rx="3" fill="#ffffff" stroke="#d9d9d6" />
      </svg>
    );
  }
  if (tool === "marker") {
    return (
      <svg
        viewBox="0 0 27 85"
        aria-hidden="true"
        className={`w-[22px] h-[64px] transition-transform duration-200 ${
          active ? "-translate-y-[8px]" : "translate-y-[4px]"
        }`}
      >
        <path d="M11 10 C11 6, 16 6, 16 10 L17.5 24 L9.5 24 Z" fill={tipColor} />
        <path d="M7 24 L20 24 L21 34 L6 34 Z" fill="#1e1e1e" />
        <rect x="6" y="34" width="15" height="51" rx="2.5" fill="#f8f8f6" stroke="#d9d9d6" />
      </svg>
    );
  }
  if (tool === "highlighter") {
    return (
      <svg
        viewBox="0 0 27 85"
        aria-hidden="true"
        className={`w-[22px] h-[64px] transition-transform duration-200 ${
          active ? "-translate-y-[8px]" : "translate-y-[4px]"
        }`}
      >
        <path d="M10 14 L18 11 L18 25 L9 25 Z" fill={tipColor === "#161616" ? "#ffda26" : tipColor} />
        <rect x="7" y="25" width="13" height="8" fill="#2b2b2b" />
        <rect x="6" y="33" width="15" height="52" rx="2.5" fill="#ffffff" stroke="#d9d9d6" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 27 85"
      aria-hidden="true"
      className={`w-[22px] h-[64px] transition-transform duration-200 ${
        active ? "-translate-y-[8px]" : "translate-y-[4px]"
      }`}
    >
      <rect x="7" y="10" width="13" height="19" rx="3" fill="#efc3ae" stroke="#d8a58f" />
      <rect x="6" y="29" width="15" height="9" fill="#c9ccd1" />
      <rect x="6" y="38" width="15" height="47" rx="2.5" fill="#ffffff" stroke="#d9d9d6" />
    </svg>
  );
}

export default function DrawboardPage() {
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [paper, setPaper] = useState<PaperType>("cream");
  const [toolsVisible, setToolsVisible] = useState(true);
  const [tool, setTool] = useState<ToolType>("pen");
  const [color, setColor] = useState("#161616");
  const [size, setSize] = useState(5);
  const [dockPanel, setDockPanel] = useState<"tools" | "size" | "color">("tools");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [redoStack, setRedoStack] = useState<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const drawingRef = useRef(false);

  const [postModalOpen, setPostModalOpen] = useState(false);
  const [authorName, setAuthorName] = useState("");

  const drawPaperBg = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, paperKind: PaperType) => {
      if (paperKind === "white") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
      } else if (paperKind === "paper") {
        ctx.fillStyle = "#fcfbf8";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(75, 110, 195, 0.14)";
        ctx.lineWidth = 1;
        for (let y = 34; y < h; y += 30) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        ctx.strokeStyle = "rgba(220, 72, 72, 0.25)";
        ctx.beginPath();
        ctx.moveTo(76, 0);
        ctx.lineTo(76, h);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#f9f6ee";
        ctx.fillRect(0, 0, w, h);
      }
    },
    []
  );

  const renderStroke = useCallback(
    (ctx: CanvasRenderingContext2D, s: Stroke, paperKind: PaperType) => {
      if (s.points.length === 0) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (s.tool === "eraser") {
        ctx.strokeStyle =
          paperKind === "white" ? "#ffffff" : paperKind === "paper" ? "#fcfbf8" : "#f9f6ee";
        ctx.lineWidth = s.size * 3.2;
      } else if (s.tool === "highlighter") {
        ctx.strokeStyle = s.color === "#161616" ? "#ffda26" : s.color;
        ctx.globalAlpha = 0.34;
        ctx.lineWidth = s.size * 3.0;
      } else if (s.tool === "marker") {
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = 0.92;
        ctx.lineWidth = s.size * 1.8;
      } else {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
      }

      ctx.beginPath();
      if (s.points.length === 1) {
        ctx.arc(s.points[0].x, s.points[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fill();
      } else {
        ctx.moveTo(s.points[0].x, s.points[0].y);
        for (let i = 1; i < s.points.length - 1; i++) {
          const midX = (s.points[i].x + s.points[i + 1].x) / 2;
          const midY = (s.points[i].y + s.points[i + 1].y) / 2;
          ctx.quadraticCurveTo(s.points[i].x, s.points[i].y, midX, midY);
        }
        const last = s.points[s.points.length - 1];
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      }
      ctx.restore();
    },
    []
  );

  const redrawAll = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawPaperBg(ctx, w, h, paper);

    for (const s of strokes) {
      renderStroke(ctx, s, paper);
    }
    if (activeStrokeRef.current) {
      renderStroke(ctx, activeStrokeRef.current, paper);
    }
    ctx.restore();
  }, [paper, strokes, drawPaperBg, renderStroke]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      redrawAll();
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [redrawAll]);

  useEffect(() => {
    redrawAll();
  }, [redrawAll]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    setDockPanel("tools");
    activeStrokeRef.current = {
      tool,
      color,
      size,
      points: [getPoint(e)],
    };
    redrawAll();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !activeStrokeRef.current) return;
    activeStrokeRef.current.points.push(getPoint(e));
    redrawAll();
  };

  const handlePointerUp = () => {
    if (!drawingRef.current || !activeStrokeRef.current) return;
    drawingRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setStrokes((prev) => [...prev, finished]);
    setRedoStack([]);
  };

  const handleUndo = () => {
    setStrokes((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setRedoStack((r) => [last, ...r]);
      return prev.slice(0, -1);
    });
  };

  const handleRedo = () => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const [first, ...rest] = prev;
      setStrokes((s) => [...s, first]);
      return rest;
    });
  };

  const handleClear = () => {
    if (strokes.length === 0) return;
    setStrokes([]);
    setRedoStack([]);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `drawboard-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const entry: DrawboardSketch = {
      id: `user-${Date.now()}`,
      author: authorName.trim() || "Anonymous",
      paper,
      createdAt: new Date().toISOString(),
      dataUrl,
    };
    try {
      const raw = localStorage.getItem(DRAWBOARD_STORAGE_KEY);
      const existing = raw ? (JSON.parse(raw) as DrawboardSketch[]) : [];
      localStorage.setItem(DRAWBOARD_STORAGE_KEY, JSON.stringify([entry, ...existing]));
    } catch {
      // ignore
    }
    setPostModalOpen(false);
    router.push("/drawboard/gallery/");
  };

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-shell)] flex flex-col justify-between px-[16px] md:px-[24px] py-[14px]">
      {/* Top Studio Header */}
      <header className="flex items-center justify-between gap-[12px]">
        <Link
          href="/#guestbook"
          className="brand-link inline-flex items-center gap-[8px] text-[15px] font-medium text-[var(--text-primary)]"
        >
          <BrandLogo className="w-[19px] h-[19px]" />
          <span>{SITE_PROFILE.brandName}</span>
          <span className="text-[var(--text-muted)]">/</span>
          <em
            className="not-italic text-[21px] leading-none text-[#2f5bd8]"
            style={{ fontFamily: "var(--font-script)" }}
          >
            drawboard
          </em>
        </Link>

        <div className="flex items-center gap-[8px]">
          <Link
            href="/drawboard/gallery/"
            className="h-[34px] px-[12px] rounded-full bg-[#efefef] dark:bg-white/10 hover:bg-[#e2e2e0] dark:hover:bg-white/16 inline-flex items-center gap-[6px] text-[13px] font-medium text-[var(--text-primary)] transition-colors"
          >
            <ImageIcon className="w-[14px] h-[14px]" aria-hidden="true" />
            <span>Gallery</span>
          </Link>
          <button
            type="button"
            onClick={handleThemeClick}
            aria-label="Toggle theme"
            className="w-[34px] h-[34px] rounded-full bg-[#efefef] dark:bg-white/10 hover:bg-[#e2e2e0] dark:hover:bg-white/16 inline-flex items-center justify-center text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun className="w-[15px] h-[15px]" /> : <Moon className="w-[15px] h-[15px]" />}
          </button>
          <Link
            href="/#guestbook"
            aria-label="Exit"
            className="w-[34px] h-[34px] rounded-full bg-[#efefef] dark:bg-white/10 hover:bg-[#e2e2e0] dark:hover:bg-white/16 inline-flex items-center justify-center text-[var(--text-primary)] transition-colors"
          >
            <X className="w-[16px] h-[16px]" />
          </Link>
        </div>
      </header>

      {/* Top-Center Paper & Canvas Controls */}
      <div className="my-[10px] flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-[4px] p-[4px] rounded-full bg-[#efefed] dark:bg-neutral-900 border border-[var(--border-hairline)]">
          {(
            [
              { id: "paper", label: "Paper" },
              { id: "white", label: "White" },
              { id: "cream", label: "Cream" },
            ] as { id: PaperType; label: string }[]
          ).map((p) => {
            const active = paper === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPaper(p.id)}
                className={`h-[30px] px-[12px] rounded-full inline-flex items-center gap-[6px] text-[12.5px] font-medium transition-colors duration-200 cursor-pointer ${
                  active
                    ? "bg-[#dededc] dark:bg-white/20 text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-[12px] h-[12px] rounded-[3px] border border-black/15 ${
                    p.id === "white"
                      ? "bg-white"
                      : p.id === "cream"
                        ? "bg-[#f9f6ee]"
                        : "bg-[#fcfbf8]"
                  }`}
                />
                <span>{p.label}</span>
              </button>
            );
          })}

          <span className="h-[16px] w-[1px] bg-[var(--border-hairline)] mx-[4px]" aria-hidden="true" />

          <button
            type="button"
            aria-label="Drawing tools"
            aria-pressed={toolsVisible}
            onClick={() => setToolsVisible((v) => !v)}
            className={`w-[30px] h-[30px] rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
              toolsVisible
                ? "bg-[#dededc] dark:bg-white/20 text-[var(--text-primary)]"
                : "text-[var(--text-muted)] hover:bg-black/5"
            }`}
          >
            <PenTool className="w-[14px] h-[14px]" />
          </button>

          <button
            type="button"
            aria-label="Download PNG"
            disabled={strokes.length === 0}
            onClick={handleDownload}
            className="w-[30px] h-[30px] rounded-full inline-flex items-center justify-center text-[var(--text-primary)] disabled:opacity-35 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer disabled:cursor-not-allowed"
          >
            <Download className="w-[14px] h-[14px]" />
          </button>

          <button
            type="button"
            aria-label="Fullscreen"
            onClick={toggleFullscreen}
            className="w-[30px] h-[30px] rounded-full inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-[14px] h-[14px]" /> : <Maximize2 className="w-[14px] h-[14px]" />}
          </button>
        </div>
      </div>

      {/* Main Drawing Board */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div
          ref={stageRef}
          className="relative w-full max-w-[1114px] h-[56dvh] md:h-[696px] max-h-[72dvh] rounded-[14px] border border-[var(--border-hairline)] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
        >
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-full touch-none cursor-crosshair block"
          />

          {/* Floating Bottom Tools Dock (inside board on desktop, below on mobile via layout) */}
          {toolsVisible && (
            <div className="hidden md:flex absolute bottom-[16px] left-1/2 -translate-x-1/2 items-center gap-[10px] h-[64px] px-[18px] rounded-full bg-white/95 dark:bg-neutral-900/95 border border-black/10 dark:border-white/15 shadow-[0_10px_32px_rgba(0,0,0,0.1)] backdrop-blur-md overflow-hidden">
              {dockPanel === "tools" ? (
                <>
                  <button
                    type="button"
                    aria-label="Undo"
                    disabled={strokes.length === 0}
                    onClick={handleUndo}
                    className="w-[30px] h-[30px] rounded-full inline-flex items-center justify-center text-neutral-700 dark:text-neutral-200 disabled:opacity-30 hover:bg-black/5 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Undo2 className="w-[15px] h-[15px]" />
                  </button>
                  <button
                    type="button"
                    aria-label="Redo"
                    disabled={redoStack.length === 0}
                    onClick={handleRedo}
                    className="w-[30px] h-[30px] rounded-full inline-flex items-center justify-center text-neutral-700 dark:text-neutral-200 disabled:opacity-30 hover:bg-black/5 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Redo2 className="w-[15px] h-[15px]" />
                  </button>
                  <button
                    type="button"
                    aria-label="Clear"
                    disabled={strokes.length === 0}
                    onClick={handleClear}
                    className="w-[30px] h-[30px] rounded-full inline-flex items-center justify-center text-neutral-700 dark:text-neutral-200 disabled:opacity-30 hover:bg-black/5 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-[15px] h-[15px]" />
                  </button>

                  <span className="h-[22px] w-[1px] bg-black/10 dark:bg-white/10 mx-[2px]" />

                  <div className="flex items-end gap-[6px] h-full overflow-hidden pt-[4px]">
                    {(["pen", "marker", "highlighter", "eraser"] as ToolType[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-label={t[0].toUpperCase() + t.slice(1)}
                        aria-pressed={tool === t}
                        onClick={() => setTool(t)}
                        className="px-[4px] flex items-end justify-center cursor-pointer"
                      >
                        <ToolIllustration tool={t} tipColor={color} active={tool === t} />
                      </button>
                    ))}
                  </div>

                  <span className="h-[22px] w-[1px] bg-black/10 dark:bg-white/10 mx-[2px]" />

                  <button
                    type="button"
                    aria-label="Size"
                    onClick={() => setDockPanel("size")}
                    className="w-[32px] h-[32px] rounded-full inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                  >
                    <span
                      className="rounded-full bg-[#222] dark:bg-white block"
                      style={{
                        width: Math.max(5, Math.min(14, size)),
                        height: Math.max(5, Math.min(14, size)),
                      }}
                    />
                  </button>

                  <button
                    type="button"
                    aria-label="Ink color"
                    onClick={() => setDockPanel("color")}
                    className="w-[30px] h-[30px] rounded-full p-[3px] cursor-pointer"
                    style={{
                      background:
                        "conic-gradient(#e03131, #f59f00, #ffda26, #2f9e44, #1c7ed6, #7048e8, #d6336c, #e03131)",
                    }}
                  >
                    <span
                      className="w-full h-full rounded-full block border-2 border-white"
                      style={{ backgroundColor: color }}
                    />
                  </button>
                </>
              ) : dockPanel === "size" ? (
                <div className="flex items-center gap-[12px]">
                  <button
                    type="button"
                    aria-label="Back to tools"
                    onClick={() => setDockPanel("tools")}
                    className="w-[30px] h-[30px] rounded-full inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                  >
                    <ChevronLeft className="w-[16px] h-[16px]" />
                  </button>
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-label={`Brush size ${s}px`}
                      aria-pressed={size === s}
                      onClick={() => {
                        setSize(s);
                        setDockPanel("tools");
                      }}
                      className={`w-[36px] h-[36px] rounded-full inline-flex items-center justify-center cursor-pointer ${
                        size === s ? "bg-black/10 dark:bg-white/15" : "hover:bg-black/5"
                      }`}
                    >
                      <span
                        className="rounded-full bg-[#161616] dark:bg-white"
                        style={{ width: s + 3, height: s + 3 }}
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-[6px]">
                  <button
                    type="button"
                    aria-label="Back to tools"
                    onClick={() => setDockPanel("tools")}
                    className="w-[28px] h-[28px] rounded-full inline-flex items-center justify-center hover:bg-black/5 cursor-pointer shrink-0"
                  >
                    <ChevronLeft className="w-[15px] h-[15px]" />
                  </button>
                  <div className="flex items-center gap-[5px]">
                    {SWATCHES.map((sw) => (
                      <button
                        key={sw}
                        type="button"
                        aria-label={sw}
                        aria-pressed={color === sw}
                        onClick={() => {
                          setColor(sw);
                          if (tool === "eraser") setTool("pen");
                          setDockPanel("tools");
                        }}
                        className={`w-[20px] h-[20px] rounded-full border border-black/15 cursor-pointer transition-transform hover:scale-110 ${
                          color === sw ? "ring-2 ring-offset-1 ring-[#214fff]" : ""
                        }`}
                        style={{ backgroundColor: sw }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Dock (below canvas, matching mobile reference) */}
        {toolsVisible && (
          <div className="md:hidden mt-[12px] w-full max-w-[358px] rounded-full bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.08)] px-[12px] h-[58px] flex items-center justify-between overflow-x-auto no-scrollbar">
            {dockPanel === "tools" ? (
              <>
                <div className="flex items-center gap-[4px]">
                  <button type="button" aria-label="Undo" disabled={strokes.length === 0} onClick={handleUndo} className="w-[28px] h-[28px] inline-flex items-center justify-center disabled:opacity-30">
                    <Undo2 className="w-[14px] h-[14px]" />
                  </button>
                  <button type="button" aria-label="Redo" disabled={redoStack.length === 0} onClick={handleRedo} className="w-[28px] h-[28px] inline-flex items-center justify-center disabled:opacity-30">
                    <Redo2 className="w-[14px] h-[14px]" />
                  </button>
                  <button type="button" aria-label="Clear" disabled={strokes.length === 0} onClick={handleClear} className="w-[28px] h-[28px] inline-flex items-center justify-center disabled:opacity-30">
                    <Trash2 className="w-[14px] h-[14px]" />
                  </button>
                </div>
                <div className="flex items-end gap-[4px] h-full overflow-hidden pt-[4px]">
                  {(["pen", "marker", "highlighter", "eraser"] as ToolType[]).map((t) => (
                    <button key={t} type="button" aria-label={t} onClick={() => setTool(t)} className="px-[2px]">
                      <ToolIllustration tool={t} tipColor={color} active={tool === t} />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-[6px]">
                  <button type="button" aria-label="Size" onClick={() => setDockPanel("size")} className="w-[28px] h-[28px] inline-flex items-center justify-center">
                    <span className="rounded-full bg-[#222] dark:bg-white block" style={{ width: Math.max(5, Math.min(12, size)), height: Math.max(5, Math.min(12, size)) }} />
                  </button>
                  <button
                    type="button"
                    aria-label="Ink color"
                    onClick={() => setDockPanel("color")}
                    className="w-[26px] h-[26px] rounded-full p-[3px]"
                    style={{ background: "conic-gradient(#e03131, #f59f00, #ffda26, #2f9e44, #1c7ed6, #7048e8, #d6336c, #e03131)" }}
                  >
                    <span className="w-full h-full rounded-full block border-2 border-white" style={{ backgroundColor: color }} />
                  </button>
                </div>
              </>
            ) : dockPanel === "size" ? (
              <div className="flex items-center gap-[10px] w-full">
                <button type="button" aria-label="Back to tools" onClick={() => setDockPanel("tools")} className="w-[28px] h-[28px] inline-flex items-center justify-center">
                  <ChevronLeft className="w-[15px] h-[15px]" />
                </button>
                {SIZES.map((s) => (
                  <button key={s} type="button" onClick={() => { setSize(s); setDockPanel("tools"); }} className="w-[32px] h-[32px] rounded-full inline-flex items-center justify-center bg-black/5">
                    <span className="rounded-full bg-[#161616] dark:bg-white" style={{ width: s + 3, height: s + 3 }} />
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-[5px] overflow-x-auto no-scrollbar">
                <button type="button" aria-label="Back to tools" onClick={() => setDockPanel("tools")} className="w-[26px] h-[26px] inline-flex items-center justify-center shrink-0">
                  <ChevronLeft className="w-[14px] h-[14px]" />
                </button>
                {SWATCHES.map((sw) => (
                  <button
                    key={sw}
                    type="button"
                    aria-label={sw}
                    onClick={() => { setColor(sw); if (tool === "eraser") setTool("pen"); setDockPanel("tools"); }}
                    className="w-[18px] h-[18px] rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: sw }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Post Action */}
      <div className="mt-[12px] w-full max-w-[1114px] mx-auto flex items-center justify-between">
        <button
          type="button"
          disabled={strokes.length === 0}
          onClick={() => setPostModalOpen(true)}
          className="h-[36px] px-[16px] rounded-full bg-[#e9e9e7] dark:bg-white/12 text-[13px] font-medium text-[var(--text-primary)] disabled:opacity-45 hover:bg-[#dededc] dark:hover:bg-white/20 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          Post drawing
        </button>
      </div>

      {postModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-[16px] bg-black/35 backdrop-blur-[3px]"
          onClick={() => setPostModalOpen(false)}
        >
          <form
            onSubmit={handlePostSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-shell)] p-[18px] shadow-xl"
          >
            <h2 className="text-[16px] font-medium text-[var(--text-primary)]">
              Sign your drawing
            </h2>
            <p className="mt-[4px] text-[13px] text-[var(--text-muted)]">
              Leave blank to post as Anonymous.
            </p>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Your name (optional)"
              maxLength={32}
              autoFocus
              className="mt-[12px] w-full h-[38px] px-[12px] rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[14px] text-[var(--text-primary)] outline-none"
            />
            <div className="mt-[14px] flex justify-end gap-[8px]">
              <button
                type="button"
                onClick={() => setPostModalOpen(false)}
                className="h-[34px] px-[12px] rounded-[8px] text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-[34px] px-[14px] rounded-[8px] bg-[#214fff] text-white text-[13px] font-medium hover:opacity-90 cursor-pointer"
              >
                Post to gallery
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
