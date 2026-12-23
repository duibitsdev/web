"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { usePolarity } from "@/components/theme-polarity";
import { soundEngine } from "@/lib/sound-engine";

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type GamePhase = "IDLE" | "PLAYING" | "PAUSED" | "OVER";

interface Point {
  x: number;
  y: number;
}

interface BonusOrb {
  x: number;
  y: number;
  spawnedAt: number;
  durationMs: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
}

interface Popup {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface PortalFlash {
  x: number;
  y: number;
  edge: Direction; // which outer wall was flashed
  life: number;
}

function isOpposite(a: Direction, b: Direction): boolean {
  return (
    (a === "UP" && b === "DOWN") ||
    (a === "DOWN" && b === "UP") ||
    (a === "LEFT" && b === "RIGHT") ||
    (a === "RIGHT" && b === "LEFT")
  );
}

function dirVector(d: Direction): Point {
  if (d === "UP") return { x: 0, y: -1 };
  if (d === "DOWN") return { x: 0, y: 1 };
  if (d === "LEFT") return { x: -1, y: 0 };
  return { x: 1, y: 0 };
}

function lerpHex(a: [number, number, number], b: [number, number, number], t: number): string {
  const k = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * k);
  const g = Math.round(a[1] + (b[1] - a[1]) * k);
  const bl = Math.round(a[2] + (b[2] - a[2]) * k);
  return `rgb(${r},${g},${bl})`;
}

const TAIL_GOLD: [number, number, number] = [154, 131, 91]; // #9A835B
const TAIL_PRUNE: [number, number, number] = [116, 30, 15]; // #741E0F

