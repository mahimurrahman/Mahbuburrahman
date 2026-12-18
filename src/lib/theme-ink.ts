"use client";

interface RibbonPoint {
  x: number;
  y: number;
  r: number;
  phase: number;
  nx?: number;
  ny?: number;
  light?: number;
  glint?: number;
}

interface RunningState {
  dark: boolean;
  finish: () => void;
  resetTimeout: () => void;
}

const { min, max, hypot, sin, cos, PI } = Math;
const tau = 2 * PI;
const clamp = (u: number) => max(0, min(1, u));

function smooth(u: number) {
  const s = clamp(u);
  return s * s * (3 - 2 * s);
}

let running: RunningState | null = null;
let graphicsLost = false;
let listenersBound = false;

function bindGraphicsLost() {
  if (listenersBound || typeof document === "undefined") return;
  listenersBound = true;
  const lost = () => {
    graphicsLost = true;
    running?.finish();
  };
  for (const evt of ["contextlost", "webglcontextlost"]) {
    document.addEventListener(evt, lost, true);
  }
}

function ribbon(
  c: CanvasRenderingContext2D,
  points: RibbonPoint[],
  color: string,
  offset: number,
  thickness: number | ((p: RibbonPoint) => number),
  closed = false
) {
  const count = points.length;
  const path = new Path2D();
  for (const side of [1, -1]) {
    for (let j = 0; j <= count; j++) {
      const n = closed ? j % count : min(j, count - 1);
      const p = points[side === 1 ? n : count - 1 - n];
      const half = typeof thickness === "number" ? thickness : thickness(p);
      const d = p.r * (offset + side * half);
      path.lineTo(p.x + (p.nx ?? 0) * d, p.y + (p.ny ?? 0) * d);
    }
  }
  c.fillStyle = color;
  c.fill(path);
}

function coat(c: CanvasRenderingContext2D, points: RibbonPoint[], closed = false) {
  if (!closed) {
    for (let pass = 0; pass < 2; pass++) {
      let prev = points[0];
      for (let i = 1; i < points.length - 1; i++) {
        const p = points[i];
        const next = points[i + 1];
        const x = (prev.x + 2 * p.x + next.x) / 4;
        const y = (prev.y + 2 * p.y + next.y) / 4;
        prev = p;
        points[i] = { ...p, x, y };
      }
    }
  }

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const prev = points[i - 1] || (closed ? points[points.length - 1] : p);
    const next = points[i + 1] || (closed ? points[0] : p);
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const length = hypot(dx, dy) || 1;
    p.nx = -dy / length;
    p.ny = dx / length;
    const facing = 0.55 * p.nx + 0.83 * p.ny;
    p.light = smooth(0.57 + 0.48 * facing + 0.34 * sin(p.phase));
    p.glint = smooth(2.8 * (p.light - 0.67) + 0.27 * cos(1.7 * p.phase));
  }

  c.save();
  c.translate(0, 2);
  ribbon(c, points, "#00091a14", 0, 1.2, closed);
  ribbon(c, points, "#00091a1a", 0, 1.07, closed);
  c.restore();

  ribbon(c, points, "#040508", 0, 1, closed);
  ribbon(c, points, "#11151d", -0.29, (p) => 0.31 * (p.light ?? 0), closed);
  ribbon(c, points, "#28313e", -0.44, (p) => 0.16 * (p.light ?? 0), closed);
  ribbon(c, points, "#627589", -0.49, (p) => 0.07 * (p.glint ?? 0), closed);
  ribbon(c, points, "#c1d4e5", -0.51, (p) => 0.026 * (p.glint ?? 0) ** 2, closed);
  ribbon(c, points, "#1b232e", 0.69, (p) => 0.14 * (1 - 0.8 * (p.light ?? 0)), closed);
  ribbon(
    c,
    points,
    "#8e9bae",
    0.7,
    (p) => 0.032 * smooth(0.75 - (p.light ?? 0) + 0.32 * cos(p.phase)),
    closed
  );
}

