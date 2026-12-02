"use client";

/**
 * The velocity bus (V3 P1). ONE shared, per-frame motion signal read off the
 * page's native scroll and broadcast to everything that should "move with the page" — the
 * shader uniforms of the Flow image and Latent field canvases (plan.md S2, "one velocity bus").
 *
 * Design: imperative, NOT React state. Consumers subscribe a per-frame callback
 * and write to the DOM / uniforms directly (style writes, gsap.quickTo) — so the
 * bus drives 60fps motion without ever re-rendering React. `velocity` is smoothed
 * (eased toward the raw scroll velocity) and decays to 0 when scrolling stops, so
 * a consumer can lerp without bookkeeping.
 *
 * The scroll listener runs only while there is at least one subscriber. The
 * decay tick rides the GSAP ticker only while the signal is moving: once it has
 * decayed to rest, listeners get one final 0 and the tick stops until the next
 * scroll (HM-24), so an idle page calls nobody.
 */
import { gsap } from "@/lib/gsap";

export type VelocitySignal = {
  /** Smoothed, signed scroll velocity (eased toward raw, decays to 0 at rest). */
  velocity: number;
  /** Page scroll progress, 0..1. */
  progress: number;
  /** Scroll direction: -1 up, 1 down, 0 at rest. */
  direction: number;
};

const signal: VelocitySignal = { velocity: 0, progress: 0, direction: 0 };
let rawVelocity = 0;
const listeners = new Set<(s: VelocitySignal) => void>();
let running = false;
let ticking = false;

function startTick() {
  if (ticking) return;
  ticking = true;
  gsap.ticker.add(tick);
}

function tick() {
  signal.velocity += (rawVelocity - signal.velocity) * 0.18;
  rawVelocity *= 0.9; // decay so a scroll-stop eases the signal back to rest
  const atRest = Math.abs(signal.velocity) < 0.0005 && Math.abs(rawVelocity) < 0.0005;
  if (atRest) {
    signal.velocity = 0;
    rawVelocity = 0;
    signal.direction = 0;
  }
  for (const l of listeners) l(signal);
  if (atRest) {
    gsap.ticker.remove(tick);
    ticking = false;
  }
}

// Native scroll source: raw velocity in px per 60 Hz frame (the unit the
// consumers were tuned for), plus progress and direction.
let lastY = 0;
let lastT = 0;
function onScroll() {
  const y = window.scrollY;
  const t = performance.now();
  const frames = Math.max((t - lastT) / (1000 / 60), 1);
  const dy = y - lastY;
  rawVelocity = dy / frames;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  signal.progress = max > 0 ? y / max : 0;
  signal.direction = Math.sign(dy);
  lastY = y;
  lastT = t;
  startTick();
}

/** Current snapshot (mutated in place; treat as read-only). */
export function getVelocitySignal(): Readonly<VelocitySignal> {
  return signal;
}

/** Live subscriber count — dev leak tripwire only. */
export function velocityListenerCount() {
  return listeners.size;
}

/**
 * Subscribe a per-frame callback to the bus (imperative; not a React hook). For
 * non-React consumers — the shader uniforms, an R3F useFrame bridge, etc. Returns
 * an unsubscribe fn. The decay tick runs only while there is >=1 subscriber and
 * the signal is moving.
 */
export function subscribeVelocity(cb: (s: VelocitySignal) => void) {
  listeners.add(cb);
  if (!running) {
    lastY = window.scrollY;
    lastT = performance.now();
    const max = document.documentElement.scrollHeight - window.innerHeight;
    signal.progress = max > 0 ? lastY / max : 0;
    window.addEventListener("scroll", onScroll, { passive: true });
    running = true;
  }
  startTick(); // one tick so the new subscriber gets the current signal
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && running) {
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(tick);
      ticking = false;
      running = false;
    }
  };
}
