"use client";

import React, { useEffect, useRef } from "react";
import { AGENCY_CONFIG, type TeamMember } from "@/data/agency-config";
import { usePolarity } from "@/components/theme-polarity";
import { soundEngine } from "@/lib/sound-engine";

interface Particle {
  hx: number;
  hy: number;
  hz: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  phase: number;
}

function PhotoParticlePortrait({ photoUrl }: { photoUrl: string }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -999, y: -999, nx: 0, ny: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let rafId = 0;
    let inView = true;
    let disposed = false;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = photoUrl;

    const buildParticlesFromImage = (w: number, h: number) => {
      const sw = 180;
      const sh = 220;
      const off = document.createElement("canvas");
      off.width = sw;
      off.height = sh;
      const octx = off.getContext("2d");
      if (!octx) return;

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      octx.drawImage(img, iw * 0.3, 0, iw * 0.44, ih * 0.96, 0, 0, sw, sh);
      const data = octx.getImageData(0, 0, sw, sh).data;

      const lum = new Float32Array(sw * sh);
      for (let i = 0; i < sw * sh; i++) {
        lum[i] = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255;
      }

      const out: Particle[] = [];
      const padX = w * 0.05;
      const padY = h * 0.04;
      const drawW = w - padX * 2;
      const drawH = h - padY * 2;

      for (let y = 2; y < sh - 2; y += 2) {
        for (let x = 2; x < sw - 2; x += 2) {
          const nx = x / sw;
          const ny = y / sh;

          const dxH = (nx - 0.5) / 0.39;
          const dyH = (ny - 0.44) / 0.46;
          const headDist = Math.sqrt(dxH * dxH + dyH * dyH);
          const dxS = (nx - 0.5) / 0.49;
          const dyS = (ny - 0.88) / 0.28;
          const shDist = Math.sqrt(dxS * dxS + dyS * dyS);

          const maskVal = Math.min(headDist, shDist);
          if (maskVal > 1.04) continue;
          const maskWeight = maskVal < 0.72 ? 1 : Math.max(0, 1 - (maskVal - 0.72) / 0.32);

          const idx = y * sw + x;
          const l = lum[idx];
          const gx =
            -lum[(y - 1) * sw + (x - 1)] +
            lum[(y - 1) * sw + (x + 1)] -
            2 * lum[y * sw + (x - 1)] +
            2 * lum[y * sw + (x + 1)] -
            lum[(y + 1) * sw + (x - 1)] +
            lum[(y + 1) * sw + (x + 1)];
          const gy =
            -lum[(y - 1) * sw + (x - 1)] -
            2 * lum[(y - 1) * sw + x] -
            lum[(y - 1) * sw + (x + 1)] +
            lum[(y + 1) * sw + (x - 1)] +
            2 * lum[(y + 1) * sw + x] +
            lum[(y + 1) * sw + (x + 1)];
          const edge = Math.min(1, Math.sqrt(gx * gx + gy * gy) * 1.45);

          const isSkin = ny > 0.28 && ny < 0.72 && Math.abs(nx - 0.5) < 0.28;
          const density = isSkin
            ? edge * 0.75 + l * 0.65
            : edge * 0.95 + (1 - Math.abs(l - 0.14)) * 0.28;
          const prob = density * maskWeight;
          if (prob < 0.24 || Math.random() > Math.min(1, prob * 1.15)) continue;

          let color = "#B81D0C";
          let size = 1.15;
          let alpha = Math.min(1, 0.35 + prob * 0.72);
          if (edge > 0.42 && isSkin) {
            color = l > 0.42 ? "#F4F2EC" : "#FF3B1F";
            size = 1.45;
            alpha = 0.92;
          } else if (l > 0.46 && isSkin) {
            color = "#9A835B";
            size = 1.3;
          } else if (edge > 0.25) {
            color = "#FF3B1F";
            size = 1.2;
          } else if (l < 0.18) {
            color = "#741E0F";
            alpha *= 0.65;
          }

          const px = padX + nx * drawW + (Math.random() - 0.5) * 1.4;
          const py = padY + ny * drawH + (Math.random() - 0.5) * 1.4;
          out.push({
            hx: px,
            hy: py,
            hz: (isSkin ? l * 1.4 : edge * 0.7) * 12,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
            size,
            color,
            alpha,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      particles =
        out.length > 9000
          ? out.filter((_, i) => i % Math.ceil(out.length / 8200) === 0)
          : out;
    };

    const resize = () => {
      const w = wrap.clientWidth || 320;
      const h = wrap.clientHeight || 420;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (img.complete && img.naturalWidth > 0) buildParticlesFromImage(w, h);
    };

    img.onload = () => {
      if (!disposed) resize();
    };
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);
    window.addEventListener("resize", resize);

    let t = 0;
    const render = () => {
      if (disposed) return;
      if (inView) {
        t += 0.016;
        const w = wrap.clientWidth || 320;
        const h = wrap.clientHeight || 420;
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, w, h);

        const { x: mx, y: my, nx: pnx, ny: pny } = pointerRef.current;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const tx = p.hx + pnx * p.hz + Math.sin(t + p.phase) * 0.5;
          const ty = p.hy + pny * p.hz + Math.cos(t * 0.8 + p.phase) * 0.4;
          const dx = p.x - mx;
          const dy = p.y - my;
          const distSq = dx * dx + dy * dy;
          if (distSq < 3600 && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((60 - dist) / 60) * 5.2;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
          p.vx += (tx - p.x) * 0.085;
          p.vy += (ty - p.y) * 0.085;
          p.vx *= 0.78;
          p.vy *= 0.78;
          p.x += p.vx;
          p.y += p.vy;
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
        ctx.globalAlpha = 1;
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [photoUrl]);

  return (
    <div
      ref={wrapRef}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        pointerRef.current = { x, y, nx: (x / r.width - 0.5) * 2, ny: (y / r.height - 0.5) * 2 };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: -999, y: -999, nx: 0, ny: 0 };
      }}
      className="relative h-full w-full cursor-crosshair"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}

function ProceduralBustPortrait() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoveredRef = useRef(false);
  const pointerRef = useRef({ nx: 0, ny: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dots: { x: number; y: number; z: number; size: number; color: string; alpha: number; orbit?: number; speed?: number }[] = [];

    for (let i = 0; i < 1500; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.62;
      const r = 0.62 + (Math.random() - 0.5) * 0.05;
      const x = r * Math.sin(phi) * Math.cos(theta) * 0.92;
      const y = -r * Math.cos(phi) - 0.12;
      const z = r * Math.sin(phi) * Math.sin(theta);
      if (z > 0.25 && y > -0.45 && y < 0.15 && Math.abs(x) < 0.34 && Math.random() < 0.9) continue;
      dots.push({
        x, y, z,
        size: z > 0 ? 1.5 : 1.05,
        color: i % 9 === 0 ? "#9A835B" : i % 3 === 0 ? "#FF3B1F" : "#B81D0C",
        alpha: z > 0 ? 0.88 : 0.35,
      });
    }

    for (let i = 0; i < 1400; i++) {
      const t = Math.random();
      const theta = (Math.random() - 0.5) * Math.PI * 2;
      const y = 0.2 + t * 0.85;
      const rad = 0.42 + t * 0.72 + Math.sin(theta * 3) * 0.06;
      const x = Math.cos(theta) * rad * 1.1;
      const z = Math.sin(theta) * rad * 0.58;
      dots.push({
        x, y, z,
        size: 1.25,
        color: i % 10 === 0 ? "#9A835B" : i % 2 === 0 ? "#B81D0C" : "#741E0F",
        alpha: z > 0 ? 0.72 : 0.28,
      });
    }

    for (let i = 0; i < 180; i++) {
      dots.push({
        x: (Math.random() - 0.5) * 0.46,
        y: -0.18 + (Math.random() - 0.5) * 0.04,
        z: 0.46,
        size: 1.65,
        color: i % 3 === 0 ? "#F4F2EC" : "#FF3B1F",
        alpha: 0.95,
      });
    }

    for (let i = 0; i < 240; i++) {
      dots.push({
        x: 0,
        y: (Math.random() - 0.5) * 1.9,
        z: 0,
        size: 1.15 + Math.random(),
        color: i % 4 === 0 ? "#9A835B" : "#B81D0C",
        alpha: 0.55,
        orbit: 0.85 + Math.random() * 0.55,
        speed: (Math.random() > 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.55),
      });
    }

    let rafId = 0;
    let inView = true;
    let disposed = false;

    const resize = () => {
      const w = wrap.clientWidth || 320;
      const h = wrap.clientHeight || 420;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);
    window.addEventListener("resize", resize);

    let t = 0;
    const render = () => {
      if (disposed) return;
      if (inView) {
        t += 0.016;
        const w = wrap.clientWidth || 320;
        const h = wrap.clientHeight || 420;
        const cx = w / 2;
        const cy = h * 0.54;
        const scale = Math.min(w, h) * 0.48;
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, w, h);

        const rotY = Math.sin(t * 0.42) * 0.35 + pointerRef.current.nx * 0.55;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const glitch =
          hoveredRef.current && Math.random() > 0.88 ? (Math.random() - 0.5) * 18 : 0;

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          let px = d.x;
          let py = d.y;
          let pz = d.z;
          if (d.orbit && d.speed) {
            const a = t * d.speed + i * 0.4;
            px = Math.cos(a) * d.orbit;
            pz = Math.sin(a) * d.orbit;
          }
          const rx = px * cosY - pz * sinY;
          const rz = px * sinY + pz * cosY;
          const persp = 2.6 / (2.6 - rz);
          const sx = cx + rx * scale * persp + (Math.abs(py - 0.1) < 0.25 ? glitch : 0);
          const sy = cy + py * scale * persp;
          ctx.globalAlpha = d.alpha * (0.65 + rz * 0.35);
          ctx.fillStyle = d.color;
          ctx.fillRect(sx, sy, d.size, d.size);
        }
        ctx.globalAlpha = 1;
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
        pointerRef.current = { nx: 0, ny: 0 };
      }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          nx: (e.clientX - r.left) / r.width - 0.5,
          ny: (e.clientY - r.top) / r.height - 0.5,
        };
      }}
      className="relative h-full w-full cursor-crosshair"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}

