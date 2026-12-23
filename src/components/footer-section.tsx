"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { AnimatePresence, motion } from "framer-motion";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { usePolarity } from "@/components/theme-polarity";
import { soundEngine } from "@/lib/sound-engine";
import { cn } from "@/lib/utils";

/**
 * Interactive 3D double-helix orbital ribbon with momentum drag-to-spin.
 */
function TwistedHelix3D({ inverted }: { inverted: boolean }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef({ active: false, lx: 0, ly: 0, vx: 0.006, vy: 0 });
  const invertedRef = useRef(inverted);
  invertedRef.current = inverted;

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
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    camera.position.set(0, 0, 5.2);

    const amb = new THREE.AmbientLight(0x3a1c15, 1.2);
    const key = new THREE.DirectionalLight(0xf4f2ec, 2.0);
    key.position.set(4, 5, 6);
    const rim = new THREE.PointLight(0xb81d0c, 7.5, 12);
    rim.position.set(-3, -2, 3);
    scene.add(amb, key, rim);

    const group = new THREE.Group();
    scene.add(group);

    // Double-helix twisted architectural ribbon rings
    const ribbonAGeo = new THREE.TorusKnotGeometry(1.38, 0.16, 120, 12, 2, 3);
    const ribbonAMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0b,
      metalness: 0.88,
      roughness: 0.24,
      flatShading: true,
    });
    const ribbonA = new THREE.Mesh(ribbonAGeo, ribbonAMat);
    const ribbonAWire = new THREE.Mesh(
      ribbonAGeo,
      new THREE.MeshBasicMaterial({ color: 0xb81d0c, wireframe: true, transparent: true, opacity: 0.58 })
    );
    ribbonAWire.scale.setScalar(1.02);

    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.018, 10, 96),
      new THREE.MeshBasicMaterial({ color: 0x9a835b, transparent: true, opacity: 0.72 })
    );
    orbitRing.rotation.x = Math.PI * 0.44;
    group.add(ribbonA, ribbonAWire, orbitRing);

    const resize = () => {
      const s = wrap.clientWidth || 320;
      renderer.setSize(s, s, false);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    };
    resize();

    const onDown = (e: PointerEvent) => {
      dragRef.current.active = true;
      dragRef.current.lx = e.clientX;
      dragRef.current.ly = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.lx;
      const dy = e.clientY - dragRef.current.ly;
      dragRef.current.lx = e.clientX;
      dragRef.current.ly = e.clientY;
      group.rotation.y += dx * 0.01;
      group.rotation.x += dy * 0.01;
      dragRef.current.vx = dx * 0.0028;
      dragRef.current.vy = dy * 0.002;
    };
    const onUp = () => {
      dragRef.current.active = false;
    };
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    let inView = false;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.02 }
    );
    io.observe(wrap);
    window.addEventListener("resize", resize);

    let rafId = 0;
    const loop = () => {
      if (inView) {
        ribbonAMat.color.setHex(invertedRef.current ? 0x1a1a1a : 0x0a0a0b);
        if (!dragRef.current.active) {
          group.rotation.y += dragRef.current.vx;
          group.rotation.x += dragRef.current.vy;
          dragRef.current.vx += (0.006 - dragRef.current.vx) * 0.03;
          dragRef.current.vy *= 0.94;
        }
        orbitRing.rotation.z -= 0.005;
        renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      ribbonAGeo.dispose();
      ribbonAMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative mx-auto aspect-square w-[260px] max-w-full cursor-grab active:cursor-grabbing sm:w-[320px] lg:mx-0">
      <canvas ref={canvasRef} className="h-full w-full" aria-label="Interactive 3D double-helix ribbon" />
      <p className="mt-1 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--muted-olive)] lg:text-left">
        DRAG TO SPIN
      </p>
    </div>
  );
}

