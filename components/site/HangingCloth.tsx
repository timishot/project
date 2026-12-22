"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, scroll } from "@/lib/scroll";

/**
 * A project screenshot printed on cloth and pegged to a line.
 * The top edge is fixed; the rest swings on a spring driven by scroll speed.
 * The image is redrawn in thin rows, each shifted a little more than the last.
 */
export default function HangingCloth({
  src,
  alt,
  index,
}: {
  src: string;
  alt: string;
  index: number;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return; // The plain image stays in place.
    const img = imgRef.current!;
    const canvas = canvasRef.current!;
    const box = canvas.parentElement!;
    const c = canvas.getContext("2d");
    if (!c) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, pad = 0;
    let ready = false, visible = false;
    let bend = 0, speed = 0, gust = 0;

    const draw = (time: number) => {
      c.clearRect(0, 0, canvas.width, canvas.height);
      const step = 2;
      const scale = img.naturalHeight / h;
      const ripple = 1.5 * dpr + Math.abs(bend) * 0.1 + gust * 7 * dpr;
      const offset = (y: number) =>
        bend * y * y + Math.sin(y * 5.5 - time * 2.6 + index * 2) * ripple * y;

      for (let row = 0; row < h; row += step) {
        const y = row / h;
        const x = pad + offset(y);
        const rows = Math.min(step, h - row);
        c.drawImage(img, 0, row * scale, img.naturalWidth, rows * scale, x, row, w, rows);
        // Light catches the parts of the fold that face it
        const slope = ((offset(y + 0.02) - offset(y)) / 0.02 / w) * 1.5;
        if (Math.abs(slope) > 0.004) {
          c.fillStyle =
            slope > 0
              ? `rgba(255,255,255,${Math.min(slope, 0.22)})`
              : `rgba(12,18,70,${Math.min(-slope, 0.3)})`;
          c.fillRect(x, row, w, rows);
        }
      }
    };

    const resize = () => {
      const width = box.clientWidth;
      const height = box.clientHeight;
      const side = Math.min(90, width * 0.08);
      w = Math.round(width * dpr);
      h = Math.round(height * dpr);
      pad = Math.round(side * dpr);
      canvas.width = w + pad * 2;
      canvas.height = h;
      canvas.style.width = `${width + side * 2}px`;
      canvas.style.left = `${-side}px`;
      if (ready) draw(gsap.ticker.time);
    };

    const start = () => {
      ready = true;
      resize();
      box.classList.add("is-cloth");
    };
    if (img.complete && img.naturalWidth) start();
    else img.addEventListener("load", start, { once: true });

    const tick = (time: number, delta: number) => {
      if (!ready || !visible) return;
      const dt = Math.min(delta, 34) / 1000;
      const max = pad * 0.85;
      const target = gsap.utils.clamp(-max, max, scroll.velocity * 1.7 * dpr);
      const stiffness = 52 + (index % 3) * 9; // no two cloths swing in step
      speed += ((target - bend) * stiffness - speed * 5.2) * dt;
      bend = gsap.utils.clamp(-max, max, bend + speed * dt);
      gust *= Math.exp(-dt * 1.6);
      draw(time);
    };
    gsap.ticker.add(tick);

    const onEnter = () => (gust = 1);
    box.addEventListener("pointerenter", onEnter);

    const sizes = new ResizeObserver(resize);
    sizes.observe(box);
    const seen = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
      { rootMargin: "10%" }
    );
    seen.observe(box);

    return () => {
      gsap.ticker.remove(tick);
      img.removeEventListener("load", start);
      box.removeEventListener("pointerenter", onEnter);
      box.classList.remove("is-cloth");
      sizes.disconnect();
      seen.disconnect();
    };
  }, [index]);

  return (
    <div className="hanging">
      {/* Drawn to canvas at its own size, so next/image would add nothing here. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} src={src} alt={alt} width={1520} height={800} />
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="peg" aria-hidden="true" />
      <span className="peg peg-right" aria-hidden="true" />
    </div>
  );
}