function makeWash(
  canvas: HTMLCanvasElement,
  spreading: boolean,
  w: number,
  h: number
) {
  const nav = document.querySelector("header")?.getBoundingClientRect().bottom || 0;
  const frame = document.querySelector(".editorial-shell")?.getBoundingClientRect();
  const left = max(0, frame?.left ?? 0);
  const right = min(w, frame?.right ?? w);
  const width = right - left;

  canvas.style.left = `${left}px`;
  canvas.style.width = `${width}px`;
  canvas.width = Math.max(1, Math.ceil((canvas.width * width) / w));

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.scale(canvas.width / max(1, width), canvas.height / max(1, h));
  ctx.translate(-left, 0);

  const holes: [number, number, number, number][] = [];
  const panels: [HTMLCanvasElement, number, number, number, number, number, number, number, number][] = [];
  const status = document.querySelector("[data-availability-dot]")?.getBoundingClientRect();

  const mediaNodes = document.querySelectorAll(
    ".avatar-photo, #projects article a img, #design article a img, .studio-room, #experience img, #education img, #guestbook canvas, #guestbook img, .shader-surface"
  );

  for (const el of mediaNodes) {
    const r = el.getBoundingClientRect();
    if (r.bottom <= nav || r.top >= h || r.right <= 0 || r.left >= w) continue;
    const top = max(nav, r.top);

    if (el.matches(".shader-surface")) {
      const footer = el.matches(".footer-wave-art");
      const footerLink = el.closest("footer")?.querySelector("button, a")?.getBoundingClientRect().top;
      const bottom = footer ? (footerLink ?? r.bottom) : r.bottom;
      if (bottom <= top) continue;

      const image = document.createElement("canvas");
      image.width = Math.max(1, Math.round(r.width));
      image.height = Math.max(1, Math.round(r.height));
      const paper = spreading ? "#0a0a0a" : "#ffffff";
      const brush = image.getContext("2d", { willReadFrequently: true });
      if (!brush) continue;

      const imgs = Array.from(el.querySelectorAll("img"));
      const visibleImg = imgs.find((im) => {
        const ir = im.getBoundingClientRect();
        return ir.width > 0 && ir.height > 0 && im.complete && im.naturalWidth > 0;
      });

      if (visibleImg) {
        brush.save();
        if (footer) {
          brush.translate(0, image.height);
          brush.scale(1, -1);
          brush.globalAlpha = spreading ? 0.85 : 0.55;
        }
        if (spreading) {
          brush.filter = "invert(1) hue-rotate(180deg) saturate(1.6) contrast(1.15) brightness(0.77)";
        }
        // object-cover fit
        const natW = visibleImg.naturalWidth;
        const natH = visibleImg.naturalHeight;
        const s = max(image.width / natW, image.height / natH);
        const dw = natW * s;
        const dh = natH * s;
        brush.drawImage(visibleImg, (image.width - dw) / 2, (image.height - dh) / 2, dw, dh);
        brush.restore();
      }

      brush.globalCompositeOperation = "destination-over";
      brush.fillStyle = paper;
      brush.fillRect(0, 0, image.width, image.height);
      brush.globalCompositeOperation = "source-over";

      const ratio = image.height / max(1, r.height);
      const fade = brush.createLinearGradient(0, 0, 0, (bottom - r.top) * ratio);
      fade.addColorStop(0, footer ? paper : `${paper}00`);
      fade.addColorStop(footer ? 0.7 : 0.6, `${paper}00`);
      fade.addColorStop(1, paper);
      brush.fillStyle = fade;
      brush.fillRect(0, 0, image.width, image.height);

      const crop: [number, number, number, number] = [
        0,
        (top - r.top) * ratio,
        image.width,
        (bottom - top) * ratio,
      ];
      panels.push([image, ...crop, r.left, top, r.width, bottom - top]);
    } else {
      holes.push([r.left, top, r.width, r.bottom - top]);
    }
  }

  return (boundary: Path2D, edge: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    if (!spreading) boundary.rect(0, 0, w, h);
    ctx.clip(boundary, "evenodd");
    ctx.fillStyle = spreading ? "#f5f5f5" : "#ffffff";
    ctx.fillRect(left, 0, width, h);
    for (const hole of holes) ctx.clearRect(...hole);
    ctx.restore();

    if (left > 0 || right < w || panels.length > 0 || status) {
      edge.save();
      edge.clip(boundary, "evenodd");
      edge.fillStyle = spreading ? "#03040a" : "#f4f4f5";
      if (left > 0) edge.fillRect(0, 0, left, h);
      if (right < w) edge.fillRect(right, 0, w - right, h);
      for (const panel of panels) edge.drawImage(...panel);
      if (status && status.top >= nav) {
        edge.fillStyle = spreading ? "#84bd93" : "#2c7a4b";
        edge.beginPath();
        edge.arc(status.left + 3, status.top + status.height / 2, 3, 0, tau);
        edge.fill();
      }
      edge.restore();
    }
  };
}

