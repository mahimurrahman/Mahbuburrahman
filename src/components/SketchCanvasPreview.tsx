"use client";

import React, { useEffect, useRef } from "react";
import { DrawboardSketch } from "@/lib/data";

function drawSeedSketch(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sketch: DrawboardSketch
) {
  // Paper background
  if (sketch.paper === "white") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
  } else if (sketch.paper === "paper") {
    ctx.fillStyle = "#fbfaf6";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(80, 115, 200, 0.14)";
    ctx.lineWidth = 1;
    for (let y = 26; y < h; y += 22) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(220, 75, 75, 0.25)";
    ctx.beginPath();
    ctx.moveTo(w * 0.12, 0);
    ctx.lineTo(w * 0.12, h);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#f9f6ee";
    ctx.fillRect(0, 0, w, h);
  }

  ctx.save();
  ctx.scale(w / 320, h / 200);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#1c1c1a";

  switch (sketch.seedKind) {
    case "hello": {
      // Yellow daisy top-right
      const cx = 228;
      const cy = 48;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.save();
        ctx.translate(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14);
        ctx.rotate(a);
        ctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#ffd43b";
        ctx.beginPath();
        ctx.ellipse(0, 0, 11, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#f08c00";
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fill();

      // Cursive "Hello"
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(46, 72);
      ctx.lineTo(36, 142);
      ctx.moveTo(78, 66);
      ctx.lineTo(66, 142);
      ctx.moveTo(32, 108);
      ctx.quadraticCurveTo(60, 96, 86, 98);
      // e l l o
      ctx.moveTo(86, 122);
      ctx.quadraticCurveTo(108, 108, 102, 100);
      ctx.quadraticCurveTo(92, 95, 88, 118);
      ctx.quadraticCurveTo(88, 142, 114, 130);
      ctx.quadraticCurveTo(142, 104, 136, 62);
      ctx.quadraticCurveTo(126, 66, 122, 124);
      ctx.quadraticCurveTo(124, 144, 148, 130);
      ctx.quadraticCurveTo(176, 96, 168, 62);
      ctx.quadraticCurveTo(156, 68, 154, 126);
      ctx.quadraticCurveTo(158, 144, 184, 122);
      ctx.moveTo(194, 114);
      ctx.ellipse(202, 118, 16, 13, -0.15, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case "hi": {
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(46, 74);
      ctx.lineTo(44, 124);
      ctx.moveTo(78, 72);
      ctx.lineTo(74, 126);
      ctx.moveTo(44, 98);
      ctx.lineTo(76, 98);
      ctx.moveTo(116, 72);
      ctx.lineTo(112, 122);
      // Swirl signature right
      ctx.moveTo(140, 122);
      ctx.bezierCurveTo(188, 66, 240, 72, 166, 114);
      ctx.bezierCurveTo(142, 128, 224, 100, 248, 110);
      ctx.bezierCurveTo(212, 128, 156, 136, 120, 158);
      ctx.stroke();
      break;
    }

    case "keep-going-1": {
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      // K e e p
      ctx.moveTo(34, 34);
      ctx.lineTo(34, 88);
      ctx.moveTo(64, 36);
      ctx.lineTo(35, 62);
      ctx.lineTo(66, 86);
      ctx.moveTo(84, 68);
      ctx.lineTo(112, 68);
      ctx.arc(98, 68, 14, 0, Math.PI * 1.78, true);
      ctx.moveTo(128, 68);
      ctx.lineTo(156, 68);
      ctx.arc(142, 68, 14, 0, Math.PI * 1.78, true);
      ctx.moveTo(174, 54);
      ctx.lineTo(174, 98);
      ctx.moveTo(174, 64);
      ctx.arc(186, 66, 12, -Math.PI / 2, Math.PI * 0.65);
      // Going
      ctx.moveTo(76, 122);
      ctx.arc(60, 136, 22, -0.35, Math.PI * 1.25, true);
      ctx.lineTo(80, 142);
      ctx.lineTo(64, 142);
      ctx.moveTo(114, 138);
      ctx.arc(102, 138, 12, 0, Math.PI * 2);
      ctx.moveTo(128, 126);
      ctx.lineTo(128, 152);
      ctx.moveTo(144, 152);
      ctx.lineTo(144, 132);
      ctx.quadraticCurveTo(156, 122, 166, 134);
      ctx.lineTo(166, 152);
      ctx.moveTo(202, 136);
      ctx.arc(190, 136, 12, 0, Math.PI * 2);
      ctx.moveTo(202, 124);
      ctx.lineTo(202, 164);
      ctx.quadraticCurveTo(192, 174, 178, 166);
      ctx.stroke();
      break;
    }

    case "keep-going-2": {
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      // tilted "keep going" + smiley
      ctx.moveTo(46, 68);
      ctx.lineTo(44, 100);
      ctx.moveTo(60, 74);
      ctx.lineTo(46, 86);
      ctx.lineTo(62, 98);
      ctx.moveTo(68, 86);
      ctx.lineTo(84, 84);
      ctx.arc(76, 85, 8, 0, Math.PI * 1.75, true);
      ctx.moveTo(92, 84);
      ctx.lineTo(106, 82);
      ctx.arc(99, 83, 7, 0, Math.PI * 1.75, true);
      ctx.moveTo(114, 78);
      ctx.lineTo(114, 106);
      ctx.arc(121, 84, 7, -Math.PI / 2, Math.PI / 2);

      // going
      ctx.moveTo(152, 68);
      ctx.arc(146, 68, 8, 0, Math.PI * 2);
      ctx.moveTo(154, 62);
      ctx.lineTo(154, 90);
      ctx.moveTo(174, 64);
      ctx.arc(166, 64, 8, 0, Math.PI * 2);
      ctx.moveTo(186, 56);
      ctx.lineTo(186, 72);
      ctx.moveTo(198, 72);
      ctx.lineTo(198, 56);
      ctx.quadraticCurveTo(208, 48, 214, 60);
      ctx.lineTo(214, 72);
      ctx.moveTo(234, 58);
      ctx.arc(226, 58, 8, 0, Math.PI * 2);
      ctx.moveTo(234, 50);
      ctx.lineTo(234, 84);
      ctx.quadraticCurveTo(224, 92, 216, 86);

      // smiley face
      ctx.moveTo(118, 134);
      ctx.arc(94, 134, 24, 0, Math.PI * 2);
      ctx.moveTo(87, 128);
      ctx.arc(85, 128, 2, 0, Math.PI * 2);
      ctx.moveTo(104, 128);
      ctx.arc(102, 128, 2, 0, Math.PI * 2);
      ctx.moveTo(84, 140);
      ctx.quadraticCurveTo(94, 150, 104, 140);
      ctx.stroke();
      break;
    }

    case "aman": {
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(40, 104);
      ctx.lineTo(54, 54);
      ctx.lineTo(68, 104);
      ctx.moveTo(44, 84);
      ctx.lineTo(64, 84);
      ctx.moveTo(82, 102);
      ctx.lineTo(84, 56);
      ctx.lineTo(96, 84);
      ctx.lineTo(108, 56);
      ctx.lineTo(110, 102);
      ctx.moveTo(124, 104);
      ctx.lineTo(136, 56);
      ctx.lineTo(148, 104);
      ctx.moveTo(128, 84);
      ctx.lineTo(144, 84);
      ctx.moveTo(162, 102);
      ctx.lineTo(162, 56);
      ctx.lineTo(186, 102);
      ctx.lineTo(186, 56);
      // GUPTA
      ctx.moveTo(126, 122);
      ctx.arc(114, 134, 16, -0.4, Math.PI * 1.4, true);
      ctx.lineTo(126, 134);
      ctx.moveTo(140, 120);
      ctx.lineTo(140, 144);
      ctx.quadraticCurveTo(150, 156, 160, 144);
      ctx.lineTo(160, 120);
      ctx.moveTo(176, 150);
      ctx.lineTo(176, 120);
      ctx.arc(182, 128, 8, -Math.PI / 2, Math.PI / 2);
      ctx.moveTo(200, 120);
      ctx.lineTo(224, 120);
      ctx.moveTo(212, 120);
      ctx.lineTo(212, 150);
      // Heart
      ctx.moveTo(246, 174);
      ctx.bezierCurveTo(228, 160, 232, 142, 246, 152);
      ctx.bezierCurveTo(260, 142, 264, 160, 246, 174);
      ctx.stroke();
      break;
    }

    case "unique": {
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(86, 66);
      ctx.lineTo(86, 86);
      ctx.quadraticCurveTo(96, 94, 104, 84);
      ctx.lineTo(104, 66);
      ctx.moveTo(114, 88);
      ctx.lineTo(114, 66);
      ctx.quadraticCurveTo(124, 60, 130, 70);
      ctx.lineTo(130, 88);
      ctx.moveTo(142, 68);
      ctx.lineTo(142, 88);
      ctx.moveTo(166, 78);
      ctx.arc(158, 78, 8, 0, Math.PI * 2);
      ctx.moveTo(166, 68);
      ctx.lineTo(166, 100);
      ctx.moveTo(128, 126);
      ctx.arc(120, 126, 8, 0, Math.PI * 2);
      ctx.moveTo(146, 104);
      ctx.lineTo(146, 136);
      ctx.moveTo(138, 118);
      ctx.lineTo(156, 118);
      ctx.stroke();
      break;
    }

    case "gr8": {
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = "#484845";
      ctx.beginPath();
      ctx.moveTo(122, 66);
      ctx.arc(102, 86, 26, -0.3, Math.PI * 1.4, true);
      ctx.lineTo(124, 88);
      ctx.lineTo(108, 88);
      ctx.moveTo(138, 112);
      ctx.lineTo(138, 62);
      ctx.arc(148, 75, 13, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(164, 112);
      ctx.moveTo(196, 74);
      ctx.arc(184, 74, 12, 0, Math.PI * 2);
      ctx.moveTo(200, 98);
      ctx.arc(184, 98, 15, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    default: {
      // Studio greeting stroke
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(54, 48);
      ctx.lineTo(44, 100);
      ctx.moveTo(74, 44);
      ctx.lineTo(66, 98);
      ctx.moveTo(46, 74);
      ctx.lineTo(72, 72);
      ctx.moveTo(82, 84);
      ctx.quadraticCurveTo(96, 72, 92, 92);
      ctx.quadraticCurveTo(106, 86, 116, 48);
      ctx.quadraticCurveTo(108, 92, 126, 92);
      ctx.quadraticCurveTo(136, 48, 132, 92);
      ctx.moveTo(64, 146);
      ctx.lineTo(72, 112);
      ctx.lineTo(84, 132);
      ctx.lineTo(98, 110);
      ctx.lineTo(100, 146);
      ctx.moveTo(126, 112);
      ctx.lineTo(138, 146);
      ctx.lineTo(154, 108);
      ctx.moveTo(166, 124);
      ctx.lineTo(164, 146);
      ctx.moveTo(180, 126);
      ctx.quadraticCurveTo(170, 134, 184, 144);
      ctx.moveTo(194, 108);
      ctx.lineTo(194, 146);
      ctx.quadraticCurveTo(206, 126, 212, 146);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}

export function SketchCanvasPreview({
  sketch,
  width = 376,
  height = 235,
  className = "",
}: {
  sketch: DrawboardSketch;
  width?: number;
  height?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || sketch.dataUrl) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawSeedSketch(ctx, width, height, sketch);
  }, [sketch, width, height]);

  if (sketch.dataUrl) {
    return (
      <img
        src={sketch.dataUrl}
        alt={`Drawing by ${sketch.author}`}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-hidden="true"
      className={`w-full h-full block ${className}`}
    />
  );
}
