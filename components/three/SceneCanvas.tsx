"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CORE_FRAGMENT_SHADER,
  CORE_VERTEX_SHADER,
  PARTICLE_FRAGMENT_SHADER,
  PARTICLE_VERTEX_SHADER,
} from "./shaders";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

gsap.registerPlugin(ScrollTrigger);

interface SceneState {
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  rotY: number;
  rotX: number;
  morphRings: number;
  morphWave: number;
  morphGrid: number;
  coreOpacity: number;
  coreScale: number;
  tunnelOpacity: number;
  routeProjects: number;
}

export function SceneCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  const prefersReduced = useReducedMotionPref();
  const reducedRef = useRef(prefersReduced);
  const [webglFailed, setWebglFailed] = useState(false);

  const routeTargetRef = useRef(pathname.startsWith("/projects") ? 1 : 0);
  const stateRef = useRef<SceneState>({
    camX: 1.5,
    camY: 0.35,
    camZ: 8.6,
    lookX: 0.25,
    lookY: 0,
    rotY: 0,
    rotX: 0.12,
    morphRings: 0,
    morphWave: 0,
    morphGrid: pathname.startsWith("/projects") ? 1 : 0,
    coreOpacity: pathname.startsWith("/projects") ? 0.12 : 1,
    coreScale: 1,
    tunnelOpacity: 0.16,
    routeProjects: pathname.startsWith("/projects") ? 1 : 0,
  });

  useEffect(() => {
    reducedRef.current = prefersReduced;
  }, [prefersReduced]);

  // Smooth dramatic camera/scene morph when routing between "/" and "/projects"
  useEffect(() => {
    pathnameRef.current = pathname;
    const isProjects = pathname.startsWith("/projects");
    routeTargetRef.current = isProjects ? 1 : 0;

    gsap.to(stateRef.current, {
      routeProjects: isProjects ? 1 : 0,
      duration: reducedRef.current ? 0.25 : 1.15,
      ease: "power3.inOut",
      overwrite: "auto",
    });
  }, [pathname]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const getWidth = () => window.innerWidth;
    const getHeight = () => window.innerHeight;
    const dprCap = () => Math.min(window.devicePixelRatio || 1, 1.5);

    renderer.setPixelRatio(dprCap());
    renderer.setSize(getWidth(), getHeight());
    renderer.setClearColor(0x07070a, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07070a, 0.048);

    const camera = new THREE.PerspectiveCamera(46, getWidth() / getHeight(), 0.1, 80);
    camera.position.set(1.5, 0.35, 8.6);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // ------------------------------------------------------------------
    // 1. Sculptural Core (inner faceted Fresnel shell + wireframe lattice)
    // ------------------------------------------------------------------
    const coreGroup = new THREE.Group();
    rootGroup.add(coreGroup);

    const coreGeom = new THREE.IcosahedronGeometry(1.75, 4);
    const coreUniforms = {
      uTime: { value: 0 },
      uAccent: { value: new THREE.Color(0x38bdf8) },
      uOpacity: { value: 1 },
    };
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms: coreUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    coreGroup.add(coreMesh);

    const wireGeom = new THREE.IcosahedronGeometry(2.05, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xd1d5db,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    const wireMesh = new THREE.Mesh(wireGeom, wireMat);
    coreGroup.add(wireMesh);

    const innerWireGeom = new THREE.OctahedronGeometry(1.22, 0);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    const innerWire = new THREE.Mesh(innerWireGeom, innerWireMat);
    coreGroup.add(innerWire);

    // ------------------------------------------------------------------
    // 2. Orbital Precision Rings
    // ------------------------------------------------------------------
    const ringGroup = new THREE.Group();
    rootGroup.add(ringGroup);

    const ringSpecs = [
      { radius: 2.75, tube: 0.009, tiltX: Math.PI * 0.38, tiltY: 0.25, color: 0xe2e8f0, opacity: 0.24 },
      { radius: 3.35, tube: 0.011, tiltX: -Math.PI * 0.32, tiltY: -0.45, color: 0x38bdf8, opacity: 0.34 },
      { radius: 4.15, tube: 0.007, tiltX: Math.PI * 0.48, tiltY: 0.1, color: 0x94a3b8, opacity: 0.14 },
    ];
    const ringMeshes: THREE.Mesh[] = [];
    const ringDisposables: Array<THREE.BufferGeometry | THREE.Material> = [];

    ringSpecs.forEach((spec) => {
      const geo = new THREE.TorusGeometry(spec.radius, spec.tube, 8, 128);
      const mat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = spec.tiltX;
      mesh.rotation.y = spec.tiltY;
      ringGroup.add(mesh);
      ringMeshes.push(mesh);
      ringDisposables.push(geo, mat);
    });

    // ------------------------------------------------------------------
    // 3. InstancedMesh Orbiting Precision Nodes (low draw-call polish)
    // ------------------------------------------------------------------
    const nodeCount = 96;
    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    const nodeData = Array.from({ length: nodeCount }, (_, i) => {
      const angle = (i / nodeCount) * Math.PI * 2 * 3;
      const radius = 2.6 + (i % 5) * 0.42;
      const yOffset = ((i % 9) - 4) * 0.28;
      const speed = 0.09 + (i % 7) * 0.018;
      const color = new THREE.Color(i % 4 === 0 ? 0x38bdf8 : 0xdbe4ef);
      instancedNodes.setColorAt(i, color);
      return { angle, radius, yOffset, speed, scale: 0.65 + (i % 4) * 0.28 };
    });
    if (instancedNodes.instanceColor) {
      instancedNodes.instanceColor.needsUpdate = true;
    }
    rootGroup.add(instancedNodes);

    // ------------------------------------------------------------------
    // 4. Custom GLSL Morphing Particle Field (Core -> Rings -> Wave -> Grid)
    // ------------------------------------------------------------------
    const isNarrow = getWidth() < 768;
    const particleCount = isNarrow ? 1800 : 3400;

    const corePositions = new Float32Array(particleCount * 3);
    const ringPositions = new Float32Array(particleCount * 3);
    const wavePositions = new Float32Array(particleCount * 3);
    const gridPositions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const seeds = new Float32Array(particleCount);
    const accents = new Float32Array(particleCount);

    const gridCols = Math.ceil(Math.sqrt(particleCount));
    const gridRows = Math.ceil(particleCount / gridCols);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const seed = ((i * 2654435761) % 100000) / 100000;
      const randA = Math.sin(i * 12.9898) * 43758.5453;
      const fracA = randA - Math.floor(randA);
      const randB = Math.sin(i * 78.233) * 19341.213;
      const fracB = randB - Math.floor(randB);

      seeds[i] = seed;
      scales[i] = 0.55 + fracA * 1.15;
      accents[i] = i % 5 === 0 || fracB > 0.78 ? 1.0 : fracB * 0.28;

      // (a) Core: double-helix wrapped torus lattice
      const strand = i % 2 === 0 ? 1 : -1;
      const t = (i / particleCount) * Math.PI * 2;
      if (i < particleCount * 0.76) {
        const majorR = 2.65 + (fracA - 0.5) * 1.05;
        const minorR = 0.52 + fracB * 0.48;
        const u = t * 6.0;
        const v = t * 24.0 + strand * Math.PI;
        corePositions[i3] = (majorR + minorR * Math.cos(v)) * Math.cos(u);
        corePositions[i3 + 1] = minorR * Math.sin(v) * 1.3 + Math.sin(u * 2.0) * 0.42;
        corePositions[i3 + 2] = (majorR + minorR * Math.cos(v)) * Math.sin(u);
      } else {
        // Ambient dust halo
        const phi = Math.acos(2 * fracA - 1);
        const theta = fracB * Math.PI * 2;
        const rad = 4.2 + seed * 5.8;
        corePositions[i3] = rad * Math.sin(phi) * Math.cos(theta);
        corePositions[i3 + 1] = rad * Math.sin(phi) * Math.sin(theta) * 0.78;
        corePositions[i3 + 2] = rad * Math.cos(phi);
      }

      // (b) Orbital Rings & Tunnel formation (Projects Gateway & Services)
      const ringBand = i % 4;
      const tunnelAngle = fracA * Math.PI * 2;
      const tunnelRadius = 2.1 + ringBand * 0.82 + (fracB - 0.5) * 0.35;
      const tunnelZ = (seed - 0.5) * 14.0;
      ringPositions[i3] = Math.cos(tunnelAngle) * tunnelRadius;
      ringPositions[i3 + 1] = Math.sin(tunnelAngle) * tunnelRadius;
      ringPositions[i3 + 2] = tunnelZ;

      // (c) Floating Wave Matrix (Process / Pricing / Contact)
      const col = i % gridCols;
      const row = Math.floor(i / gridCols);
      const nx = col / Math.max(gridCols - 1, 1) - 0.5;
      const nz = row / Math.max(gridRows - 1, 1) - 0.5;
      wavePositions[i3] = nx * 18.0;
      wavePositions[i3 + 1] = -2.1 + (fracA - 0.5) * 0.35;
      wavePositions[i3 + 2] = nz * 15.0;

      // (d) Calm Elevated Parallax Grid (/projects route)
      gridPositions[i3] = nx * 21.0;
      gridPositions[i3 + 1] = -2.65;
      gridPositions[i3 + 2] = nz * 18.0 - 1.5;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(corePositions, 3));
    particleGeo.setAttribute("aRingPos", new THREE.BufferAttribute(ringPositions, 3));
    particleGeo.setAttribute("aWavePos", new THREE.BufferAttribute(wavePositions, 3));
    particleGeo.setAttribute("aGridPos", new THREE.BufferAttribute(gridPositions, 3));
    particleGeo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    particleGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    particleGeo.setAttribute("aAccent", new THREE.BufferAttribute(accents, 1));

    const particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dprCap() },
      uMorphRings: { value: 0 },
      uMorphWave: { value: 0 },
      uMorphGrid: { value: routeTargetRef.current },
      uScrollVelocity: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorBase: { value: new THREE.Color(0xd5dce6) },
      uColorAccent: { value: new THREE.Color(0x38bdf8) },
    };

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particleSystem);

    // ------------------------------------------------------------------
    // 5. Scroll Progress Choreography (0 -> 1 along document height)
    // ------------------------------------------------------------------
    const scrollState = {
      target: 0,
      smooth: 0,
      lastY: window.scrollY || 0,
      velocity: 0,
    };

    const pointer = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const y = window.scrollY || 0;
      scrollState.target = Math.min(Math.max(y / maxScroll, 0), 1);
      const dy = y - scrollState.lastY;
      scrollState.lastY = y;
      scrollState.velocity = THREE.MathUtils.clamp(
        scrollState.velocity + dy * 0.045,
        -18,
        18
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedRef.current) return;
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      const w = getWidth();
      const h = getHeight();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const dpr = dprCap();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h);
      particleUniforms.uPixelRatio.value = dpr;
    };

    // Pause animation loop when tab is hidden
    let isHidden = document.hidden;
    const onVisibility = () => {
      isHidden = document.hidden;
    };

    // Graceful WebGL context loss handling
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    onScroll();

    // Keyframe interpolation helper for `/` scroll choreography
    const smoothStep = (edge0: number, edge1: number, x: number) => {
      const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (isHidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const reduced = reducedRef.current;

      // Damped interpolation for pointer & scroll
      pointer.x = THREE.MathUtils.lerp(pointer.x, reduced ? 0 : pointer.targetX, 0.055);
      pointer.y = THREE.MathUtils.lerp(pointer.y, reduced ? 0 : pointer.targetY, 0.055);
      scrollState.smooth = THREE.MathUtils.lerp(scrollState.smooth, scrollState.target, 0.065);
      scrollState.velocity = THREE.MathUtils.lerp(scrollState.velocity, 0, 0.08);

      const p = scrollState.smooth;
      const isProjectsBlend = stateRef.current.routeProjects;

      // Scroll-scrubbed Home choreography waypoints:
      // 0.00 - 0.16: Hero centered/right sculptural close-up
      // 0.16 - 0.34: Services shifts right/back + slight orbital rings
      // 0.34 - 0.50: Projects Gateway pulls into glowing particle tunnel
      // 0.50 - 0.68: Team widens symmetrically behind the 2 equal cards
      // 0.68 - 1.00: Process -> Pricing -> Contact flattens into calm wave matrix
      const kServices = smoothStep(0.08, 0.24, p);
      const kGateway = smoothStep(0.24, 0.40, p) * (1 - smoothStep(0.46, 0.58, p));
      const kTeam = smoothStep(0.46, 0.62, p);
      const kWave = smoothStep(0.64, 0.86, p);

      const isNarrowViewport = window.innerWidth < 768;
      const heroOffsetX = isNarrowViewport ? 0 : 1.9;

      // Home target camera
      let homeCamX = THREE.MathUtils.lerp(heroOffsetX, -heroOffsetX * 0.65, kServices);
      homeCamX = THREE.MathUtils.lerp(homeCamX, 0, Math.max(kGateway, kTeam));
      const homeCamY = THREE.MathUtils.lerp(
        0.25,
        1.15,
        kWave
      );
      let homeCamZ = THREE.MathUtils.lerp(8.2, 9.8, kServices);
      homeCamZ = THREE.MathUtils.lerp(homeCamZ, 4.9, kGateway); // tunnel push
      homeCamZ = THREE.MathUtils.lerp(homeCamZ, 10.6, kTeam * (1 - kGateway));
      homeCamZ = THREE.MathUtils.lerp(homeCamZ, 10.1, kWave);

      const homeLookX = THREE.MathUtils.lerp(isNarrowViewport ? 0 : -0.75, 0, kServices + kTeam);
      const homeLookY = THREE.MathUtils.lerp(0, -0.55, kWave);

      // Projects route elevated calm parallax grid camera
      const projCamX = 0;
      const projCamY = 4.6;
      const projCamZ = 9.4 + p * 1.4;
      const projLookX = 0;
      const projLookY = -1.9;

      // Blend Home <-> Projects route transition smoothly
      const camX = THREE.MathUtils.lerp(homeCamX, projCamX, isProjectsBlend) + pointer.x * (reduced ? 0 : 0.65);
      const camY = THREE.MathUtils.lerp(homeCamY, projCamY, isProjectsBlend) + pointer.y * (reduced ? 0 : 0.42);
      const camZ = THREE.MathUtils.lerp(homeCamZ, projCamZ, isProjectsBlend);
      const lookX = THREE.MathUtils.lerp(homeLookX, projLookX, isProjectsBlend);
      const lookY = THREE.MathUtils.lerp(homeLookY, projLookY, isProjectsBlend);

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.08);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.08);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.08);
      camera.lookAt(lookX, lookY, 0);

      // Morph weights
      const morphRings = THREE.MathUtils.clamp(kServices * 0.4 + kGateway * 1.0, 0, 1) * (1 - kWave * 0.65) * (1 - isProjectsBlend);
      const morphWave = kWave * (1 - isProjectsBlend);
      const morphGrid = isProjectsBlend;

      // Update uniforms
      const motionTime = reduced ? elapsed * 0.12 : elapsed;
      coreUniforms.uTime.value = motionTime;
      particleUniforms.uTime.value = motionTime;
      particleUniforms.uMorphRings.value = morphRings;
      particleUniforms.uMorphWave.value = morphWave;
      particleUniforms.uMorphGrid.value = morphGrid;
      particleUniforms.uScrollVelocity.value = reduced ? 0 : scrollState.velocity;
      particleUniforms.uPointer.value.set(pointer.x, pointer.y);

      // Core presence & opacity choreography (dramatic in Hero, calm behind cards)
      const coreFade = (1 - isProjectsBlend * 0.92) * (1 - kServices * 0.36) * (1 - kWave * 0.72) * (1 - kGateway * 0.32);
      coreUniforms.uOpacity.value = Math.max(coreFade, 0.04);
      wireMat.opacity = Math.max(0.12 * coreFade, 0.015);
      innerWireMat.opacity = Math.max(0.32 * coreFade, 0.02);

      const coreScaleTarget = THREE.MathUtils.lerp(1.0, 0.78, kTeam) * (1 - isProjectsBlend * 0.32);
      coreGroup.scale.setScalar(coreScaleTarget);

      // Gentle continuous rotations
      if (!reduced) {
        coreGroup.rotation.y += dt * 0.14;
        coreGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.18 + pointer.y * 0.12;
        wireMesh.rotation.y -= dt * 0.09;
        innerWire.rotation.z += dt * 0.26;
        innerWire.rotation.x += dt * 0.18;

        ringGroup.rotation.y += dt * 0.06;
        ringMeshes.forEach((ring, idx) => {
          ring.rotation.z += dt * (idx % 2 === 0 ? 0.08 : -0.065);
          const rMat = ring.material as THREE.MeshBasicMaterial;
          rMat.opacity = ringSpecs[idx].opacity * (1 - isProjectsBlend * 0.85) * (1 - kWave * 0.65);
        });

        rootGroup.rotation.y = THREE.MathUtils.lerp(
          rootGroup.rotation.y,
          p * 0.55 + pointer.x * 0.14,
          0.05
        );
      }

      // Update instanced orbiting nodes
      const nodeOpacity = Math.max(0.72 * (1 - isProjectsBlend * 0.88) * (1 - kWave * 0.62), 0.0);
      nodeMat.opacity = nodeOpacity;
      instancedNodes.visible = nodeOpacity > 0.03;

      if (instancedNodes.visible) {
        for (let i = 0; i < nodeCount; i++) {
          const n = nodeData[i];
          const a = n.angle + motionTime * n.speed + p * 1.4;
          const r = n.radius + kGateway * 0.9;
          dummy.position.set(
            Math.cos(a) * r,
            n.yOffset + Math.sin(motionTime * 0.8 + i) * 0.22,
            Math.sin(a) * r
          );
          dummy.rotation.set(a, a * 0.6, 0);
          dummy.scale.setScalar(n.scale * (1 - kWave * 0.5));
          dummy.updateMatrix();
          instancedNodes.setMatrixAt(i, dummy.matrix);
        }
        instancedNodes.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

      coreGeom.dispose();
      coreMat.dispose();
      wireGeom.dispose();
      wireMat.dispose();
      innerWireGeom.dispose();
      innerWireMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringDisposables.forEach((d) => d.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 ambient-fallback"
      >
        <div className="ambient-grid absolute inset-0 opacity-60" />
        <div
          className="absolute right-[-10%] top-[10%] h-[420px] w-[420px] rounded-full blur-3xl opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(56,189,248,0.45), transparent 70%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07070A]"
    >
      <div ref={containerRef} className="absolute inset-0" />
      {/* Subtle obsidian vignette so foreground glass typography stays razor-crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(7,7,10,0.08) 0%, rgba(7,7,10,0.52) 72%, rgba(7,7,10,0.88) 100%)",
        }}
      />
    </div>
  );
}