function makeField(
  canvas: HTMLCanvasElement,
  wash: HTMLCanvasElement,
  x: number,
  y: number,
  spreading: boolean,
  mobile: boolean
) {
  const root = document.documentElement;
  const w = root.clientWidth;
  const h = root.clientHeight;
  if (!w || !h) return null;

  const far = hypot(max(x, w - x), max(y, h - y));
  const scale = min(mobile ? min(w, h) / 530 : 1.55, far / 1110);
  const dpr = min(1.25, window.devicePixelRatio || 1, Math.sqrt((mobile ? 540000 : 1250000) / (w * h)));
  canvas.width = wash.width = Math.max(1, Math.ceil(w * dpr));
  canvas.height = wash.height = Math.max(1, Math.ceil(h * dpr));

  const c = canvas.getContext("2d", { willReadFrequently: true });
  const shade = makeWash(wash, spreading, w, h);
  if (!c || !shade) return null;

  c.scale(canvas.width / w, canvas.height / h);

  const count = mobile ? 36 : 54;
  const arms = Array.from({ length: count }, (_, i) => {
    const angle = (tau * (i + 0.31 * sin(i * 31))) / count;
    const seed = 3.71 * i;
    return {
      angle,
      seed,
      dx: cos(angle),
      dy: sin(angle),
      length: 153 + 80 * sin(8.6 * i) + 46 * cos(i * 17),
      size: 20 + 8 * cos(i * 5.6) + 5 * sin(i * 7.8),
      speed: 17 + 4 * sin(i * 7),
      side: i % 2 ? 1 : -1,
    };
  });

  const segments = mobile ? 160 : 352;
  const trunkSteps = mobile ? 26 : 48;
  const forkSteps = mobile ? 12 : 22;
  const rootSteps = mobile ? 6 : 12;

  const angles = Array.from({ length: segments }, (_, i) => {
    const a = (i * tau) / segments;
    return { a, dx: cos(a), dy: sin(a) };
  });

  return (t: number) => {
    c.clearRect(0, 0, w, h);
    const pulse = sin(PI * t);
    const strength = scale * smooth(t * 3.8) * smooth((1 - t) * 4.4);
    const radius = (far + 8) * (0.62 * t + 0.38 * smooth(t));
    const wave = t * 7.5;

    const boundary = (a: number) => {
      const folds =
        44 * sin(5 * a + wave * 0.4) +
        33 * cos(9 * a - wave * 0.36) +
        20 * sin(16 * a + wave * 0.7) +
        8 * cos(29 * a - wave) +
        4 * sin(43 * a + wave);
      return radius + folds * strength;
    };

    const rim: RibbonPoint[] = [];
    const path = new Path2D();
    for (const { a, dx, dy } of angles) {
      const r = boundary(a);
      const px = x + dx * r;
      const py = y + dy * r;
      const phase = 23 * a + wave;
      rim.push({
        x: px,
        y: py,
        r: strength * (11 + 4 * sin(phase) + 3 * cos(7 * a - wave)),
        phase,
      });
      path.lineTo(px, py);
    }
    path.closePath();
    shade(path, c);

    if (strength < 0.01) return;
    coat(c, rim, true);

    for (const { angle, seed, dx, dy, length, size, speed, side } of arms) {
      const base = boundary(angle);
      const bx = x + dx * base;
      const by = y + dy * base;
      if (bx < -90 * scale || bx > w + 90 * scale || by < -90 * scale || by > h + 90 * scale) {
        continue;
      }

      const cycle = t * speed + seed;
      const grip = smooth(0.5 + 0.5 * sin(cycle));
      const pull = spreading ? 1 : 0.88 + 0.34 * smooth(0.45 + 0.65 * sin(cycle - 1));
      const reach = strength * (length * (0.74 + 0.32 * grip) + 14 * sin(cycle * 0.63)) * pull;
      const thickness = (size * strength * (0.91 - 0.24 * grip)) / Math.sqrt(pull);
      const bend = 0.55 + 0.45 * pulse;

      const trail = (distance: number) => {
        const k = distance / scale;
        return (25 * sin(k * 0.025 + seed) + 10 * cos(k * 0.049 + seed * 3) + 22 * sin(k * 0.014 - seed)) * strength * bend;
      };

      const start = trail(base);
      const center = (u: number) => {
        const distance = base + reach * u;
        const offset =
          trail(distance) -
          start * (1 - smooth(u * 1.4)) +
          strength * u * (11 * sin(cycle - 5 * u) + 18 * side * cos(cycle * 0.52 - 6 * u));
        return { x: x + dx * distance - dy * offset, y: y + dy * distance + dx * offset };
      };

      const points: RibbonPoint[] = [];
      for (let i = rootSteps; i > 0; i--) {
        const v = i / rootSteps;
        const distance = base - 58 * strength * v;
        const offset = (trail(distance) - start) * 0.56;
        points.push({
          x: x + distance * dx - offset * dy,
          y: y + distance * dy + offset * dx,
          r: thickness * (1 - smooth(v)),
          phase: (distance / scale) * 0.064 - wave + seed,
        });
      }

      for (let i = 0; i <= trunkSteps; i++) {
        const u = i / trunkSteps;
        const phase = ((base + reach * u) / scale) * 0.064 - wave + seed;
        const taper = 0.72 * (1 - u) ** 2 + 0.28 * (1 - u) + 0.08;
        const bulge = (0.15 * sin(phase) + 0.09 * cos(phase * 1.86)) * smooth(u * 6);
        const tip = 0.11 * grip * smooth((u - 0.84) * 9);
        const r = thickness * (taper * (1 + bulge) + tip) * Math.sqrt(clamp((1 - u) * 18));
        points.push({ ...center(u), r, phase });
      }

      const forks = length > (mobile ? 205 : 140) ? 2 : 1;
      for (let j = 0; j < forks; j++) {
        const fork: RibbonPoint[] = [];
        const origin = j ? 0.53 : 0.25;
        const sign = j ? -side : side;
        const split = seed + j * 2 + wave * 1.43;
        const span = 0.53 + 0.2 * sin(split);
        for (let i = 0; i <= forkSteps; i++) {
          const u = i / forkSteps;
          const pt = center(origin + u * span);
          const spread = sign * strength * u * (49 + 22 * sin(split + 4 * u) + 13 * sin(seed - u * 9));
          fork.push({
            x: pt.x - dy * spread,
            y: pt.y + dx * spread,
            r: thickness * (j ? 0.16 : 0.25) * (1 - u) ** 1.25,
            phase: split + u * 9,
          });
        }
        coat(c, fork);
      }

      coat(c, points);
    }
  };
}