export function SnakeGameSection() {
  const { inverted } = usePolarity();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const [grid, setGrid] = useState({ cols: 32, rows: 14 });
  const gridRef = useRef({ cols: 32, rows: 14 });
  gridRef.current = grid;

  const [phase, setPhase] = useState<GamePhase>("IDLE");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [level, setLevel] = useState(1);

  const phaseRef = useRef<GamePhase>("IDLE");
  phaseRef.current = phase;

  const initBody = (): Point[] => [
    { x: 9, y: 7 },
    { x: 8, y: 7 },
    { x: 7, y: 7 },
    { x: 6, y: 7 },
  ];

  const snakeRef = useRef<Point[]>(initBody());
  const prevSnakeRef = useRef<Point[]>(initBody());
  const dirRef = useRef<Direction>("RIGHT");
  const inputQueueRef = useRef<Direction[]>([]);
  const foodRef = useRef<Point>({ x: 22, y: 7 });
  const bonusRef = useRef<BonusOrb | null>(null);
  const eatenCountRef = useRef(0);
  const scoreRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);
  const popupsRef = useRef<Popup[]>([]);
  const portalFlashesRef = useRef<PortalFlash[]>([]);
  const shakeRef = useRef(0);
  const lastStepRef = useRef(0);
  const metricsRef = useRef({ w: 1280, h: 560, cell: 40 });

  // Switch logical grid cleanly between desktop (32x14) and mobile (18x18)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => {
      const next = mq.matches ? { cols: 18, rows: 18 } : { cols: 32, rows: 14 };
      setGrid(next);
      gridRef.current = next;
      const clampPt = (p: Point) => ({
        x: ((p.x % next.cols) + next.cols) % next.cols,
        y: ((p.y % next.rows) + next.rows) % next.rows,
      });
      snakeRef.current = snakeRef.current.map(clampPt);
      prevSnakeRef.current = snakeRef.current.map((p) => ({ ...p }));
      foodRef.current = clampPt(foodRef.current);
      if (bonusRef.current) {
        const b = clampPt(bonusRef.current);
        bonusRef.current = { ...bonusRef.current, x: b.x, y: b.y };
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem("duibits-snake-best") || "0");
      if (!Number.isNaN(saved) && saved > 0) setBest(saved);
    } catch {
      // ignore
    }
  }, []);

  const spawnEmptyCell = useCallback((body: Point[], avoid?: Point | null): Point => {
    const { cols, rows } = gridRef.current;
    for (let i = 0; i < 300; i++) {
      const pt = {
        x: Math.floor(Math.random() * cols),
        y: Math.floor(Math.random() * rows),
      };
      if (avoid && pt.x === avoid.x && pt.y === avoid.y) continue;
      if (!body.some((s) => s.x === pt.x && s.y === pt.y)) return pt;
    }
    return { x: 0, y: 0 };
  }, []);

  const burst = useCallback((gx: number, gy: number, color: string, count = 16) => {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = 1.1 + Math.random() * 2.8;
      particlesRef.current.push({
        x: gx + 0.5,
        y: gy + 0.5,
        vx: Math.cos(a) * spd * 0.09,
        vy: Math.sin(a) * spd * 0.09,
        life: 1,
        size: 2.5 + Math.random() * 3,
        color,
      });
    }
  }, []);

  const startGame = useCallback(() => {
    soundEngine.playTick(1.2);
    const { cols, rows } = gridRef.current;
    const cy = Math.floor(rows / 2);
    const cx = Math.floor(cols * 0.3);
    const init: Point[] = [
      { x: cx, y: cy },
      { x: cx - 1, y: cy },
      { x: cx - 2, y: cy },
      { x: cx - 3, y: cy },
    ];
    snakeRef.current = init;
    prevSnakeRef.current = init.map((p) => ({ ...p }));
    dirRef.current = "RIGHT";
    inputQueueRef.current = [];
    foodRef.current = spawnEmptyCell(init);
    bonusRef.current = null;
    eatenCountRef.current = 0;
    scoreRef.current = 0;
    particlesRef.current = [];
    popupsRef.current = [];
    portalFlashesRef.current = [];
    shakeRef.current = 0;
    lastStepRef.current = performance.now();
    setScore(0);
    setLevel(1);
    setPhase("PLAYING");
  }, [spawnEmptyCell]);

  const togglePause = useCallback(() => {
    soundEngine.playTick(0.95);
    setPhase((p) => {
      if (p === "PLAYING") return "PAUSED";
      if (p === "PAUSED") {
        lastStepRef.current = performance.now();
        return "PLAYING";
      }
      return p;
    });
  }, []);

  // Buffered 2-slot input queue preventing dropped rapid combos & 180° self-collisions
  const queueDirection = useCallback((dir: Direction) => {
    const queue = inputQueueRef.current;
    if (queue.length >= 2) return;
    const lastPlanned = queue.length > 0 ? queue[queue.length - 1] : dirRef.current;
    if (dir === lastPlanned || isOpposite(dir, lastPlanned)) return;
    queue.push(dir);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isTyping) return;

      const p = phaseRef.current;
      const key = e.key.toLowerCase();

      // Instant SPACE / ENTER restart when Game Over
      if (p === "OVER" && (key === " " || key === "enter")) {
        e.preventDefault();
        startGame();
        return;
      }

      if (p !== "PLAYING" && p !== "PAUSED") return;
      if (
        key === "arrowup" ||
        key === "arrowdown" ||
        key === "arrowleft" ||
        key === "arrowright" ||
        key === " "
      ) {
        e.preventDefault();
      }
      if (key === " ") {
        togglePause();
        return;
      }
      if (p !== "PLAYING") return;
      if (key === "arrowup" || key === "w") queueDirection("UP");
      else if (key === "arrowdown" || key === "s") queueDirection("DOWN");
      else if (key === "arrowleft" || key === "a") queueDirection("LEFT");
      else if (key === "arrowright" || key === "d") queueDirection("RIGHT");
    };
    window.addEventListener("keydown", onKeyDown, { passive: false });
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [queueDirection, togglePause, startGame]);

  // Fixed-tick simulation + 60fps interpolated Canvas2D renderer with ResizeObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const getTickMs = () => {
      const lvl = 1 + Math.floor(scoreRef.current / 60);
      return Math.max(58, 105 - (lvl - 1) * 7);
    };

    const drawPortalFlash = (pf: PortalFlash, w: number, h: number, cell: number) => {
      ctx.save();
      ctx.globalAlpha = pf.life * 0.92;
      ctx.shadowColor = "#B81D0C";
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#B81D0C";
      const thick = Math.max(3, cell * 0.14);
      const span = cell * 1.9;
      if (pf.edge === "LEFT") {
        ctx.fillRect(0, (pf.y + 0.5) * cell - span / 2, thick, span);
      } else if (pf.edge === "RIGHT") {
        ctx.fillRect(w - thick, (pf.y + 0.5) * cell - span / 2, thick, span);
      } else if (pf.edge === "UP") {
        ctx.fillRect((pf.x + 0.5) * cell - span / 2, 0, span, thick);
      } else {
        ctx.fillRect((pf.x + 0.5) * cell - span / 2, h - thick, span, thick);
      }
      ctx.restore();
    };

    const drawScene = (now: number, alpha: number) => {
      const { cols, rows } = gridRef.current;
      const { w, h, cell } = metricsRef.current;

      ctx.save();
      // Subtle screen micro-shake on game over
      if (shakeRef.current > 0.01) {
        const mag = shakeRef.current * Math.min(8, cell * 0.22);
        ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
        shakeRef.current *= 0.86;
      } else {
        shakeRef.current = 0;
      }

      // Pure pitch-black board
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      // Subtle hairline grid
      ctx.strokeStyle = "rgba(35, 40, 26, 0.72)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= cols; x++) {
        const px = Math.round(x * cell) + 0.5;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
        ctx.stroke();
      }
      for (let y = 0; y <= rows; y++) {
        const py = Math.round(y * cell) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
        ctx.stroke();
      }

      // Subtle dashed portal seam border framing the wrap-around walls
      ctx.save();
      ctx.strokeStyle = "rgba(184, 29, 12, 0.24)";
      ctx.setLineDash([6, 8]);
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
      ctx.restore();

      // Portal wrap-around edge flash sparks
      portalFlashesRef.current = portalFlashesRef.current.filter((pf) => {
        drawPortalFlash(pf, w, h, cell);
        pf.life -= 0.055;
        return pf.life > 0;
      });

      // Primary glowing #B81D0C food orb (+10)
      const pulse = 0.8 + Math.sin(now * 0.0085) * 0.16;
      const fx = (foodRef.current.x + 0.5) * cell;
      const fy = (foodRef.current.y + 0.5) * cell;
      const fr = cell * 0.31 * pulse;
      ctx.save();
      ctx.shadowColor = "#B81D0C";
      ctx.shadowBlur = Math.max(10, cell * 0.52);
      ctx.fillStyle = "#B81D0C";
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F4F2EC";
      ctx.beginPath();
      ctx.arc(fx - fr * 0.22, fy - fr * 0.22, Math.max(1.5, fr * 0.32), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Timed golden #9A835B bonus orb (+30) with shrinking countdown ring
      const bonus = bonusRef.current;
      if (bonus) {
        const rem = Math.max(0, 1 - (now - bonus.spawnedAt) / bonus.durationMs);
        if (rem <= 0) {
          bonusRef.current = null;
        } else {
          const bx = (bonus.x + 0.5) * cell;
          const by = (bonus.y + 0.5) * cell;
          const br = cell * 0.3 * (0.88 + Math.sin(now * 0.014) * 0.12);
          ctx.save();
          // Countdown ring
          ctx.strokeStyle = "#9A835B";
          ctx.lineWidth = Math.max(1.5, cell * 0.07);
          ctx.beginPath();
          ctx.arc(bx, by, cell * 0.44, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rem);
          ctx.stroke();
          // Inner glowing golden orb
          ctx.shadowColor = "#9A835B";
          ctx.shadowBlur = Math.max(10, cell * 0.5);
          ctx.fillStyle = "#9A835B";
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#F4F2EC";
          ctx.beginPath();
          ctx.arc(bx, by, Math.max(1.5, br * 0.35), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Compute smoothly interpolated segment centers (handling portal wraps without stretching)
      const currSnake = snakeRef.current;
      const prevSnake = prevSnakeRef.current;
      const t = phaseRef.current === "PLAYING" ? alpha : 1;

      const interpPts: Point[] = currSnake.map((seg, i) => {
        const prev = prevSnake[Math.min(i, prevSnake.length - 1)] ?? seg;
        let dx = seg.x - prev.x;
        let dy = seg.y - prev.y;
        // Shortest torus delta across portal wrap edges
        if (dx > 1) dx -= cols;
        else if (dx < -1) dx += cols;
        if (dy > 1) dy -= rows;
        else if (dy < -1) dy += rows;
        let ix = prev.x + dx * t;
        let iy = prev.y + dy * t;
        // Wrap cleanly into [0, cols) / [0, rows)
        ix = ((ix % cols) + cols) % cols;
        iy = ((iy % rows) + rows) % rows;
        return { x: ix, y: iy };
      });

      const drawAtWrapped = (cx: number, cy: number, fn: (px: number, py: number) => void) => {
        const oxs = [0];
        const oys = [0];
        if (cx < 0.7) oxs.push(cols);
        else if (cx > cols - 1.7) oxs.push(-cols);
        if (cy < 0.7) oys.push(rows);
        else if (cy > rows - 1.7) oys.push(-rows);
        for (const ox of oxs) {
          for (const oy of oys) {
            fn((cx + ox + 0.5) * cell, (cy + oy + 0.5) * cell);
          }
        }
      };

      // Connected tapering body capsules (draw tail → head so head sits cleanly on top)
      const total = Math.max(1, interpPts.length - 1);
      ctx.lineCap = "round";
      for (let i = interpPts.length - 1; i >= 1; i--) {
        const a = interpPts[i];
        const b = interpPts[i - 1];
        const ratio = i / total; // 0 = near head, 1 = tail
        const width = cell * (0.76 - ratio * 0.28);
        const col = lerpHex(TAIL_GOLD, TAIL_PRUNE, ratio);

        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const wrapped = Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5;
        if (wrapped) {
          // Portal bridge: draw stub out from each side without stretching across board
          if (dx > 1.5) dx -= cols;
          else if (dx < -1.5) dx += cols;
          if (dy > 1.5) dy -= rows;
          else if (dy < -1.5) dy += rows;

          ctx.strokeStyle = col;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo((a.x + 0.5) * cell, (a.y + 0.5) * cell);
          ctx.lineTo((a.x + dx + 0.5) * cell, (a.y + dy + 0.5) * cell);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo((b.x + 0.5) * cell, (b.y + 0.5) * cell);
          ctx.lineTo((b.x - dx + 0.5) * cell, (b.y - dy + 0.5) * cell);
          ctx.stroke();
        } else {
          ctx.strokeStyle = col;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo((a.x + 0.5) * cell, (a.y + 0.5) * cell);
          ctx.lineTo((b.x + 0.5) * cell, (b.y + 0.5) * cell);
          ctx.stroke();
        }
      }

      // Glowing #B81D0C Head with tiny directional eyes
      const head = interpPts[0];
      if (head) {
        const dv = dirVector(dirRef.current);
        const perp = { x: -dv.y, y: dv.x };
        const hr = cell * 0.42;
        const eyeOffsetFwd = cell * 0.16;
        const eyeOffsetSide = cell * 0.16;
        const eyeR = Math.max(1.5, cell * 0.068);

        drawAtWrapped(head.x, head.y, (hx, hy) => {
          ctx.save();
          ctx.shadowColor = "#B81D0C";
          ctx.shadowBlur = Math.max(10, cell * 0.46);
          ctx.fillStyle = "#B81D0C";
          ctx.beginPath();
          ctx.arc(hx, hy, hr, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Tiny crisp eyes looking in movement direction
          ctx.fillStyle = "#F4F2EC";
          const e1x = hx + dv.x * eyeOffsetFwd + perp.x * eyeOffsetSide;
          const e1y = hy + dv.y * eyeOffsetFwd + perp.y * eyeOffsetSide;
          const e2x = hx + dv.x * eyeOffsetFwd - perp.x * eyeOffsetSide;
          const e2y = hy + dv.y * eyeOffsetFwd - perp.y * eyeOffsetSide;
          ctx.beginPath();
          ctx.arc(e1x, e1y, eyeR, 0, Math.PI * 2);
          ctx.arc(e2x, e2y, eyeR, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#000000";
          ctx.beginPath();
          ctx.arc(e1x + dv.x * eyeR * 0.3, e1y + dv.y * eyeR * 0.3, eyeR * 0.45, 0, Math.PI * 2);
          ctx.arc(e2x + dv.x * eyeR * 0.3, e2y + dv.y * eyeR * 0.3, eyeR * 0.45, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Particle bursts
      particlesRef.current = particlesRef.current.filter((pt) => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= 0.042;
        if (pt.life <= 0) return false;
        ctx.globalAlpha = pt.life;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x * cell, pt.y * cell, pt.size * pt.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        return true;
      });

      // Floating +10 / +30 score popups
      ctx.font = `700 ${Math.max(11, Math.round(cell * 0.38))}px monospace`;
      ctx.textAlign = "center";
      popupsRef.current = popupsRef.current.filter((pop) => {
        pop.y -= 0.028;
        pop.life -= 0.028;
        if (pop.life <= 0) return false;
        ctx.globalAlpha = Math.min(1, pop.life * 1.4);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, (pop.x + 0.5) * cell, (pop.y + 0.5) * cell);
        ctx.globalAlpha = 1;
        return true;
      });

      ctx.restore();
    };

    const recalcSize = () => {
      const { cols, rows } = gridRef.current;
      const w = Math.max(180, wrap.clientWidth);
      const h = (w * rows) / cols;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      metricsRef.current = { w, h, cell: w / cols };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawScene(performance.now(), 1);
    };

    recalcSize();
    const ro = new ResizeObserver(recalcSize);
    ro.observe(wrap);
    window.addEventListener("resize", recalcSize);

    let rafId = 0;
    lastStepRef.current = performance.now();

    const endGame = () => {
      shakeRef.current = 1;
      soundEngine.playGameSfx("gameover");
      setPhase("OVER");
      setBest((prev) => {
        const next = Math.max(prev, scoreRef.current);
        try {
          window.localStorage.setItem("duibits-snake-best", String(next));
        } catch {
          // ignore
        }
        return next;
      });
    };

    const stepSimulation = (now: number) => {
      const { cols, rows } = gridRef.current;
      // Save previous snapshot for silky sub-grid interpolation
      prevSnakeRef.current = snakeRef.current.map((p) => ({ ...p }));

      // Pop next buffered direction if queued
      const queued = inputQueueRef.current.shift();
      if (queued && !isOpposite(queued, dirRef.current)) {
        dirRef.current = queued;
      }

      const rawHead = { ...snakeRef.current[0] };
      const dv = dirVector(dirRef.current);
      rawHead.x += dv.x;
      rawHead.y += dv.y;

      // Seamless portal wrap-around walls
      let wrappedEdgeExit: Direction | null = null;
      let wrappedEdgeEntry: Direction | null = null;
      if (rawHead.x < 0) {
        wrappedEdgeExit = "LEFT";
        wrappedEdgeEntry = "RIGHT";
      } else if (rawHead.x >= cols) {
        wrappedEdgeExit = "RIGHT";
        wrappedEdgeEntry = "LEFT";
      } else if (rawHead.y < 0) {
        wrappedEdgeExit = "UP";
        wrappedEdgeEntry = "DOWN";
      } else if (rawHead.y >= rows) {
        wrappedEdgeExit = "DOWN";
        wrappedEdgeEntry = "UP";
      }

      const head: Point = {
        x: ((rawHead.x % cols) + cols) % cols,
        y: ((rawHead.y % rows) + rows) % rows,
      };

      const eatingPrimary = head.x === foodRef.current.x && head.y === foodRef.current.y;
      const bonus = bonusRef.current;
      const eatingBonus = Boolean(bonus && head.x === bonus.x && head.y === bonus.y);
      const willGrow = eatingPrimary || eatingBonus;

      // Self-collision only (excluding tail tip if moving forward without growing)
      const bodyToCheck = willGrow
        ? snakeRef.current
        : snakeRef.current.slice(0, snakeRef.current.length - 1);
      const hitSelf = bodyToCheck.some((s) => s.x === head.x && s.y === head.y);

      if (hitSelf) {
        burst(head.x, head.y, "#B81D0C", 24);
        endGame();
        return;
      }

      // Flash exit & entry portal edges on wrap-around
      if (wrappedEdgeExit && wrappedEdgeEntry) {
        const exitPrev = snakeRef.current[0];
        portalFlashesRef.current.push(
          { x: exitPrev.x, y: exitPrev.y, edge: wrappedEdgeExit, life: 1 },
          { x: head.x, y: head.y, edge: wrappedEdgeEntry, life: 1 }
        );
        burst(exitPrev.x, exitPrev.y, "#B81D0C", 6);
        burst(head.x, head.y, "#B81D0C", 6);
      }

      snakeRef.current.unshift(head);

      if (eatingPrimary) {
        soundEngine.playGameSfx("eat");
        scoreRef.current += 10;
        eatenCountRef.current += 1;
        setScore(scoreRef.current);
        setLevel(1 + Math.floor(scoreRef.current / 60));
        burst(head.x, head.y, "#B81D0C", 16);
        popupsRef.current.push({ x: head.x, y: head.y - 0.3, text: "+10", color: "#F4F2EC", life: 1 });
        foodRef.current = spawnEmptyCell(snakeRef.current, bonusRef.current);

        // Spawn a timed golden bonus orb every 4 primary pickups
        if (!bonusRef.current && eatenCountRef.current % 4 === 0) {
          const bPt = spawnEmptyCell(snakeRef.current, foodRef.current);
          bonusRef.current = {
            x: bPt.x,
            y: bPt.y,
            spawnedAt: now,
            durationMs: 6500,
          };
        }
      } else if (eatingBonus) {
        soundEngine.playGameSfx("combo");
        scoreRef.current += 30;
        setScore(scoreRef.current);
        setLevel(1 + Math.floor(scoreRef.current / 60));
        burst(head.x, head.y, "#9A835B", 22);
        popupsRef.current.push({ x: head.x, y: head.y - 0.3, text: "+30", color: "#9A835B", life: 1 });
        bonusRef.current = null;
      } else {
        snakeRef.current.pop();
      }
    };

    const loop = (now: number) => {
      const tickMs = getTickMs();
      if (phaseRef.current === "PLAYING") {
        let elapsed = now - lastStepRef.current;
        if (elapsed >= tickMs) {
          // Guard against huge tab-switch gaps
          if (elapsed > tickMs * 3) lastStepRef.current = now - tickMs;
          else lastStepRef.current += tickMs;
          stepSimulation(now);
          elapsed = now - lastStepRef.current;
        }
        const alpha = Math.max(0, Math.min(1, elapsed / tickMs));
        drawScene(now, alpha);
      } else {
        drawScene(now, 1);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", recalcSize);
    };
  }, [burst, spawnEmptyCell, grid]);

  const fmt = (n: number) => String(n).padStart(2, "0");
  const monumentRow = Array.from({ length: 6 }, (_, i) =>
    AGENCY_CONFIG.monumentTickerItems[i % AGENCY_CONFIG.monumentTickerItems.length]
  );

  return (
    <section
      id="arcade"
      data-polarity-surface
      className="relative overflow-hidden border-b border-[var(--border)] bg-[#000000]"
    >
      {/* Monumental Condensed Marquee */}
      <div className="group relative overflow-hidden border-b border-[#B81D0C] bg-[var(--bg-void)] py-4 md:py-6">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-marquee-monument pause-on-hover flex shrink-0 items-center gap-12 pr-12">
            {monumentRow.map((item, idx) => (
              <span
                key={`s1-${idx}`}
                className="font-condensed font-bold uppercase leading-[0.86] tracking-[-0.02em] transition-colors duration-300 hover:text-[#B81D0C]"
                style={{
                  fontSize: "clamp(4.6rem, 13.5vw, 12.5rem)",
                  color: inverted ? "#D5CFC0" : "#23281A",
                }}
              >
                {item}
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="animate-marquee-monument pause-on-hover flex shrink-0 items-center gap-12 pr-12"
          >
            {monumentRow.map((item, idx) => (
              <span
                key={`s2-${idx}`}
                className="font-condensed font-bold uppercase leading-[0.86] tracking-[-0.02em]"
                style={{
                  fontSize: "clamp(4.6rem, 13.5vw, 12.5rem)",
                  color: inverted ? "#D5CFC0" : "#23281A",
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed logical grid container constrained cleanly across all zoom levels */}
      <div className="mx-auto w-full max-w-[1400px] bg-[#000000]">
        <div
          ref={wrapRef}
          className="relative w-full"
          style={{ aspectRatio: `${grid.cols} / ${grid.rows}` }}
        >
          <canvas
            ref={canvasRef}
            className="block h-full w-full"
            aria-label="Playable DUIBITS Snake grid with portal wrap-around walls"
          />

          {/* Minimal top-right HUD strip */}
          <div className="pointer-events-auto absolute right-3 top-2.5 z-20 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A835B] sm:right-5 sm:top-3">
            <span className="text-[#F4F2EC]">DUIBITS RUN</span>
            <span className="text-[#3B442F]">|</span>
            <span>
              SCORE <strong className="text-[#B81D0C]">{fmt(score)}</strong>
            </span>
            <span className="text-[#3B442F]">|</span>
            <span>
              BEST <strong className="text-[#F4F2EC]">{fmt(best)}</strong>
            </span>
            <span className="text-[#3B442F]">|</span>
            <span>LVL {fmt(level)}</span>
            <span className="text-[#3B442F]">|</span>
            <button
              type="button"
              onClick={phase === "IDLE" || phase === "OVER" ? startGame : togglePause}
              className="text-[#B81D0C] hover:text-[#F4F2EC]"
            >
              {phase === "IDLE"
                ? "START"
                : phase === "OVER"
                  ? "RETRY"
                  : phase === "PAUSED"
                    ? "RESUME"
                    : "PAUSE"}
            </button>
          </div>

          {phase !== "PLAYING" ? (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/52 px-4 text-center">
              <button
                type="button"
                onClick={phase === "PAUSED" ? togglePause : startGame}
                className="tactile-btn border border-[#B81D0C] bg-black/80 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F4F2EC] hover:bg-[#B81D0C]"
              >
                {phase === "IDLE"
                  ? "PLAY SNAKE →"
                  : phase === "PAUSED"
                    ? "RESUME [SPACE]"
                    : `SCORE ${fmt(score)} · PLAY AGAIN →`}
              </button>
              <p className="mt-2 font-vintage text-[10px] uppercase tracking-[0.16em] text-[#615E42]">
                PORTAL WALLS · WASD / ARROWS · SPACE PAUSE / RESTART
              </p>
            </div>
          ) : null}

          <div className="pointer-events-auto absolute bottom-2 right-3 z-20 flex items-center gap-2 sm:hidden">
            {(
              [
                { dir: "LEFT" as Direction, icon: ArrowLeft, label: "Left" },
                { dir: "UP" as Direction, icon: ArrowUp, label: "Up" },
                { dir: "DOWN" as Direction, icon: ArrowDown, label: "Down" },
                { dir: "RIGHT" as Direction, icon: ArrowRight, label: "Right" },
              ]
            ).map(({ dir, icon: Icon, label }) => (
              <button
                key={dir}
                type="button"
                aria-label={label}
                onClick={() => {
                  soundEngine.playTick();
                  if (phase === "IDLE" || phase === "OVER") startGame();
                  queueDirection(dir);
                }}
                className="p-2 text-[#9A835B] active:text-[#B81D0C]"
              >
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