export function FooterSection() {
  const { inverted, showToast } = usePolarity();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selected, setSelected] = useState<string[]>(["FULL WEBSITE"]);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");

  const toggleScope = (scope: string) => {
    soundEngine.playTick(1.06);
    setSelected((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((s) => s !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    soundEngine.playTick(1.1);
    try {
      await navigator.clipboard.writeText(AGENCY_CONFIG.email);
      showToast(`COPIED ${AGENCY_CONFIG.email.toUpperCase()}`);
    } catch {
      showToast(AGENCY_CONFIG.email.toUpperCase());
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showToast("ENTER A VALID EMAIL");
      return;
    }
    soundEngine.playConfirm();
    setStep(3);
  };

  const briefText = `DUIBITS BRIEF\nSCOPE: ${selected.join(", ")}\nEMAIL: ${email}\nNOTE: ${note || "Free 30-min audit"}`;

  return (
    <footer
      id="contact"
      data-polarity-surface
      className="relative overflow-hidden bg-[var(--bg-void)] pt-20 md:pt-28"
    >
      <div className="relative z-10 mx-auto max-w-[1600px] px-4 md:px-8 lg:pr-24">
        <div className="grid grid-cols-1 items-center gap-12 pb-16 lg:grid-cols-12">
          {/* Down-left Twisted Helix 3D Model (clear of INFO@DUIBITS.COM) */}
          <div className="lg:col-span-5">
            <TwistedHelix3D inverted={inverted} />
          </div>

          {/* Smooth AnimatePresence 3-step inline brief flow */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                    <span className="text-[#9A835B]">1/2 CHOOSE THE BUILD</span>
                    <span className="text-[#B81D0C]">{selected.length} SELECTED</span>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-b border-[var(--border)] py-5">
                    {AGENCY_CONFIG.briefScopes.map((scope) => {
                      const active = selected.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => toggleScope(scope)}
                          className={cn(
                            "tactile-btn font-mono text-xs uppercase tracking-[0.14em] transition-colors",
                            active
                              ? "text-[#B81D0C] underline decoration-[#B81D0C] underline-offset-4"
                              : "text-[var(--muted)] hover:text-[var(--ink)]"
                          )}
                        >
                          {active ? `[×] ${scope}` : `[ ] ${scope}`}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playTick(1.1);
                        setStep(2);
                      }}
                      className="tactile-btn border border-[#B81D0C] px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink)] hover:bg-[#B81D0C] hover:text-[#F4F2EC]"
                    >
                      CONTINUE →
                    </button>
                  </div>
                </motion.div>
              ) : step === 2 ? (
                <motion.form
                  key="step2"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9A835B]">
                    2/2 LOCK IT IN
                  </p>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="FOUNDER@COMPANY.COM"
                    className="w-full border-b border-[var(--border)] bg-transparent pb-2.5 font-mono text-sm uppercase text-[var(--ink)] outline-none placeholder:text-[var(--muted-olive)] focus:border-[#B81D0C]"
                  />
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="OPTIONAL NOTE OR SITE URL"
                    className="w-full border-b border-[var(--border)] bg-transparent pb-2.5 font-vintage text-xs text-[var(--ink)] outline-none placeholder:text-[var(--muted-olive)] focus:border-[#B81D0C]"
                  />
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      ← BACK
                    </button>
                    <button
                      type="submit"
                      className="tactile-btn border border-[#B81D0C] bg-[#B81D0C] px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F2EC] hover:bg-[#741E0F]"
                    >
                      CONFIRM BRIEF →
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4 border-t border-b border-[#B81D0C] py-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B81D0C]">
                    CONFIRMED · {selected.join(" / ")}
                  </p>
                  <p className="font-vintage text-sm text-[var(--muted)]">
                    Received for <span className="text-[var(--ink)]">{email}</span>. You hear back directly from the founders.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(briefText);
                          showToast("BRIEF COPIED");
                        } catch {
                          showToast("COPY UNAVAILABLE");
                        }
                      }}
                      className="border-b border-[var(--border)] pb-0.5 text-[var(--ink)] hover:border-[#B81D0C] hover:text-[#B81D0C]"
                    >
                      COPY SUMMARY
                    </button>
                    <a
                      href={`mailto:${AGENCY_CONFIG.email}?subject=New Brief&body=${encodeURIComponent(briefText)}`}
                      className="border-b border-[#B81D0C] pb-0.5 text-[#B81D0C]"
                    >
                      OPEN MAILTO ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-[var(--muted-olive)] hover:text-[var(--ink)]"
                    >
                      NEW BRIEF
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Massive clickable INFO@DUIBITS.COM with one-click copy toast */}
        <div className="border-t border-[var(--border)] pb-8 pt-6">
          <a
            href={`mailto:${AGENCY_CONFIG.email}`}
            onClick={handleCopyEmail}
            title="Click to copy email"
            className="block whitespace-nowrap text-center font-condensed font-bold uppercase leading-[0.86] tracking-[-0.02em] text-[var(--ink)] transition-colors duration-200 hover:text-[#B81D0C] hover:underline hover:decoration-[#B81D0C] hover:underline-offset-8"
            style={{ fontSize: "clamp(2.4rem, 11vw, 12.2rem)" }}
          >
            {AGENCY_CONFIG.email.toUpperCase()}
          </a>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--muted-olive)]">
            <span>© {AGENCY_CONFIG.copyrightYear} {AGENCY_CONFIG.name}</span>
            <div className="flex items-center gap-5">
              <a
                href={AGENCY_CONFIG.socials[1]?.href ?? "https://github.com/duibitsdev"}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#B81D0C]"
              >
                GITHUB ↗
              </a>
              <a
                href={`mailto:${AGENCY_CONFIG.email}`}
                className="transition-colors hover:text-[#B81D0C]"
              >
                {AGENCY_CONFIG.email.toUpperCase()}
              </a>
            </div>
            <span>{AGENCY_CONFIG.city} · {AGENCY_CONFIG.timezone}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
