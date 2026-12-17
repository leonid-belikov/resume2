"use client";

import { useEffect, useRef, useState } from "react";
import type { ViewMode } from "../_content/about";
import { portraitImages } from "../_content/portrait";
import { createPortraitRenderer, type PortraitRenderer } from "./createPortraitRenderer";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const TRANSITION_MS = 1400;
const FRAME_MS = 16;
const layerClass = "absolute inset-0 size-full object-contain";
const modes: ViewMode[] = ["before", "now"];

// The image the browser picked from srcSet, reloaded by its URL: naturalWidth of
// an image with srcSet is divided by the density and does not match the file.
async function loadPicked(img: HTMLImageElement) {
  await img.decode();
  const picked = new Image();
  picked.src = img.currentSrc;
  await picked.decode();
  return picked;
}

/**
 * `view` is the resting image: it gives the alt text and is what shows without animation.
 * `current` is the image to show now; when it changes, the canvas plays the transition.
 */
export default function Portrait({
  view,
  current = view,
  className = "",
}: {
  view: ViewMode;
  current?: ViewMode;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const [renderer, setRenderer] = useState<PortraitRenderer | null>(null);
  const [failed, setFailed] = useState(false);
  const [layer, setLayer] = useState<ViewMode | "canvas">(current);
  const progress = useRef(current === "now" ? 1 : 0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beforeRef = useRef<HTMLImageElement>(null);
  const nowRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const before = beforeRef.current;
    const now = nowRef.current;
    if (reduced || !canvas || !before || !now) return;

    let cancelled = false;
    let created: PortraitRenderer | undefined;
    const fail = () => {
      if (cancelled) return;
      setRenderer(null);
      setFailed(true);
    };
    const prepare = async () => {
      const gl = canvas.getContext("webgl2", { antialias: false, depth: false });
      if (!gl) throw new Error("WebGL2 is not available");
      const images = await Promise.all([loadPicked(before), loadPicked(now)]);
      if (cancelled) return;
      created = createPortraitRenderer(gl, ...images);
      setRenderer(created);
    };
    canvas.addEventListener("webglcontextlost", fail);
    prepare().catch(fail);
    return () => {
      cancelled = true;
      canvas.removeEventListener("webglcontextlost", fail);
      created?.dispose();
      setRenderer(null);
    };
  }, [reduced]);

  useEffect(() => {
    const target = current === "now" ? 1 : 0;
    if (!renderer || progress.current === target) return;

    let last: number | undefined;
    let frame = requestAnimationFrame(function step(time) {
      const change = (time - (last ?? time - FRAME_MS)) / TRANSITION_MS;
      last = time;
      progress.current =
        target === 1
          ? Math.min(1, progress.current + change)
          : Math.max(0, progress.current - change);
      renderer.draw(progress.current);
      if (progress.current === target) {
        setLayer(current);
        return;
      }
      setLayer("canvas");
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [renderer, current]);

  const visible = reduced || failed ? view : layer;

  return (
    <div className={`relative aspect-[4/5] w-full ${className}`}>
      {modes.map((mode) => {
        const { src, src2x, alt } = portraitImages[mode];
        const resting = mode === view;
        return (
          // next/image is not set up for this site, see CLAUDE.md.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={mode}
            ref={mode === "before" ? beforeRef : nowRef}
            src={src}
            srcSet={`${src} 1x, ${src2x} 2x`}
            alt={resting ? alt : ""}
            aria-hidden={!resting || undefined}
            // Without it the image may appear a frame after the canvas hides.
            decoding="sync"
            // Opacity keeps the alt text available during the transition. The
            // variants show the resting image before hydration.
            className={`${layerClass} ${visible === mode ? "opacity-100" : "opacity-0"} ${
              resting
                ? "motion-reduce:opacity-100 noscript:opacity-100"
                : "motion-reduce:opacity-0 noscript:opacity-0"
            }`}
          />
        );
      })}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none ${layerClass} ${visible === "canvas" ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
