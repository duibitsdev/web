"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AGENCY_CONFIG, type ServiceItem } from "@/data/agency-config";
import { usePolarity } from "@/components/theme-polarity";

type ModelId = ServiceItem["modelId"];

const SPIDER_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

/**
 * Six-stage scroll-linked GLSL shader for /assets/spider-noir.jpg (uPhase: 0.0 -> 5.0):
 *  - 0: Dim sparse monochrome halftone dots
 *  - 1: Coarse monochrome halftone dots
 *  - 2: High-contrast fine monochrome halftone dots
 *  - 3: Crimson halftone with sweeping laser scanline and CRT scanlines
 *  - 4: Pixel-block mosaic glitch with RGB shift and horizontal slices
 *  - 5: Full-detail image with subtle CRT scanlines, edge bleed, and red pulse
 */
const SPIDER_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform float uPhase;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uTexAspect; // x = plane aspect, y = image aspect
  uniform vec2 uRes;

  float rand(vec2 n) {
    return fract(sin(dot(n, vec2(12.9898, 78.233))) * 43758.5453);
  }

  vec2 coverUv(vec2 uv, float planeAspect, float imgAspect) {
    vec2 outUv = uv;
    if (planeAspect > imgAspect) {
      float scale = imgAspect / planeAspect;
      outUv.y = (uv.y - 0.5) * scale + 0.5;
    } else {
      float scale = planeAspect / imgAspect;
      outUv.x = (uv.x - 0.5) * scale + 0.5;
    }
    return outUv;
  }

  // Reusable circular halftone dot-matrix sampler returning dot mask in x and boosted luma in y
  vec2 sampleHalftone(vec2 screenUv, float dotsAcross, float lumaBoost, float gamma, float maxRad, float minThresh, vec2 tilt) {
    vec2 dotGrid = vec2(dotsAcross, dotsAcross / max(uTexAspect.x, 0.2));
    vec2 dotCell = fract(screenUv * dotGrid) - 0.5;
    vec2 centerUv = coverUv((floor(screenUv * dotGrid) + 0.5) / dotGrid + tilt, uTexAspect.x, uTexAspect.y);
    vec3 texCol = texture2D(uTex, clamp(centerUv, 0.0, 1.0)).rgb;
    float l = dot(texCol, vec3(0.299, 0.587, 0.114));
    float boosted = pow(clamp(l * lumaBoost, 0.0, 1.0), gamma);
    float gated = smoothstep(minThresh, minThresh + 0.18, boosted) * boosted;
    float rad = gated * maxRad;
    float mask = smoothstep(rad + 0.055, rad - 0.035, length(dotCell)) * step(0.015, rad);
    return vec2(mask, boosted);
  }

  void main() {
    float ph = clamp(uPhase, 0.0, 5.0);
    vec2 tilt = (uMouse - 0.5) * 0.022;
    vec2 baseUv = coverUv(vUv + tilt, uTexAspect.x, uTexAspect.y);

    vec3 crisp = texture2D(uTex, clamp(baseUv, 0.0, 1.0)).rgb;
    float luma = dot(crisp, vec3(0.299, 0.587, 0.114));

    vec3 crimson = vec3(0.722, 0.114, 0.047);  // #B81D0C
    vec3 prune   = vec3(0.455, 0.118, 0.059);  // #741E0F

    // Shared crisp horizontal CRT scanlines
    float crtScan = 0.86 + 0.14 * sin(vUv.y * min(uRes.y, 480.0) * 1.9);

    // ── Phase 0 (Service 01): Ghost Shadow Dots — dim sparse dark-gray silhouette, 0% red ──
    vec2 ht0 = sampleHalftone(vUv, 58.0, 1.45, 0.88, 0.34, 0.16, tilt);
    vec3 p0 = vec3(0.76, 0.75, 0.73) * 0.22 * ht0.x * (0.55 + 0.45 * ht0.y);

    // ── Phase 1 (Service 02): Coarse Vintage Halftone — larger dot pitch, brightness 0.55, 100% mono ──
    vec2 ht1 = sampleHalftone(vUv, 42.0, 1.65, 0.72, 0.46, 0.06, tilt);
    vec3 p1 = vec3(0.92, 0.91, 0.88) * 0.55 * ht1.x;

    // ── Phase 2 (Service 03): High-Contrast Crisp Halftone — fine dot pitch, brightness 1.0, 0% color ──
    vec2 ht2 = sampleHalftone(vUv, 114.0, 1.78, 0.66, 0.49, 0.03, tilt);
    vec3 p2 = vec3(0.96, 0.95, 0.92) * 1.0 * ht2.x;

    // ── Phase 3 (Service 04): Crimson Laser Scan Wash — crimson halftone + sweeping laser + CRT lines ──
    vec2 ht3 = sampleHalftone(vUv, 100.0, 1.72, 0.68, 0.48, 0.03, tilt);
    float scanY = fract(-uTime * 0.26 + 0.35) * 1.28 - 0.14;
    float laserGlow = smoothstep(0.09, 0.0, abs(vUv.y - scanY));
    float laserCore = smoothstep(0.012, 0.0, abs(vUv.y - scanY));
    vec3 crimsonDots = (crimson * (0.45 + 0.95 * ht3.y) + prune * 0.45) * ht3.x;
    vec3 washTint = prune * ht3.y * 0.22;
    vec3 p3 = (crimsonDots + washTint) * crtScan;
    p3 += crimson * laserGlow * (0.55 + 0.85 * ht3.x);
    p3 += vec3(1.0, 0.55, 0.38) * laserCore * 1.05;

    // ── Phase 4 (Service 05): Chunky Pixel-Block Mosaic Glitch Tear — ~16px blocks, RGB aberration, slices ──
    vec2 blockRes = max(vec2(14.0), uRes / 16.0);
    vec2 blockId = floor(vUv * blockRes);
    float sliceRow = floor(vUv.y * 28.0);
    float sliceRnd = rand(vec2(sliceRow, floor(uTime * 7.5)));
    float sliceActive = step(0.68, sliceRnd);
    float sliceShift = (sliceRnd - 0.5) * 0.16 * sliceActive;

    vec2 bCenter = (blockId + 0.5) / blockRes;
    vec2 bUv = coverUv(vec2(bCenter.x + sliceShift, bCenter.y) + tilt, uTexAspect.x, uTexAspect.y);
    float blockRnd = rand(blockId + floor(uTime * 6.0) * 0.07);

    // Strong RGB crimson chromatic aberration inside mosaic blocks
    float ab = 0.022 + sliceActive * 0.032;
    float rCh = texture2D(uTex, clamp(bUv + vec2(ab, 0.0), 0.0, 1.0)).r;
    vec3 gSample = texture2D(uTex, clamp(bUv, 0.0, 1.0)).rgb;
    float bCh = texture2D(uTex, clamp(bUv - vec2(ab, 0.0), 0.0, 1.0)).b;
    vec3 mosaicCol = vec3(rCh, gSample.g, bCh);
    float mosaicLuma = dot(mosaicCol, vec3(0.299, 0.587, 0.114));

    // Break apart silhouette into crimson & obsidian pixel blocks while preserving the full spider shape
    float blockMask = smoothstep(0.008, 0.032, mosaicLuma) * step(0.06, blockRnd);
    vec3 lifted = mosaicCol * 2.1 + prune * smoothstep(0.01, 0.08, mosaicLuma) * 0.42;
    vec3 crimsonBlock = mix(lifted, crimson * (0.4 + blockRnd * 1.15), step(0.46, blockRnd) * 0.65);
    vec3 edgeBlock = prune * step(0.76, blockRnd) * smoothstep(0.008, 0.07, mosaicLuma);
    vec3 p4 = (crimsonBlock * blockMask + edgeBlock) * crtScan;
    // Occasional hot horizontal glitch flash line
    float glitchBar = step(0.95, sliceRnd) * (0.4 + 0.6 * step(0.015, mosaicLuma));
    p4 += crimson * glitchBar * 0.85;

    // ── Phase 5 (Service 06): 100% REAL FORM — crisp black & crimson + subtle CRT + soft edge bleed + pulse ──
    float edgeBleed = 0.0022;
    float rEdge = texture2D(uTex, clamp(baseUv + vec2(edgeBleed, 0.0), 0.0, 1.0)).r;
    float bEdge = texture2D(uTex, clamp(baseUv - vec2(edgeBleed, 0.0), 0.0, 1.0)).b;
    vec3 realCol = vec3(mix(crisp.r, rEdge, 0.35), crisp.g, mix(crisp.b, bEdge, 0.35));

    float subtleCrt = 0.93 + 0.07 * sin(vUv.y * min(uRes.y, 540.0) * 1.85);
    vec3 p5 = realCol * subtleCrt;

    // Living pulse strictly on the red hourglass & 8 glowing eyes
    float isRedGlow = smoothstep(0.16, 0.44, crisp.r - max(crisp.g, crisp.b) * 1.35);
    float pulse = 0.88 + 0.32 * sin(uTime * 3.0);
    p5 += vec3(0.95, 0.14, 0.05) * isRedGlow * pulse * 0.32;

    // Blend cleanly across 6 integer plateaus so each service 01–06 holds its own pure distinct state
    vec3 col = p0;
    col = mix(col, p1, smoothstep(0.15, 0.90, ph));
    col = mix(col, p2, smoothstep(1.15, 1.90, ph));
    col = mix(col, p3, smoothstep(2.15, 2.90, ph));
    col = mix(col, p4, smoothstep(3.15, 3.90, ph));
    col = mix(col, p5, smoothstep(4.20, 4.92, ph));

    // Keep pure pitch-black background clean
    float bgAlpha = smoothstep(0.01, 0.08, max(luma, crisp.r));
    gl_FragColor = vec4(col, mix(0.98, 1.0, bgAlpha));
  }
