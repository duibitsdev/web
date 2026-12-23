"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { usePolarity } from "@/components/theme-polarity";
import { scrollToSection } from "@/components/smooth-scroll";
import { soundEngine } from "@/lib/sound-engine";

interface InteractivePropMeta {
  id: string;
  label: string;
  action: "work" | "services" | "arcade" | "brief";
}

/**
 * Procedural 1024x1024 dark walnut/charcoal wood-grain plank PBR textures.
 */
function createWoodPbrTextures() {
  const size = 1024;
  const colorC = document.createElement("canvas");
  const bumpC = document.createElement("canvas");
  const roughC = document.createElement("canvas");
  colorC.width = bumpC.width = roughC.width = size;
  colorC.height = bumpC.height = roughC.height = size;

  const cCtx = colorC.getContext("2d")!;
  const bCtx = bumpC.getContext("2d")!;
  const rCtx = roughC.getContext("2d")!;

  cCtx.fillStyle = "#16120E";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#c4c4c4";
  rCtx.fillRect(0, 0, size, size);

  const plankCount = 8;
  const plankH = size / plankCount;

  for (let p = 0; p < plankCount; p++) {
    const py = p * plankH;
    const tone = (Math.sin(p * 2.7 + 0.5) * 0.5 + 0.5) * 18;
    const r = 24 + tone;
    const g = 18 + tone * 0.72;
    const b = 13 + tone * 0.52;
    cCtx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    cCtx.fillRect(0, py, size, plankH - 4);

    // Subtle plank roughness variation (dark walnut satin vs matte)
    const rv = 138 + ((p * 37) % 68);
    rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rCtx.fillRect(0, py, size, plankH - 4);

    // Rich organic walnut fibers
    for (let f = 0; f < 80; f++) {
      const fy = py + (f / 80) * (plankH - 5);
      const amp = 1.6 + (f % 6) * 0.85;
      const freq = 0.007 + (f % 5) * 0.0028;
      const isDark = f % 3 === 0;
      cCtx.strokeStyle = isDark
        ? "rgba(6,4,3,0.52)"
        : f % 5 === 0
          ? "rgba(88,65,42,0.22)"
          : "rgba(52,38,26,0.2)";
      cCtx.lineWidth = isDark ? 1.5 : 0.9;
      bCtx.strokeStyle = isDark ? "rgba(35,35,35,0.48)" : "rgba(185,185,185,0.22)";
      bCtx.lineWidth = 1;
      cCtx.beginPath();
      bCtx.beginPath();
      for (let x = 0; x <= size; x += 20) {
        const y = fy + Math.sin(x * freq + p * 4.1 + f * 0.45) * amp;
        if (x === 0) {
          cCtx.moveTo(x, y);
          bCtx.moveTo(x, y);
        } else {
          cCtx.lineTo(x, y);
          bCtx.lineTo(x, y);
        }
      }
      cCtx.stroke();
      bCtx.stroke();
    }

    // Organic wood knots
    const knotCount = p % 2 === 0 ? 2 : 1;
    for (let k = 0; k < knotCount; k++) {
      const kx = 140 + ((p * 273 + k * 410) % (size - 280));
      const ky = py + 24 + ((p * 19 + k * 37) % (plankH - 48));
      const krx = 18 + ((p + k * 7) % 16);
      const kry = 7 + ((p + k * 3) % 6);
      for (let ring = 4; ring >= 1; ring--) {
        cCtx.strokeStyle = `rgba(10,7,5,${0.25 + (4 - ring) * 0.14})`;
        cCtx.lineWidth = 1.6;
        cCtx.beginPath();
        cCtx.ellipse(kx, ky, (krx * ring) / 2.2, (kry * ring) / 2.2, 0.08, 0, Math.PI * 2);
        cCtx.stroke();
        bCtx.strokeStyle = "rgba(42,42,42,0.5)";
        bCtx.beginPath();
        bCtx.ellipse(kx, ky, (krx * ring) / 2.2, (kry * ring) / 2.2, 0.08, 0, Math.PI * 2);
        bCtx.stroke();
      }
    }

    // Plank bevel seam (top highlight + deep groove)
    cCtx.fillStyle = "rgba(110,88,64,0.14)";
    cCtx.fillRect(0, py, size, 2);
    cCtx.fillStyle = "#060504";
    cCtx.fillRect(0, py + plankH - 4, size, 4);
    bCtx.fillStyle = "#c8c8c8";
    bCtx.fillRect(0, py, size, 2);
    bCtx.fillStyle = "#101010";
    bCtx.fillRect(0, py + plankH - 4, size, 4);
    rCtx.fillStyle = "#f4f4f4";
    rCtx.fillRect(0, py + plankH - 4, size, 4);
  }

  // Subtle coffee-ring stain mark on the right-front edge
  const cx = 690;
  const cy = 665;
  cCtx.strokeStyle = "rgba(46,28,16,0.42)";
  cCtx.lineWidth = 5;
  cCtx.beginPath();
  cCtx.arc(cx, cy, 42, 0, Math.PI * 2);
  cCtx.stroke();
  cCtx.strokeStyle = "rgba(22,12,6,0.28)";
  cCtx.lineWidth = 2;
  cCtx.beginPath();
  cCtx.arc(cx + 2, cy - 1, 39, 0.2, Math.PI * 1.6);
  cCtx.stroke();
  // Coffee ring is slightly glossier
  rCtx.strokeStyle = "rgba(70,70,70,0.65)";
  rCtx.lineWidth = 6;
  rCtx.beginPath();
  rCtx.arc(cx, cy, 42, 0, Math.PI * 2);
  rCtx.stroke();

  // Realistic surface scratches & edge scuffs
  for (let i = 0; i < 620; i++) {
    const sx = Math.random() * size;
    const sy = Math.random() * size;
    const len = 8 + Math.random() * 88;
    const ang = (Math.random() - 0.5) * 0.55;
    cCtx.strokeStyle = i % 3 === 0 ? "rgba(138,108,76,0.14)" : "rgba(4,3,2,0.34)";
    cCtx.lineWidth = 0.6 + Math.random() * 0.9;
    cCtx.beginPath();
    cCtx.moveTo(sx, sy);
    cCtx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
    cCtx.stroke();

    bCtx.strokeStyle = "rgba(30,30,30,0.45)";
    bCtx.beginPath();
    bCtx.moveTo(sx, sy);
    bCtx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
    bCtx.stroke();
  }

  // Worn satin specular pool in center
  const wear = rCtx.createRadialGradient(size * 0.5, size * 0.54, 40, size * 0.5, size * 0.54, 440);
  wear.addColorStop(0, "rgba(72,72,72,0.65)");
  wear.addColorStop(1, "rgba(180,180,180,0)");
  rCtx.fillStyle = wear;
  rCtx.fillRect(0, 0, size, size);

  const map = new THREE.CanvasTexture(colorC);
  const bumpMap = new THREE.CanvasTexture(bumpC);
  const roughnessMap = new THREE.CanvasTexture(roughC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = bumpMap.anisotropy = roughnessMap.anisotropy = 4;
  return { map, bumpMap, roughnessMap };
}

/** Procedural weathered concrete back wall: plaster noise, stains, and hairline cracks */
function createConcreteTextures() {
  const size = 512;
  const c = document.createElement("canvas");
  const b = document.createElement("canvas");
  c.width = b.width = size;
  c.height = b.height = size;
  const cCtx = c.getContext("2d")!;
  const bCtx = b.getContext("2d")!;

  cCtx.fillStyle = "#1B1E17";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  // Layered plaster patches
  for (let i = 0; i < 1100; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const rad = 5 + Math.random() * 44;
    const light = Math.random() > 0.48;
    cCtx.fillStyle = light ? "rgba(56,60,46,0.13)" : "rgba(6,7,5,0.22)";
    cCtx.beginPath();
    cCtx.arc(x, y, rad, 0, Math.PI * 2);
    cCtx.fill();

    bCtx.fillStyle = light ? "rgba(190,190,190,0.18)" : "rgba(38,38,38,0.2)";
    bCtx.beginPath();
    bCtx.arc(x, y, rad, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Water-stain vertical streaks
  for (let s = 0; s < 22; s++) {
    const sx = Math.random() * size;
    const w = 6 + Math.random() * 22;
    const g = cCtx.createLinearGradient(0, 0, 0, size);
    g.addColorStop(0, "rgba(0,0,0,0.48)");
    g.addColorStop(0.45, "rgba(18,14,9,0.22)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    cCtx.fillStyle = g;
    cCtx.fillRect(sx, 0, w, size);
  }

  // Branching hairline cracks
  for (let cr = 0; cr < 7; cr++) {
    let cx = Math.random() * size;
    let cy = Math.random() * (size * 0.6);
    cCtx.strokeStyle = "rgba(4,4,3,0.65)";
    bCtx.strokeStyle = "rgba(10,10,10,0.9)";
    cCtx.lineWidth = 1.2;
    bCtx.lineWidth = 2;
    cCtx.beginPath();
    bCtx.beginPath();
    cCtx.moveTo(cx, cy);
    bCtx.moveTo(cx, cy);
    for (let step = 0; step < 10; step++) {
      cx += (Math.random() - 0.5) * 32;
      cy += 12 + Math.random() * 22;
      cCtx.lineTo(cx, cy);
      bCtx.lineTo(cx, cy);
    }
    cCtx.stroke();
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  const bumpMap = new THREE.CanvasTexture(b);
  map.wrapS = map.wrapT = bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);
  bumpMap.repeat.set(3, 2);
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

/** Fine brushed-anodized metal texture with subtle edge-wear scuffing */
function createBrushedMetalTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#1E201C";
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y++) {
    const alpha = 0.04 + Math.random() * 0.08;
    ctx.fillStyle = y % 2 === 0 ? `rgba(240,228,210,${alpha})` : `rgba(0,0,0,${alpha * 1.5})`;
    ctx.fillRect(0, y, 512, 1);
  }
  // Edge wear scuff border
  ctx.strokeStyle = "rgba(154,131,91,0.18)";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 504);
  for (let i = 0; i < 180; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = "rgba(195,185,168,0.08)";
    ctx.fillRect(x, y, 6 + Math.random() * 24, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Fibrous dark leather/cardboard dossier cover with imperfect stamped crimson seal */
function createDossierTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#2B2117";
  ctx.fillRect(0, 0, 512, 512);

  // Fibrous paper/cardboard grain
  for (let i = 0; i < 4200; i++) {
    ctx.fillStyle = i % 3 === 0 ? "rgba(12,8,4,0.32)" : "rgba(105,82,58,0.14)";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 3, 1);
  }
  // Worn border crease
  ctx.strokeStyle = "rgba(154,131,91,0.52)";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(42, 42, 428, 428);

  ctx.fillStyle = "#9A835B";
  ctx.font = "bold 28px monospace";
  ctx.fillText("DOSSIER // 01", 72, 128);
  ctx.fillStyle = "rgba(244,242,236,0.78)";
  ctx.font = "18px monospace";
  ctx.fillText("SELECTED WORK", 72, 166);
  ctx.fillStyle = "rgba(154,131,91,0.45)";
  ctx.fillRect(72, 190, 260, 2);

  // Stamped crimson seal with subtle ink imperfections
  ctx.save();
  ctx.translate(352, 355);
  ctx.rotate(-0.14);
  ctx.strokeStyle = "#B81D0C";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(184,29,12,0.18)";
  ctx.fill();
  ctx.fillStyle = "#B81D0C";
  ctx.font = "bold 19px monospace";
  ctx.textAlign = "center";
  ctx.fillText("DUIBITS", 0, -2);
  ctx.font = "12px monospace";
  ctx.fillText("VERIFIED", 0, 18);
  // Ink dropout specks over seal
  for (let s = 0; s < 55; s++) {
    ctx.fillStyle = "rgba(43,33,23,0.55)";
    ctx.fillRect((Math.random() - 0.5) * 120, (Math.random() - 0.5) * 120, 3, 2);
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Tactile metallic cassette label texture */
function createCassetteLabelTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 160;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#181A15";
  ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = "#D9D2C0";
  ctx.fillRect(18, 18, 220, 64);
  ctx.fillStyle = "#B81D0C";
  ctx.fillRect(18, 18, 220, 16);
  ctx.fillStyle = "#000000";
  ctx.font = "bold 15px monospace";
  ctx.fillText("DUIBITS TAPE 03", 28, 56);
  ctx.font = "10px monospace";
  ctx.fillText("SIDE A // SNAKE_RUN", 28, 72);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Live warm phosphor CRT monitor texture (`DUIBITS OS`) w/ glass reflection & curved vignette */
function paintCrtScreen(ctx: CanvasRenderingContext2D, t: number) {
  const w = 360;
  const h = 252;
  ctx.fillStyle = "#0A0603";
  ctx.fillRect(0, 0, w, h);

  const g = ctx.createRadialGradient(w * 0.45, h * 0.48, 12, w * 0.5, h * 0.5, 200);
  g.addColorStop(0, "rgba(217,138,78,0.24)");
  g.addColorStop(0.55, "rgba(184,29,12,0.12)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#D98A4E";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(12, 12, w - 24, h - 24);

  ctx.fillStyle = "#D98A4E";
  ctx.font = "bold 26px monospace";
  ctx.fillText("DUIBITS OS", 30, 56);

  ctx.fillStyle = "#9A835B";
  ctx.font = "12px monospace";
  ctx.fillText("SYS.REV 03 · DHAKA NODE", 30, 78);

  ctx.fillStyle = "#B81D0C";
  ctx.font = "15px monospace";
  ctx.fillText("> MOUNT /WORKS", 30, 118);
  ctx.fillStyle = "#F4F2EC";
  ctx.fillText("> SNAKE_RUN.EXE", 30, 144);
  ctx.fillStyle = "#9A835B";
  ctx.fillText("> CLICK CRT TO PLAY", 30, 170);

  ctx.fillStyle = "#F4F2EC";
  ctx.fillText("> READY", 30, 208);
  if (Math.sin(t * 5.0) > -0.15) {
    ctx.fillStyle = "#D98A4E";
    ctx.fillRect(102, 193, 12, 18);
  }

  const sweepY = ((t * 46) % h) | 0;
  ctx.fillStyle = "rgba(217,138,78,0.16)";
  ctx.fillRect(0, sweepY, w, 5);

  // Diagonal glass reflection
  const sheen = ctx.createLinearGradient(0, 0, w * 0.72, h * 0.52);
  sheen.addColorStop(0, "rgba(255,244,225,0.11)");
  sheen.addColorStop(0.45, "rgba(255,244,225,0.03)");
  sheen.addColorStop(1, "rgba(255,244,225,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Curved edge CRT vignette
  const vig = ctx.createRadialGradient(w / 2, h / 2, 95, w / 2, h / 2, 220);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.72)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(0,0,0,0.28)";
  for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1.2);
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, "rgba(0,0,0,0.88)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.4)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function HeroSection() {
  const { inverted, openBrief } = usePolarity();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ nx: 0, ny: 0 });
  const invertedRef = useRef(inverted);
  invertedRef.current = inverted;

  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x10130d, 0.082);
    scene.background = new THREE.Color(0x0c0e09);

    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 45);
    const baseCamPos = new THREE.Vector3(0.0, 2.55, 5.85);
    camera.position.copy(baseCamPos);
    camera.lookAt(0, 0.62, -0.35);

    const interactiveTargets: {
      obj: THREE.Object3D;
      meta: InteractivePropMeta;
      rimHighlight: THREE.LineBasicMaterial;
      baseOpacity: number;
    }[] = [];

    const wood = createWoodPbrTextures();
    const concrete = createConcreteTextures();
    const metalTex = createBrushedMetalTexture();
    const dossierTex = createDossierTexture();
    const cassetteTex = createCassetteLabelTexture();
    const shadowTex = createContactShadowTexture();

    const addContactShadow = (x: number, z: number, sx: number, sz: number, opacity = 0.78) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(sx, sz),
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          opacity,
          depthWrite: false,
        })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.004, z);
      scene.add(m);
    };

    // ─── CONCRETE BACKROOM WALL (Stronger bumpScale) ─────────────
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 9),
      new THREE.MeshStandardMaterial({
        map: concrete.map,
        bumpMap: concrete.bumpMap,
        bumpScale: 0.11,
        roughness: 0.94,
        metalness: 0.05,
      })
    );
    backWall.position.set(0, 2.8, -3.2);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const sideWallMat = new THREE.MeshStandardMaterial({ color: 0x0e100b, roughness: 0.95 });
    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), sideWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-6.4, 2.8, 0);
    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), sideWallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(6.4, 2.8, 0);
    scene.add(leftWall, rightWall);

    // Industrial shelf silhouette & boxes
    const shelfMat = new THREE.MeshStandardMaterial({ color: 0x1a1d16, roughness: 0.6, metalness: 0.6 });
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.09, 0.68), shelfMat);
    shelf.position.set(-0.2, 2.38, -2.84);
    shelf.castShadow = true;
    shelf.receiveShadow = true;
    scene.add(shelf);
    [-2.5, 2.1].forEach((bx) => {
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.62), shelfMat);
      br.position.set(bx, 2.15, -2.86);
      scene.add(br);
    });
    [
      { x: -2.2, w: 0.72, h: 0.54, d: 0.48, c: 0x262018 },
      { x: -1.35, w: 0.6, h: 0.42, d: 0.46, c: 0x1b1e16 },
      { x: 1.55, w: 0.5, h: 0.62, d: 0.42, c: 0x2a1a14 },
    ].forEach((b) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(b.w, b.h, b.d),
        new THREE.MeshStandardMaterial({ color: b.c, roughness: 0.88 })
      );
      m.position.set(b.x, 2.42 + b.h / 2, -2.82);
      m.castShadow = true;
      scene.add(m);
    });

    // ─── WEATHERED DARK WALNUT WOOD DESK ─────────────────────────
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(10.6, 0.4, 5.2),
      new THREE.MeshStandardMaterial({
        map: wood.map,
        bumpMap: wood.bumpMap,
        bumpScale: 0.032,
        roughnessMap: wood.roughnessMap,
        roughness: 0.74,
        metalness: 0.08,
      })
    );
    desk.position.set(0, -0.2, 0);
    desk.receiveShadow = true;
    scene.add(desk);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(10.62, 0.06, 0.06),
      new THREE.MeshStandardMaterial({ map: metalTex, color: 0x2c2f27, metalness: 0.78, roughness: 0.36 })
    );
    trim.position.set(0, -0.02, 2.61);
    scene.add(trim);

    // ─── OVERHEAD INDUSTRIAL SODIUM-VAPOR LAMP ───────────────────
    const lampMetal = new THREE.MeshStandardMaterial({
      map: metalTex,
      color: 0x262822,
      metalness: 0.8,
      roughness: 0.36,
      side: THREE.DoubleSide,
    });
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.48, 18, 1, true), lampMetal);
    lampShade.position.set(-0.35, 3.05, -0.05);
    lampShade.rotation.z = -0.14;
    const lampRim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.022, 8, 24), lampMetal);
    lampRim.rotation.x = Math.PI / 2;
    lampRim.rotation.y = 0.14;
    lampRim.position.set(-0.38, 2.81, -0.05);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xf4c089 })
    );
    bulb.position.set(-0.33, 2.88, -0.05);
    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 2.8, 8),
      new THREE.MeshBasicMaterial({ color: 0x161813 })
    );
    cord.position.set(-0.4, 4.6, -0.05);
    scene.add(lampShade, lampRim, bulb, cord);

    const keySpot = new THREE.SpotLight(0xd98a4e, 60, 16, Math.PI / 2.55, 0.68, 1.3);
    keySpot.position.set(-0.35, 2.85, -0.05);
    keySpot.target.position.set(0.1, 0, 0.25);
    keySpot.castShadow = true;
    keySpot.shadow.mapSize.set(1024, 1024);
    keySpot.shadow.bias = -0.0008;
    scene.add(keySpot, keySpot.target);

    const crimsonRim = new THREE.PointLight(0xb81d0c, 19, 12, 1.4);
    crimsonRim.position.set(3.9, 1.65, -1.6);
    const wallBounce = new THREE.PointLight(0x9a835b, 9.5, 11, 1.4);
    wallBounce.position.set(-0.8, 2.4, -1.8);
    const ambient = new THREE.AmbientLight(0x322e22, 1.45);
    scene.add(crimsonRim, wallBounce, ambient);

    const lightCone = new THREE.Mesh(
      new THREE.ConeGeometry(2.65, 3.25, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xd98a4e,
        transparent: true,
        opacity: 0.036,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    lightCone.position.set(-0.22, 1.42, 0.02);
    lightCone.rotation.z = -0.14;
    scene.add(lightCone);

    // Dust motes
    const dustCount = 220;
    const dustPos = new Float32Array(dustCount * 3);
    const dustBase = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = Math.random() * 2.4;
      const a = Math.random() * Math.PI * 2;
      const x = Math.cos(a) * r - 0.2;
      const y = 0.2 + Math.random() * 2.6;
      const z = Math.sin(a) * r * 0.7;
      dustPos[i * 3] = dustBase[i * 3] = x;
      dustPos[i * 3 + 1] = dustBase[i * 3 + 1] = y;
      dustPos[i * 3 + 2] = dustBase[i * 3 + 2] = z;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xd98a4e,
      size: 0.028,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(dustGeo, dustMat));

    // Braided dark power cables
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x121310, roughness: 0.68, metalness: 0.24 });
    [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.9, 0.05, -0.75),
        new THREE.Vector3(1.3, 0.03, -1.35),
        new THREE.Vector3(0.45, 0.03, -1.65),
        new THREE.Vector3(-0.35, 0.03, -2.55),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.5, 0.04, 0.85),
        new THREE.Vector3(0.95, 0.03, 0.55),
        new THREE.Vector3(1.15, 0.03, -0.45),
        new THREE.Vector3(1.75, 0.04, -1.1),
      ]),
    ].forEach((curve) => {
      const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.03, 8, false), cableMat);
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
    });

    // ─── PROP 01: [01 WORK] — Fibrous DOSSIER // 01 Folder ────────
    const workGroup = new THREE.Group();
    workGroup.position.set(-2.3, 0, 0.3);
    workGroup.rotation.y = 0.28;
    addContactShadow(-2.3, 0.3, 2.2, 2.5, 0.8);
    const folderGeo = new THREE.BoxGeometry(1.42, 0.09, 1.86);
    const folderTop = new THREE.Mesh(folderGeo, [
      new THREE.MeshStandardMaterial({ color: 0x241c14, roughness: 0.92 }),
      new THREE.MeshStandardMaterial({ color: 0x241c14, roughness: 0.92 }),
      new THREE.MeshStandardMaterial({ map: dossierTex, roughness: 0.82 }),
      new THREE.MeshStandardMaterial({ color: 0x1a140f, roughness: 0.92 }),
      new THREE.MeshStandardMaterial({ color: 0x241c14, roughness: 0.92 }),
      new THREE.MeshStandardMaterial({ color: 0x241c14, roughness: 0.92 }),
    ]);
    folderTop.position.set(0, 0.09, 0);
    folderTop.castShadow = true;
    folderTop.receiveShadow = true;
    const papers = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.045, 1.8),
      new THREE.MeshStandardMaterial({ color: 0xc8bfa8, roughness: 0.95 })
    );
    papers.position.set(0.03, 0.025, 0.02);
    const workEdgeMat = new THREE.LineBasicMaterial({ color: 0xb81d0c, transparent: true, opacity: 0.14 });
    const workEdge = new THREE.LineSegments(new THREE.EdgesGeometry(folderGeo), workEdgeMat);
    workEdge.position.copy(folderTop.position);
    workGroup.add(papers, folderTop, workEdge);
    workGroup.userData = { propId: "work" };
    scene.add(workGroup);
    interactiveTargets.push({
      obj: workGroup,
      meta: { id: "work", label: "[01 WORK]", action: "work" },
      rimHighlight: workEdgeMat,
      baseOpacity: 0.14,
    });

    // ─── PROP 02: [02 SERVICES] — Brass Magnifier & Notebook ─────
    const servicesGroup = new THREE.Group();
    servicesGroup.position.set(-0.98, 0, 1.25);
    addContactShadow(-0.85, 1.22, 1.9, 1.2, 0.72);
    const brassMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      color: 0xa68e62,
      metalness: 0.88,
      roughness: 0.28,
    });
    const notebook = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.045, 0.82),
      new THREE.MeshStandardMaterial({ color: 0x1b1e16, roughness: 0.9 })
    );
    notebook.position.set(-0.15, 0.022, 0.05);
    notebook.rotation.y = -0.18;
    notebook.castShadow = true;
    notebook.receiveShadow = true;
    const lensRim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.042, 14, 36), brassMat);
    lensRim.rotation.x = Math.PI / 2;
    lensRim.position.set(0.18, 0.085, 0);
    lensRim.castShadow = true;
    const glassLens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.3, 0.025, 28),
      new THREE.MeshPhysicalMaterial({
        color: 0xd9b38c,
        transparent: true,
        opacity: 0.32,
        roughness: 0.08,
        metalness: 0.15,
      })
    );
    glassLens.position.set(0.18, 0.085, 0);
    const magHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.048, 0.56, 12),
      new THREE.MeshStandardMaterial({ color: 0x1d1610, roughness: 0.65 })
    );
    magHandle.rotation.z = Math.PI / 2;
    magHandle.rotation.y = 0.52;
    magHandle.position.set(0.62, 0.075, 0.24);
    magHandle.castShadow = true;
    const magEdgeMat = new THREE.LineBasicMaterial({ color: 0xb81d0c, transparent: true, opacity: 0.0 });
    const magRingHi = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.TorusGeometry(0.34, 0.04, 6, 20)),
      magEdgeMat
    );
    magRingHi.rotation.x = Math.PI / 2;
    magRingHi.position.copy(lensRim.position);
    servicesGroup.add(notebook, lensRim, glassLens, magHandle, magRingHi);
    servicesGroup.userData = { propId: "services" };
    scene.add(servicesGroup);
    interactiveTargets.push({
      obj: servicesGroup,
      meta: { id: "services", label: "[02 SERVICES]", action: "services" },
      rimHighlight: magEdgeMat,
      baseOpacity: 0.0,
    });

    // ─── PROP 03: [03 PLAY] — Brushed-Metal CRT + Cassette Deck ──
    const crtGroup = new THREE.Group();
    crtGroup.position.set(2.15, 0, -0.35);
    crtGroup.rotation.y = -0.38;
    addContactShadow(2.15, -0.35, 2.75, 2.3, 0.85);
    const casingMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      color: 0x2d2c25,
      roughness: 0.52,
      metalness: 0.42,
    });
    const crtGeo = new THREE.BoxGeometry(2.04, 1.54, 1.5);
    const crtBody = new THREE.Mesh(crtGeo, casingMat);
    crtBody.position.set(0, 0.77, 0);
    crtBody.castShadow = true;
    crtBody.receiveShadow = true;
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(1.78, 1.24, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x0f100e, roughness: 0.44 })
    );
    bezel.position.set(0, 0.85, 0.72);

    const crtCanvas = document.createElement("canvas");
    crtCanvas.width = 360;
    crtCanvas.height = 252;
    const crtCtx = crtCanvas.getContext("2d")!;
    paintCrtScreen(crtCtx, 0);
    const screenTex = new THREE.CanvasTexture(crtCanvas);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.58, 1.08),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    screen.position.set(0, 0.85, 0.775);

    for (let v = 0; v < 5; v++) {
      const vent = new THREE.Mesh(
        new THREE.BoxGeometry(0.03, 0.06, 0.8),
        new THREE.MeshBasicMaterial({ color: 0x090908 })
      );
      vent.position.set(-1.02, 0.52 + v * 0.14, -0.05);
      crtGroup.add(vent);
    }

    const ledRed = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.045, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xb81d0c })
    );
    ledRed.position.set(-0.68, 0.16, 0.75);
    const ledAmber = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.045, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xd98a4e })
    );
    ledAmber.position.set(-0.5, 0.16, 0.75);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.07, 14), brassMat);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(0.68, 0.16, 0.75);

    // Metallic cassette deck with tactile tape label & brass reels
    const deckBox = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 0.78), [
      casingMat,
      casingMat,
      new THREE.MeshStandardMaterial({ map: cassetteTex, roughness: 0.62, metalness: 0.25 }),
      casingMat,
      casingMat,
      casingMat,
    ]);
    deckBox.position.set(-0.55, 0.11, 1.25);
    deckBox.rotation.y = 0.22;
    deckBox.castShadow = true;
    deckBox.receiveShadow = true;
    const spoolGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.03, 14);
    const spoolA = new THREE.Mesh(spoolGeo, brassMat);
    spoolA.position.set(-0.72, 0.23, 1.26);
    const spoolB = new THREE.Mesh(spoolGeo, brassMat);
    spoolB.position.set(-0.36, 0.23, 1.18);

    const crtEdgeMat = new THREE.LineBasicMaterial({ color: 0xb81d0c, transparent: true, opacity: 0.28 });
    const crtEdge = new THREE.LineSegments(new THREE.EdgesGeometry(crtGeo), crtEdgeMat);
    crtEdge.position.copy(crtBody.position);

    crtGroup.add(crtBody, crtEdge, bezel, screen, ledRed, ledAmber, knob, deckBox, spoolA, spoolB);
    crtGroup.userData = { propId: "arcade" };
    scene.add(crtGroup);
    interactiveTargets.push({
      obj: crtGroup,
      meta: { id: "arcade", label: "[03 PLAY]", action: "arcade" },
      rimHighlight: crtEdgeMat,
      baseOpacity: 0.28,
    });

    // ─── PROP 04: [04 BRIEF] — Grounded Anodized Metal Monolith ───
    const monolithGroup = new THREE.Group();
    monolithGroup.position.set(0.05, 0, -0.15);
    addContactShadow(0.05, -0.15, 1.55, 1.55, 0.85);
    const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.64, 0.1, 20), brassMat);
    basePlate.position.set(0, 0.05, 0);
    basePlate.castShadow = true;
    basePlate.receiveShadow = true;
    const monoGeo = new THREE.BoxGeometry(0.56, 1.28, 0.34);
    const monolith = new THREE.Mesh(
      monoGeo,
      new THREE.MeshStandardMaterial({
        map: metalTex,
        color: 0x101112,
        metalness: 0.88,
        roughness: 0.26,
      })
    );
    monolith.position.set(0, 0.74, 0);
    monolith.rotation.y = 0.28;
    monolith.castShadow = true;
    monolith.receiveShadow = true;
    const slit = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.76, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xb81d0c })
    );
    slit.position.set(0, 0.76, 0.175);
    slit.rotation.y = 0.28;
    const monoEdgeMat = new THREE.LineBasicMaterial({ color: 0xb81d0c, transparent: true, opacity: 0.45 });
    const monoEdge = new THREE.LineSegments(new THREE.EdgesGeometry(monoGeo), monoEdgeMat);
    monoEdge.position.copy(monolith.position);
    monoEdge.rotation.copy(monolith.rotation);
    monolithGroup.add(basePlate, monolith, slit, monoEdge);
    monolithGroup.userData = { propId: "brief" };
    scene.add(monolithGroup);
    interactiveTargets.push({
      obj: monolithGroup,
      meta: { id: "brief", label: "[04 BRIEF]", action: "brief" },
      rimHighlight: monoEdgeMat,
      baseOpacity: 0.45,
    });

    // Raycasting
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let hoveredMeta: InteractivePropMeta | null = null;
    const findPropMeta = (obj: THREE.Object3D): InteractivePropMeta | null => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (cur.userData?.propId) {
          return interactiveTargets.find((t) => t.meta.id === cur?.userData.propId)?.meta ?? null;
        }
        cur = cur.parent;
      }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      pointerRef.current.nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointerRef.current.ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      ndc.set(pointerRef.current.nx, -pointerRef.current.ny);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(interactiveTargets.map((t) => t.obj), true);
      const meta = hits[0] ? findPropMeta(hits[0].object) : null;
      if (meta?.id !== hoveredMeta?.id && meta) soundEngine.playTick(1.1);
      hoveredMeta = meta;
      setHoveredLabel(meta?.label ?? null);
      canvas.style.cursor = meta ? "pointer" : "crosshair";
    };

    const onClick = () => {
      if (!hoveredMeta) return;
      soundEngine.playTick(1.2);
      if (hoveredMeta.action === "brief") openBrief();
      else scrollToSection(`#${hoveredMeta.action}`);
    };

    section.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("click", onClick);

    const resize = () => {
      const w = section.clientWidth || window.innerWidth;
      const h = section.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.position.z = w < 640 ? 9.2 : 5.85;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    let rafId = 0;
    const clock = new THREE.Clock();
    let lastCrtPaint = 0;

    const animate = () => {
      if (inView) {
        const t = prefersReduced ? 0 : clock.getElapsedTime();
        const isInv = invertedRef.current;
        scene.background = new THREE.Color(isInv ? 0xf4f2ec : 0x0c0e09);
        scene.fog = new THREE.FogExp2(isInv ? 0xf4f2ec : 0x10130d, 0.082);

        const breathX = Math.sin(t * 0.28) * 0.1;
        const breathY = Math.cos(t * 0.24) * 0.05;
        camera.position.x += (baseCamPos.x + pointerRef.current.nx * 0.78 + breathX - camera.position.x) * 0.04;
        camera.position.y += (baseCamPos.y - pointerRef.current.ny * 0.34 + breathY - camera.position.y) * 0.04;
        camera.lookAt(pointerRef.current.nx * 0.24, 0.62, -0.35);

        const lampTargetX = hoveredMeta?.id === "work" ? -1.8 : hoveredMeta?.id === "arcade" ? 1.4 : 0.1;
        keySpot.target.position.x += (lampTargetX - keySpot.target.position.x) * 0.05;
        keySpot.target.updateMatrixWorld();

        spoolA.rotation.y = t * 0.9;
        spoolB.rotation.y = t * 0.9;
        ledRed.visible = Math.sin(t * 4.2) > -0.25;
        ledAmber.visible = Math.cos(t * 2.1) > 0;
        slit.scale.y = 0.95 + Math.sin(t * 2.6) * 0.08;

        if (t - lastCrtPaint > 0.05) {
          lastCrtPaint = t;
          paintCrtScreen(crtCtx, t);
          screenTex.needsUpdate = true;
        }

        const dAttr = dustGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < dustCount; i++) {
          dAttr.setXYZ(
            i,
            dustBase[i * 3] + Math.sin(t * 0.25 + i * 0.7) * 0.16,
            dustBase[i * 3 + 1] + Math.cos(t * 0.19 + i * 0.5) * 0.14,
            dustBase[i * 3 + 2]
          );
        }
        dAttr.needsUpdate = true;

        interactiveTargets.forEach((item) => {
          const isHov = hoveredMeta?.id === item.meta.id;
          item.rimHighlight.opacity += ((isHov ? 0.95 : item.baseOpacity) - item.rimHighlight.opacity) * 0.15;
        });

        renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      section.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("click", onClick);
      wood.map.dispose();
      wood.bumpMap.dispose();
      wood.roughnessMap.dispose();
      concrete.map.dispose();
      concrete.bumpMap.dispose();
      metalTex.dispose();
      dossierTex.dispose();
      cassetteTex.dispose();
      screenTex.dispose();
      shadowTex.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    };
  }, [openBrief]);

  return (
    <section
      ref={sectionRef}
      id="main"
      data-polarity-surface
      className="relative h-[100svh] w-full overflow-hidden border-b border-[var(--border)] bg-[#0c0e09]"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-label="Interactive nocturnal 3D studio desk — hover and click objects to navigate"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.58) 100%)",
        }}
      />

      {/* Minimal bottom-left interactive legend */}
      <div className="pointer-events-auto absolute bottom-4 left-4 z-20 flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted-olive)] sm:bottom-6 sm:left-6">
        <button
          type="button"
          onClick={() => scrollToSection("#work")}
          className={hoveredLabel === "[01 WORK]" ? "text-[#B81D0C]" : "hover:text-[#D98A4E]"}
        >
          [01 WORK]
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("#services")}
          className={hoveredLabel === "[02 SERVICES]" ? "text-[#B81D0C]" : "hover:text-[#D98A4E]"}
        >
          [02 SERVICES]
        </button>
        <button
          type="button"
          onClick={() => scrollToSection("#arcade")}
          className={hoveredLabel === "[03 PLAY]" ? "text-[#B81D0C]" : "hover:text-[#D98A4E]"}
        >
          [03 PLAY]
        </button>
        <button
          type="button"
          onClick={() => openBrief()}
          className={hoveredLabel === "[04 BRIEF]" ? "text-[#F4F2EC]" : "text-[#B81D0C] hover:text-[#F4F2EC]"}
        >
          [04 BRIEF]
        </button>
      </div>
    </section>
  );
}