export function runInkThemeTransition(
  origin: { x: number; y: number } | undefined,
  commitTheme: (dark: boolean) => void
) {
  bindGraphicsLost();
  const root = document.documentElement;
  const dark = running ? !running.dark : root.dataset.theme !== "dark";

  try {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  } catch {
    // Ignore storage errors
  }

  if (running) {
    running.dark = dark;
    running.resetTimeout();
    return;
  }

  const apply = (value: boolean) => {
    root.classList.add("theme-instant");
    try {
      commitTheme(value);
      void root.offsetWidth;
    } finally {
      root.classList.remove("theme-instant");
    }
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (
    reduced ||
    document.hidden ||
    graphicsLost ||
    !CSS.supports("mix-blend-mode", "difference") ||
    typeof window.Path2D === "undefined"
  ) {
    apply(dark);
    return;
  }

  const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const duration = mobile ? (dark ? 1280 : 1140) : dark ? 1780 : 1620;
  const ox = origin?.x ?? window.innerWidth - 60;
  const oy = origin?.y ?? 34;

  const wash = document.createElement("canvas");
  const ink = document.createElement("canvas");
  wash.className = "theme-wash";
  ink.className = "theme-ink";
  wash.setAttribute("aria-hidden", "true");
  ink.setAttribute("aria-hidden", "true");

  const events = new AbortController();
  const { signal } = events;
  let frame = 0;
  let timeout: ReturnType<typeof setTimeout> | undefined;

  const state: RunningState = {
    dark,
    resetTimeout() {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => state.finish(), duration + 1000);
    },
    finish() {
      if (running !== state) return;
      running = null;
      events.abort();
      if (timeout) clearTimeout(timeout);
      cancelAnimationFrame(frame);
      wash.remove();
      ink.remove();
      wash.width = ink.width = 0;
      root.classList.remove("switching-theme");
      if (state.dark !== (root.dataset.theme === "dark")) {
        apply(state.dark);
      }
    },
  };
  running = state;

  try {
    root.classList.add("switching-theme");
    const render = makeField(ink, wash, ox, oy, dark, mobile);
    if (!render) {
      state.finish();
      return;
    }

    document.body.append(wash, ink);
    for (const evt of ["resize", "scroll", "pagehide"]) {
      window.addEventListener(evt, () => state.finish(), { signal, passive: true });
    }
    document.addEventListener("visibilitychange", () => state.finish(), { signal });
    window.visualViewport?.addEventListener("resize", () => state.finish(), { signal });

    let previous = performance.now();
    let progress = dark ? 0 : 1;

    const paint = (now: number) => {
      if (running !== state) return;
      try {
        const elapsed = now - previous;
        if (elapsed > 250) {
          state.finish();
          return;
        }
        if (elapsed >= 15) {
          previous = now;
          progress = clamp(progress + (state.dark ? elapsed : -elapsed) / duration);
          if (progress === 0 || progress === 1) {
            state.finish();
            return;
          }
          render(progress);
        }
        frame = requestAnimationFrame(paint);
      } catch {
        graphicsLost = true;
        state.finish();
      }
    };

    state.resetTimeout();
    frame = requestAnimationFrame(paint);
  } catch {
    graphicsLost = true;
    state.finish();
  }
}