function TeamOpenColumn({ member, index }: { member: TeamMember; index: number }) {
  const { openBrief } = usePolarity();

  return (
    <div
      className={`flex flex-col py-8 lg:py-0 ${
        index < 2 ? "border-b border-[var(--border)] lg:border-b-0 lg:border-r lg:pr-8" : ""
      } ${index > 0 ? "lg:pl-8" : ""}`}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B81D0C]">
        {member.code} — {member.role}
      </p>
      <h3 className="mt-2 font-condensed text-3xl font-bold uppercase tracking-[0.01em] text-[var(--ink)] md:text-4xl">
        {member.isOpenRole ? (
          <>
            [SEARCHING…
            <span className="animate-cursor-blink text-[#B81D0C]">_</span>]
          </>
        ) : (
          member.name
        )}
      </h3>
      <p className="mt-2 max-w-sm font-mono text-[10px] leading-relaxed text-[var(--muted)]">
        {member.bio}
      </p>

      <div className="relative mt-6 h-[380px] overflow-hidden bg-[#000000] sm:h-[440px]">
        <div className="bg-grid-crimson pointer-events-none absolute inset-0 z-10 opacity-35" />
        <div
          aria-hidden="true"
          className="animate-scan-laser pointer-events-none absolute inset-x-0 top-0 z-20 h-16"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(184,29,12,0.22) 72%, rgba(184,29,12,0.88) 100%)",
          }}
        />

        {member.portraitMode === "photo-particle" && member.photoUrl ? (
          <PhotoParticlePortrait photoUrl={member.photoUrl} />
        ) : member.portraitMode === "procedural-bust" ? (
          <ProceduralBustPortrait />
        ) : (
          <div className="relative z-20 flex h-full flex-col items-center justify-center p-6 text-center">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9A835B]">
              {member.status}
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTick(1.1);
                openBrief(["FULL WEBSITE"]);
              }}
              className="tactile-btn border border-[#B81D0C] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F2EC] hover:bg-[#B81D0C]"
            >
              SEARCHING FOR NEXT MAKER
            </button>
          </div>
        )}

        <span className="pointer-events-none absolute bottom-2 left-2 z-20 font-mono text-[8px] uppercase tracking-[0.18em] text-[#B81D0C]">
          {member.scanLabel}
        </span>
      </div>

      <div className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3 font-mono text-[9px] uppercase tracking-[0.16em]">
        <div className="flex justify-between gap-4">
          <span className="text-[var(--muted-olive)]">SIGNAL</span>
          <span className="text-right text-[var(--ink)]">{member.signal}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-[var(--muted-olive)]">OUTPUT</span>
          <span className="text-right text-[var(--highlight)]">{member.output}</span>
        </div>
      </div>
    </div>
  );
}

export function TeamSection() {
  return (
    <section
      id="team"
      data-polarity-surface
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-void)] py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-[1600px] px-4 md:px-8 lg:pr-24">
        <span
          aria-hidden="true"
          className="section-watermark pointer-events-none absolute -top-6 right-4 text-[clamp(6rem,18vw,15rem)] lg:right-20"
        >
          TEAM
        </span>

        <div className="relative z-10 grid grid-cols-1 gap-4 pt-12 lg:grid-cols-3 lg:gap-0 lg:pt-20">
          {AGENCY_CONFIG.team.map((member, i) => (
            <TeamOpenColumn key={member.id} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
