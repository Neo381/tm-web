"use client";

import { useEffect, useRef } from "react";

interface StageSpotlightCanvasProps {
  lit: boolean;
  reduceMotion: boolean;
}

const VERTEX_SHADER = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

/**
 * Deep-navy volumetric stage spotlight shader:
 * crisp cobalt/ice-blue dual beams + bright twinkling light particles on deep navy (#0b1f3a).
 */
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uReveal;
uniform float uCursor;

out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  float unit = min(uRes.x, uRes.y);
  vec2 p = frag / unit;
  vec2 size = uRes / unit;
  vec2 mouse = uMouse * size;
  float t = uTime;

  float sway = sin(t * 0.16) * 0.045 + (uMouse.x - 0.5) * 0.14 * uCursor;
  float open = smoothstep(0.0, 1.0, uReveal);

  // Left-top primary stage spotlight
  vec2 dir1 = normalize(vec2(0.42 + sway, -1.0));
  vec2 orig1 = vec2(size.x * 0.20, size.y + 0.22);
  vec2 d1 = p - orig1;
  float along1 = dot(d1, dir1);
  float across1 = dot(d1, vec2(-dir1.y, dir1.x));
  float width1 = (0.19 + along1 * 0.27) * mix(0.06, 1.0, open);
  float shape1 = smoothstep(width1, width1 * 0.2, abs(across1))
    * smoothstep(0.0, 0.28, along1)
    * exp(-along1 * 0.42)
    * open;

  // Right-top counter stage spotlight
  vec2 dir2 = normalize(vec2(-0.40 + sway * 0.75, -1.0));
  vec2 orig2 = vec2(size.x * 0.80, size.y + 0.24);
  vec2 d2 = p - orig2;
  float along2 = dot(d2, dir2);
  float across2 = dot(d2, vec2(-dir2.y, dir2.x));
  float width2 = (0.18 + along2 * 0.25) * mix(0.06, 1.0, open);
  float shape2 = smoothstep(width2, width2 * 0.22, abs(across2))
    * smoothstep(0.0, 0.28, along2)
    * exp(-along2 * 0.46)
    * open * 0.82;

  float shape = clamp(shape1 + shape2, 0.0, 1.25);

  float beam = 0.0;
  float dust = 0.0;

  if (shape > 0.002) {
    float haze = fbm(p * vec2(2.1, 2.9) + vec2(t * 0.04, -t * 0.055));
    float shafts = noise(vec2((across1 - across2) * 12.0, t * 0.14));
    beam = shape * (0.52 + 0.85 * haze) * (0.72 + 0.48 * shafts);
  }

  // Luminous stage dust particles — visible across the upper stage & brightest inside the beams
  for (int l = 0; l < 3; l++) {
    float fl = float(l);
    float scale = 14.0 + fl * 11.0;
    vec2 q = p * scale;
    q.y -= t * (0.24 + fl * 0.14);
    q.x += sin(t * 0.26 + fl * 2.1 + q.y * 0.08) * 0.55;
    vec2 id = floor(q);
    vec2 f = fract(q) - 0.5;
    float h = hash(id + fl * 17.3);
    vec2 offset = vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5;
    float r = length(f - offset * 0.65);
    float twinkle = 0.45 + 0.55 * sin(t * (1.2 + h * 2.2) + h * 31.0);
    float particle = step(0.84, h) * smoothstep(mix(0.06, 0.15, h), 0.0, r) * twinkle;
    dust += particle * (1.0 - fl * 0.22);
  }
  dust *= (0.16 + 0.95 * smoothstep(0.02, 0.4, shape)) * open;

  // Pointer-following stage light glow
  vec2 mVec = p - mouse;
  float pointerGlow = exp(-dot(mVec, mVec) * 5.2) * uCursor * open;

  // Deep navy base (#0b1f3a) + electric stage blue beam + crisp white-ice particles
  vec3 baseCol = vec3(0.043, 0.122, 0.227);
  vec3 beamCol = vec3(0.24, 0.56, 1.0);
  vec3 moteCol = vec3(0.86, 0.94, 1.0);

  vec3 col = baseCol
    + beamCol * (beam * 0.34 + pointerGlow * 0.12)
    + moteCol * (dust * 0.85);

  // Subtle vignette so edges stay anchored in deep navy
  col *= mix(0.76, 1.0, smoothstep(1.3, 0.35, length((uv - 0.5) * vec2(1.15, 1.0))));
  // Fine film grain to avoid banding
  col += (hash(frag + fract(t * 7.1) * 91.0) - 0.5) * 0.016;

  fragColor = vec4(col, 1.0);
}`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function StageSpotlightCanvas({
  lit,
  reduceMotion,
}: StageSpotlightCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flagsRef = useRef({ lit, reduceMotion });
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    flagsRef.current = { lit, reduceMotion };
    syncRef.current();
  }, [lit, reduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let teardown = () => {};

    const setup = () => {
      const gl = canvas.getContext("webgl2", {
        antialias: false,
        alpha: false,
        powerPreference: "low-power",
      });
      if (!gl) return () => {};

      const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      const program = gl.createProgram();
      const vao = gl.createVertexArray();

      if (!vertex || !fragment || !program) return () => {};

      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        return () => {};
      }

      gl.useProgram(program);
      gl.bindVertexArray(vao);

      const uRes = gl.getUniformLocation(program, "uRes");
      const uTime = gl.getUniformLocation(program, "uTime");
      const uMouse = gl.getUniformLocation(program, "uMouse");
      const uReveal = gl.getUniformLocation(program, "uReveal");
      const uCursor = gl.getUniformLocation(program, "uCursor");

      const target = { x: 0.5, y: 0.72 };
      const mouse = { ...target };
      const rect = { left: 0, top: 0, width: 1, height: 1 };
      let frame = 0;
      let visible = true;
      let last = performance.now();
      let time = 0;
      let openedAt: number | null = null;
      let stale = false;

      const resize = () => {
        const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.8;
        const width = Math.max(1, Math.round(canvas.clientWidth * scale));
        const height = Math.max(1, Math.round(canvas.clientHeight * scale));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
        }
        gl.uniform2f(uRes, width, height);
      };

      const measure = () => {
        const box = canvas.getBoundingClientRect();
        stale = false;
        rect.left = box.left;
        rect.top = box.top;
        rect.width = box.width || 1;
        rect.height = box.height || 1;
      };

      const markStale = () => {
        stale = true;
      };

      const draw = (now: number) => {
        const { lit: isLit, reduceMotion: still } = flagsRef.current;
        time += Math.min(now - last, 50) * 0.001;
        last = now;

        mouse.x += (target.x - mouse.x) * 0.045;
        mouse.y += (target.y - mouse.y) * 0.045;

        if (isLit && openedAt === null) openedAt = time;
        const opening = openedAt === null ? 0 : (time - openedAt) / 1.35;

        gl.uniform1f(uTime, still ? 8 : time);
        gl.uniform1f(uReveal, still ? 1 : Math.min(1, Math.max(0, opening)));
        gl.uniform1f(uCursor, finePointer && !still ? 0.65 : 0);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const loop = (now: number) => {
        draw(now);
        frame = requestAnimationFrame(loop);
      };

      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
      };

      const sync = () => {
        const { lit: isLit, reduceMotion: still } = flagsRef.current;
        const run = isLit && !still && visible && !document.hidden;
        if (run && !frame) {
          last = performance.now();
          frame = requestAnimationFrame(loop);
        } else if (!run && frame) {
          stop();
        }
        if (!run) draw(performance.now());
      };

      const handlePointer = (event: PointerEvent) => {
        if (!finePointer || flagsRef.current.reduceMotion) return;
        if (stale) measure();
        target.x = (event.clientX - rect.left) / rect.width;
        target.y = 1 - (event.clientY - rect.top) / rect.height;
      };

      const resizeObserver = new ResizeObserver(() => {
        resize();
        measure();
        if (!frame) draw(performance.now());
      });

      const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });

      resize();
      measure();
      draw(performance.now());
      canvas.dataset.ready = "true";
      syncRef.current = sync;
      sync();

      resizeObserver.observe(canvas);
      viewObserver.observe(canvas);
      document.addEventListener("visibilitychange", sync);
      window.addEventListener("scroll", markStale, { passive: true });
      window.addEventListener("pointermove", handlePointer, { passive: true });

      return () => {
        stop();
        syncRef.current = () => {};
        resizeObserver.disconnect();
        viewObserver.disconnect();
        document.removeEventListener("visibilitychange", sync);
        window.removeEventListener("scroll", markStale);
        window.removeEventListener("pointermove", handlePointer);
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
        gl.deleteShader(vertex);
        gl.deleteShader(fragment);
      };
    };

    const handleLost = (event: Event) => {
      event.preventDefault();
      teardown();
      teardown = () => {};
    };
    const handleRestored = () => {
      teardown = setup();
    };

    teardown = setup();
    canvas.addEventListener("webglcontextlost", handleLost);
    canvas.addEventListener("webglcontextrestored", handleRestored);

    return () => {
      teardown();
      canvas.removeEventListener("webglcontextlost", handleLost);
      canvas.removeEventListener("webglcontextrestored", handleRestored);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Fallback spotlight glow if WebGL2 is unavailable */}
      <div
        style={{
          background:
            "conic-gradient(from 154deg at 50% -5%, transparent 0deg, rgba(84, 156, 255, 0.24) 22deg, rgba(11, 67, 168, 0.16) 38deg, transparent 58deg)",
        }}
        className="absolute -top-24 left-1/2 h-[560px] w-[1200px] -translate-x-1/2 blur-2xl"
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100"
      />
    </div>
  );
}
