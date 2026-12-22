"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/scroll";

/**
 * A length of indigo cloth in a dye bath, drawn in WebGL.
 * Motifs are resist-dyed (pale on indigo, like Nigerian adire) and everything
 * under the dye line is solid colour, which is where the page text sits.
 *
 * mode "lift": the cloth rises out of the dye on load, then sinks on scroll.
 * mode "dip":  the dye rises over the cloth as the section scrolls in.
 */

const VERT = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTile, uTime, uDye, uPush;
uniform vec2 uMouse;
out vec4 outColor;

const vec3 DYE = vec3(0.086, 0.125, 0.420);
const vec3 CLOTH = vec3(0.145, 0.224, 0.690);
const vec3 PALE = vec3(0.880, 0.915, 0.975);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 7.0) * 0.3 + noise(p * 4.3 + 19.0) * 0.15;
}

// Repeating band, 1 inside. "aa" is the width of one pixel in the same units.
float band(float v, float w, float aa) {
  float d = abs(fract(v) - 0.5);
  return 1.0 - smoothstep(w - aa, w + aa, d);
}
float disc(float d, float r, float aa) { return 1.0 - smoothstep(r - aa, r + aa, d); }

float motif(vec2 f, float kind, float aa) {
  float r = length(f);
  float a = atan(f.y, f.x);
  if (kind < 1.0) return band(r * 8.0, 0.25, aa * 8.0) * disc(r, 0.435, aa);
  if (kind < 2.0) {
    float rays = band(a / 6.28318 * 20.0, 0.25, aa * 3.2 / max(r, 0.08));
    float ring = disc(r, 0.42, aa) - disc(r, 0.17, aa);
    return max(rays * ring, disc(r, 0.10, aa));
  }
  if (kind < 3.0) {
    vec2 g = fract((f + 0.5) * 6.0) - 0.5;
    return disc(length(g), 0.3, aa * 6.0);
  }
  if (kind < 4.0) return band((abs(f.x) + abs(f.y)) * 6.0, 0.25, aa * 8.5);
  if (kind < 5.0) return band((f.y + abs(f.x)) * 6.0, 0.22, aa * 8.5);
  if (kind < 6.0) return band(r * 7.0 - a / 6.28318, 0.24, aa * 8.0) * disc(r, 0.44, aa);
  // Four leaves
  vec2 q = abs(f) - 0.21;
  q = vec2(q.x + q.y, q.x - q.y) * 0.7071;
  float leaf = length(vec2(q.x * 0.72, abs(q.y) + 0.16)) - 0.235;
  float vein = smoothstep(0.012 - aa, 0.012 + aa, abs(q.y));
  return (1.0 - smoothstep(-aa, aa, leaf)) * vein;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  // Everything well under the dye line is flat colour, so skip the pattern
  if (frag.y / uRes.y < uDye - 0.1) { outColor = vec4(DYE, 1.0); return; }
  vec2 p = frag / uTile;
  float aa = 1.2 / uTile;

  // Slow folds, plus a dent that follows the cursor
  p += 0.05 * vec2(sin(p.y * 1.1 + uTime * 0.45), cos(p.x * 0.9 + uTime * 0.35));
  vec2 toMouse = p - uMouse / uTile;
  float dent = exp(-dot(toMouse, toMouse) * 0.55) * uPush;
  p -= toMouse * dent * 0.42;

  vec2 id = floor(p);
  vec2 f = fract(p) - 0.5;
  float edge = max(abs(f.x), abs(f.y));
  float border = smoothstep(0.476 - aa, 0.476 + aa, edge);

  // Hand-made wobble, and motifs that turn when touched
  f += (vec2(noise(p * 9.0), noise(p * 9.0 + 31.0)) - 0.5) * 0.022;
  float turn = dent * 1.3;
  f = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * f;

  float kind = hash(id + 3.7) * 7.0;
  float m = motif(f, kind, aa) * (1.0 - step(0.45, edge));
  m = max(m, border * 0.85);

  float soak = fbm(p * 1.4 + 4.0);
  float shade = sin(p.x * 0.9 + p.y * 0.55 + uTime * 0.4) * 0.5 + 0.5;
  vec3 col = CLOTH * (0.82 + 0.3 * soak) * (0.9 + 0.16 * shade);
  col = mix(col, PALE * (0.92 + 0.08 * shade), m * (0.55 + 0.45 * smoothstep(0.25, 0.6, soak)));
  col += dent * 0.05;

  // Dye line: threads wick the colour upward unevenly
  float y = frag.y / uRes.y;
  float wick = (fbm(vec2(frag.x / uTile * 1.6, 2.0)) - 0.5) * 0.10
             + (noise(vec2(frag.x / uTile * 16.0, y * 3.0)) - 0.5) * 0.035
             + sin(frag.x / uTile * 0.8 + uTime * 0.6) * 0.006;
  float h = y - uDye - wick;
  float wet = 1.0 - smoothstep(-0.015, 0.13, h);
  col = mix(col, DYE, 1.0 - pow(1.0 - wet, 1.7));

  outColor = vec4(col, 1.0);
}`;

export default function DyedCloth({ mode }: { mode: "lift" | "dip" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const canvas = ref.current!;
    const section = canvas.parentElement!;
    const line = section.querySelector<HTMLElement>("[data-dye-line]")!;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
    if (!gl) return; // The section keeps its solid indigo background.

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Cloth shader:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "a");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uRes = u("uRes"), uTile = u("uTile"), uTime = u("uTime");
    const uDye = u("uDye"), uPush = u("uPush"), uMouse = u("uMouse");

    const still = prefersReducedMotion();
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const FULL = 1.12; // dye level that covers the whole cloth
    let rest = 0.5; // dye level just above the text
    const state = { intro: mode === "lift" && !still ? 1 : 0, scroll: 0 };
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, push: 0, target: 0 };
    let visible = true;
    // On slow graphics the cloth drops resolution, then stops idling and only
    // redraws when the dye or the cursor moves.
    let frameTime = 16, sampled = 0, calm = false, drawnLevel = -1;

    const dyeLevel = () =>
      mode === "lift"
        ? rest + (FULL - rest) * Math.max(state.intro, state.scroll)
        : still
          ? rest
          : -0.15 + (rest + 0.15) * state.scroll;

    const draw = (time: number) => {
      const level = dyeLevel();
      drawnLevel = level;
      gl.uniform1f(uTime, time);
      gl.uniform1f(uDye, level);
      gl.uniform1f(uPush, mouse.push);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      const { width, height, bottom } = section.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTile, Math.max(118, Math.min(210, width / 7)) * dpr);
      rest = (bottom - line.getBoundingClientRect().top) / height + 0.015;
      draw(gsap.ticker.time);
    };
    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(section);
    sizes.observe(line);

    if (still) return () => sizes.disconnect();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      const inside = e.clientY > box.top && e.clientY < box.bottom;
      mouse.tx = (e.clientX - box.left) * dpr;
      mouse.ty = (box.bottom - e.clientY) * dpr;
      if (mouse.push < 0.02) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
      mouse.target = inside ? 1 : 0;
    };
    const onLeave = () => (mouse.target = 0);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    const tick = (time: number, delta: number) => {
      if (!visible) return;
      // Gaps over 90ms are a throttled background tab, not slow graphics.
      if (delta < 90) {
        frameTime += (delta - frameTime) * 0.1;
        sampled++;
      }
      if (!calm && sampled > 40 && frameTime > 26) {
        sampled = 0;
        if (dpr > 0.5) {
          dpr = Math.max(0.5, dpr * 0.65);
          resize();
        } else calm = true;
      }
      const k = 1 - Math.exp(-delta * 0.006);
      mouse.x += (mouse.tx - mouse.x) * k;
      mouse.y += (mouse.ty - mouse.y) * k;
      mouse.push += (mouse.target - mouse.push) * k * 0.7;
      if (calm && mouse.push < 0.02 && Math.abs(dyeLevel() - drawnLevel) < 0.001) return;
      draw(time);
    };
    gsap.ticker.add(tick);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    seen.observe(section);

    const ctx = gsap.context(() => {
      if (mode === "lift") {
        gsap.to(state, { intro: 0, duration: 2.4, delay: 0.25, ease: "power3.inOut" });
      }
      gsap.to(state, {
        scroll: 1,
        ease: "none",
        scrollTrigger:
          mode === "lift"
            ? { trigger: section, start: "top top", end: "bottom 35%", scrub: true }
            : { trigger: section, start: "top 70%", end: "bottom bottom", scrub: true },
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      seen.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [mode]);

  return <canvas className="dyed-cloth" ref={ref} aria-hidden="true" />;
}