`;

const PHASE_LABELS = [
  "PHASE 01 · GHOST SHADOW DOTS",
  "PHASE 02 · COARSE HALFTONE",
  "PHASE 03 · CRISP HALFTONE",
  "PHASE 04 · CRIMSON LASER WASH",
  "PHASE 05 · PIXEL-BLOCK GLITCH",
  "PHASE 06 · FULL REAL FORM",
] as const;

function ScrollWipeSpider({ activeIndex }: { activeIndex: number }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });
  const targetPhaseRef = useRef(activeIndex);
  const phaseRef = useRef(activeIndex);
  const [stageLabel, setStageLabel] = useState<string>(PHASE_LABELS[0]);

  useEffect(() => {
    targetPhaseRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const loader = new THREE.TextureLoader();
    const uniforms = {
      uTex: { value: null as THREE.Texture | null },
      uPhase: { value: phaseRef.current },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTexAspect: { value: new THREE.Vector2(0.8, 0.75) },
      uRes: { value: new THREE.Vector2(420, 560) },
    };

    const tex = loader.load("/assets/spider-noir.jpg", (loaded) => {
      const iw = loaded.image?.width || 1200;
      const ih = loaded.image?.height || 1600;
      uniforms.uTexAspect.value.y = iw / ih;
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    uniforms.uTex.value = tex;

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: SPIDER_VERT,
      fragmentShader: SPIDER_FRAG,
      uniforms,
      transparent: true,
    });
    scene.add(new THREE.Mesh(geo, mat));

    const resize = () => {
      const w = wrap.clientWidth || 380;
      const h = wrap.clientHeight || 480;
      renderer.setSize(w, h, false);
      uniforms.uTexAspect.value.x = w / Math.max(h, 1);
      uniforms.uRes.value.set(w * dpr, h * dpr);
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointerRef.current.tx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      pointerRef.current.ty = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height));
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", resize);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(wrap);

    let rafId = 0;
    let lastStage = -1;
    const clock = new THREE.Clock();

    const loop = () => {
      if (inView) {
        const t = clock.getElapsedTime();

        // Smoothly damp uPhase 0.0 -> 5.0 locked 1-to-1 to the centered Service 01–06
        phaseRef.current += (targetPhaseRef.current - phaseRef.current) * 0.06;
        const ph = Math.max(0, Math.min(5, phaseRef.current));

        const stage = Math.max(0, Math.min(5, Math.round(ph)));
        if (stage !== lastStage) {
          lastStage = stage;
          setStageLabel(PHASE_LABELS[stage]);
        }

        pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.06;
        pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.06;

        uniforms.uPhase.value = ph;
        uniforms.uTime.value = t;
        uniforms.uMouse.value.set(pointerRef.current.x, pointerRef.current.y);

        renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      tex.dispose();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative aspect-[3/4] w-full overflow-hidden bg-[#000000]">
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label="6-phase scroll-locked spider evolution across services 01 through 06"
      />
      <div className="pointer-events-none absolute bottom-3 left-3 z-20 font-mono text-[9px] uppercase tracking-[0.2em] text-[#9A835B]">
        {stageLabel}
      </div>
    </div>
  );
}

/** Right-side 6 Original Procedural 3D Service Models */
function ServiceArtifact3D({ modelId }: { modelId: ModelId }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1.35, 0.1, 50);
    camera.position.set(0, 0.3, 4.9);

    const group = new THREE.Group();
    scene.add(group);

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x09090a,
      metalness: 0.85,
      roughness: 0.25,
      flatShading: true,
    });
    const redWire = new THREE.MeshBasicMaterial({ color: 0xb81d0c, wireframe: true, transparent: true, opacity: 0.78 });
    const goldWire = new THREE.MeshBasicMaterial({ color: 0x9a835b, wireframe: true, transparent: true, opacity: 0.72 });
    const redLine = new THREE.LineBasicMaterial({ color: 0xb81d0c, transparent: true, opacity: 0.9 });

    const amb = new THREE.AmbientLight(0x3a1c15, 1.1);
    const rim = new THREE.PointLight(0xb81d0c, 7.2, 14);
    rim.position.set(-4, 2, 3);
    scene.add(amb, rim);

    let updateFn: ((t: number) => void) | null = null;

    if (modelId === "globe") {
      const plates: THREE.Mesh[] = [];
      for (let i = 0; i < 6; i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 0.65), i % 2 === 0 ? redWire : goldWire);
        p.position.y = (i - 2.5) * 0.38;
        plates.push(p);
        group.add(p);
      }
      updateFn = (t) => {
        plates.forEach((p, idx) => {
          p.position.x = Math.sin(t * 1.6 + idx * 0.6) * 0.32;
          p.rotation.x = Math.sin(t * 1.2 + idx * 0.3) * 0.25;
        });
      };
    } else if (modelId === "neural") {
      const tGeo = new THREE.TetrahedronGeometry(0.18, 0);
      const tMeshes: THREE.Mesh[] = [];
      const count = 16;
      for (let i = 0; i < count; i++) {
        const m = new THREE.Mesh(tGeo, i % 3 === 0 ? goldWire : redWire);
        tMeshes.push(m);
        group.add(m);
      }
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 6), 3));
      group.add(new THREE.LineSegments(lineGeo, redLine));

      updateFn = (t) => {
        const attr = lineGeo.getAttribute("position") as THREE.BufferAttribute;
        tMeshes.forEach((m, i) => {
          const a = t * 0.6 + (i / count) * Math.PI * 2;
          const r = 1.2 + Math.sin(t + i) * 0.4;
          m.position.set(Math.cos(a) * r, Math.sin(t * 1.1 + i * 0.8) * 1.0, Math.sin(a) * r);
          m.rotation.set(t + i, t * 0.6, 0);
          const next = tMeshes[(i + 1) % count].position;
          attr.setXYZ(i * 2, m.position.x, m.position.y, m.position.z);
          attr.setXYZ(i * 2 + 1, next.x, next.y, next.z);
        });
        attr.needsUpdate = true;
      };
    } else if (modelId === "prism") {
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.22, 4, 24), redWire);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.16, 4, 24), goldWire);
      r2.rotation.x = Math.PI / 2;
      group.add(r1, r2);
      updateFn = (t) => {
        r1.rotation.set(t * 0.45, t * 0.3, 0);
        r2.rotation.set(-t * 0.35, t * 0.55, 0);
      };
    } else if (modelId === "frames") {
      const geo = new THREE.PlaneGeometry(3.4, 0.7, 42, 6);
      const base = new Float32Array((geo.attributes.position as THREE.BufferAttribute).array);
      const m1 = new THREE.Mesh(geo, redWire);
      const m2 = new THREE.Mesh(geo, goldWire);
      m2.position.y = -0.7;
      m2.rotation.z = 0.2;
      group.add(m1, m2);
      updateFn = (t) => {
        const attr = geo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < attr.count; i++) {
          const bx = base[i * 3];
          const by = base[i * 3 + 1];
          attr.setZ(i, Math.sin(bx * 2.2 + t * 2.5) * 0.55 + Math.cos(by * 3 - t * 1.4) * 0.18);
        }
        attr.needsUpdate = true;
      };
    } else if (modelId === "arcade") {
      const outer = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.1, 2.1, 2.1)), goldWire);
      const mid = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.42, 1.42, 1.42)), redLine);
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), obsidianMat);
      const coreEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.5, 0)), redLine);
      group.add(outer, mid, core, coreEdge);
      updateFn = (t) => {
        outer.rotation.set(t * 0.28, t * 0.36, 0);
        mid.rotation.set(-t * 0.45, t * 0.25, 0);
        core.rotation.y = -t * 0.9;
        coreEdge.rotation.y = -t * 0.9;
      };
    } else {
      const lattice = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), obsidianMat);
      const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.38, 1), redWire);
      const pts = new THREE.Points(
        new THREE.IcosahedronGeometry(1.9, 2),
        new THREE.PointsMaterial({ color: 0x9a835b, size: 0.055 })
      );
      group.add(lattice, cage, pts);
    }

    const resize = () => {
      const w = wrap.clientWidth || 320;
      const h = wrap.clientHeight || 210;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();

    let inView = false;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);
    window.addEventListener("resize", resize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const loop = () => {
      if (inView) {
        const t = clock.getElapsedTime();
        if (updateFn) updateFn(t);
        else {
          group.rotation.y = t * 0.42;
          group.rotation.x = Math.sin(t * 0.3) * 0.2;
        }
        renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      group.traverse((o) => {
        if ((o as THREE.Mesh).geometry) (o as THREE.Mesh).geometry.dispose();
      });
      obsidianMat.dispose();
      redWire.dispose();
      goldWire.dispose();
      redLine.dispose();
      renderer.dispose();
    };
  }, [modelId]);

  return (
    <div ref={wrapRef} className="relative h-[190px] w-full bg-[#000000] sm:h-[220px]">
      <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-[#B81D0C]" />
      <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-[#B81D0C]" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-[#B81D0C]" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-[#B81D0C]" />
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
    </div>
  );
}

export function ServicesSection() {
  const { openBrief } = usePolarity();
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const rows = rowRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (rows.length === 0) return;

    const ratios = new Map<Element, number>();

    const pickClosestToCenter = () => {
      const mid = window.innerHeight * 0.5;
      let bestIdx = 0;
      let bestRatio = -1;
      let bestDist = Infinity;

      rows.forEach((el, idx) => {
        const r = ratios.get(el) ?? 0;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height * 0.5 - mid);
        if (r > bestRatio + 0.05 || (Math.abs(r - bestRatio) <= 0.05 && dist < bestDist)) {
          bestRatio = r;
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex(bestIdx);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        pickClosestToCenter();
      },
      {
        rootMargin: "-32% 0px -32% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
      }
    );

    rows.forEach((el) => io.observe(el));

    // Also re-evaluate on scroll so fast jumps always snap target phase immediately
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        pickClosestToCenter();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    pickClosestToCenter();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="services"
      data-polarity-surface
      className="relative overflow-x-clip border-b border-[var(--border)] bg-[var(--bg-void)] py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-[1600px] px-4 md:px-8 lg:pr-24">
        <span
          aria-hidden="true"
          className="section-watermark pointer-events-none absolute -top-6 right-4 text-[clamp(6rem,18vw,15rem)] lg:right-20"
        >
          WE DO
        </span>

        <div className="relative z-10 grid grid-cols-1 gap-12 pt-16 lg:grid-cols-12 lg:pt-24">
          {/* Left Sticky 6-Phase Spider Evolution locked to Services 01–06 */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-20">
              <ScrollWipeSpider activeIndex={activeIndex} />
            </div>
          </div>

          {/* Right Open Borderless Vertical Stack 01–06 */}
          <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)] lg:col-span-7">
            {AGENCY_CONFIG.services.map((service, idx) => (
              <div
                key={service.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                data-service-index={idx}
                className="grid min-h-[38vh] grid-cols-1 items-center gap-6 py-20 sm:grid-cols-12"
              >
                <div className="sm:col-span-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B81D0C]">
                    {service.number} — {service.eyebrow}
                  </p>
                  <h3 className="mt-2 font-condensed font-bold text-3xl uppercase tracking-[-0.01em] text-[var(--ink)] md:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 font-vintage text-xs leading-relaxed text-[var(--muted)]">
                    {service.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openBrief([
                        service.id === "web3d"
                          ? "+ 3D INTEGRATIONS"
                          : service.id === "ai"
                            ? "+ AI AGENTS"
                            : service.id === "gamifications"
                              ? "+ GAMIFICATIONS"
                              : service.id === "branding"
                                ? "BRANDING"
                                : "FULL WEBSITE",
                      ])
                    }
                    className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A835B] transition-colors hover:text-[#B81D0C]"
                  >
                    START THIS →
                  </button>
                </div>

                <div className="sm:col-span-5">
                  <ServiceArtifact3D modelId={service.modelId} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
