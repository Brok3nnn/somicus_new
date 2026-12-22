"use client";

import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;

varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_canvasSize;
uniform vec2 u_imgSize;
uniform vec2 u_objPos;
uniform sampler2D u_mask;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm2(vec2 p) {
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  float v = 0.62 * noise(p);
  p = rot * p * 2.03 + vec2(11.7, 7.3);
  v += 0.38 * noise(p);
  return v;
}

float fbm3(vec2 p) {
  float value = 0.0;
  float amp = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    value += amp * noise(p);
    p = rot * p * 2.03 + vec2(11.7, 7.3);
    amp *= 0.5;
  }
  return value;
}

vec2 coverUV(vec2 topUv, vec2 canvasSize, vec2 imgSize, vec2 objPos) {
  float canvasAspect = canvasSize.x / max(canvasSize.y, 1.0);
  float imgAspect = imgSize.x / max(imgSize.y, 1.0);
  vec2 scale = canvasAspect > imgAspect
    ? vec2(1.0, imgAspect / canvasAspect)
    : vec2(canvasAspect / imgAspect, 1.0);
  return (topUv - objPos) * scale + objPos;
}

void main() {
  vec2 topUv = vec2(v_uv.x, 1.0 - v_uv.y);
  vec2 imgUv = coverUV(topUv, u_canvasSize, u_imgSize, u_objPos);

  float mask = texture2D(u_mask, clamp(imgUv, 0.0, 1.0)).r;
  if (mask < 0.01) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec2 aspectUv = vec2(imgUv.x * (u_imgSize.x / u_imgSize.y), imgUv.y);
  float t = u_time;

  // Slow organic domain warp so mist continuously changes shape
  vec2 warpA = vec2(
    fbm2(aspectUv * 1.3 + vec2(t * 0.020, -t * 0.007)),
    fbm2(aspectUv * 1.3 + vec2(-t * 0.013, t * 0.011) + vec2(5.2, 1.3))
  );

  // Layer 1: Broad slow mist bank drifting across ridges and sky
  vec2 p1 = aspectUv * vec2(1.8, 1.4) - vec2(t * 0.044, -t * 0.009) + (warpA - 0.5) * 0.6;
  float fog1 = smoothstep(0.32, 0.82, fbm3(p1));

  // Layer 2: Finer faster wisps moving in roughly the same direction through valleys
  vec2 p2 = aspectUv * vec2(3.5, 2.7) - vec2(t * 0.082, -t * 0.018) + (warpA - 0.5) * 0.38;
  float fog2 = smoothstep(0.36, 0.84, fbm3(p2));

  float density = (fog1 * 0.58 + fog2 * 0.48) * mask;

  // Keep left text zone calm and clear; fade out cleanly near bottom edge
  float textCalm = mix(0.55, 1.0, smoothstep(0.10, 0.55, topUv.x));
  float bottomFade = 1.0 - smoothstep(0.78, 0.94, topUv.y);
  density *= textCalm * bottomFade;

  // Cool blue-teal mist tones sampled from hero-bg.jpg (never pure white)
  vec3 deepMist = vec3(0.45, 0.58, 0.62);
  vec3 lightMist = vec3(0.62, 0.73, 0.75);
  vec3 color = mix(deepMist, lightMist, clamp(fog2 * 0.85, 0.0, 1.0));

  float alpha = clamp(density * 0.28, 0.0, 0.28);
  // Premultiplied alpha output for artifact-free compositing across Safari, Chrome, and Firefox
  gl_FragColor = vec4(color * alpha, alpha);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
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

export function HeroFogCanvas({
  imageLoaded,
  paused,
  onAvailabilityChange,
}: {
  imageLoaded: boolean;
  paused: boolean;
  onAvailabilityChange?: (available: boolean) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (!imageLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      onAvailabilityChange?.(false);
      return;
    }

    let disposed = false;
    let cleanupWebGL: (() => void) | null = null;
    let startTimer = 0;
    let idleId: number | null = null;

    const boot = () => {
      if (disposed) return;

      const gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: true,
        powerPreference: "low-power",
        failIfMajorPerformanceCaveat: true,
      });

      if (!gl) {
        onAvailabilityChange?.(false);
        return;
      }

      const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!vert || !frag) {
        onAvailabilityChange?.(false);
        return;
      }

      const program = gl.createProgram();
      if (!program) {
        onAvailabilityChange?.(false);
        return;
      }
      gl.attachShader(program, vert);
      gl.attachShader(program, frag);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        onAvailabilityChange?.(false);
        return;
      }

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW,
      );

      const aPos = gl.getAttribLocation(program, "a_pos");
      const uTime = gl.getUniformLocation(program, "u_time");
      const uCanvasSize = gl.getUniformLocation(program, "u_canvasSize");
      const uImgSize = gl.getUniformLocation(program, "u_imgSize");
      const uObjPos = gl.getUniformLocation(program, "u_objPos");
      const uMask = gl.getUniformLocation(program, "u_mask");

      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      let contextLost = false;
      let maskReady = false;
      let inView = true;
      let rafId = 0;
      let simTime = 14.0;
      let lastStamp = 0;
      let cssW = 1;
      let cssH = 1;

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        cssW = Math.max(1, rect.width);
        cssH = Math.max(1, rect.height);
        const isSmall = window.innerWidth < 768;
        const dpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1.25 : 1.5);
        const scale = isSmall ? 0.38 : 0.5;
        const targetW = Math.max(1, Math.round(cssW * dpr * scale));
        const targetH = Math.max(1, Math.round(cssH * dpr * scale));
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
      };

      const draw = () => {
        if (disposed || contextLost || !maskReady) return;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(uMask, 0);
        gl.uniform1f(uTime, simTime);
        gl.uniform2f(uCanvasSize, cssW, cssH);
        gl.uniform2f(uImgSize, 1344.0, 756.0);
        gl.uniform2f(uObjPos, 0.5, 0.5);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      };

      const tick = (now: number) => {
        if (disposed) return;
        rafId = window.requestAnimationFrame(tick);

        if (contextLost || !maskReady || !inView || document.hidden || pausedRef.current) {
          lastStamp = now;
          return;
        }

        if (lastStamp === 0) {
          lastStamp = now;
          draw();
          return;
        }

        const deltaMs = now - lastStamp;
        if (deltaMs < 33) return;
        lastStamp = now;

        simTime += Math.min(deltaMs, 100) * 0.001;
        draw();
      };

      const maskImg = new Image();
      maskImg.decoding = "async";
      maskImg.onload = () => {
        if (disposed || contextLost) return;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, maskImg);
        maskReady = true;
        resize();
        draw();
        setReady(true);
        onAvailabilityChange?.(true);
        rafId = window.requestAnimationFrame(tick);
      };
      maskImg.onerror = () => {
        onAvailabilityChange?.(false);
      };
      maskImg.src = "/hero-fog-mask.png";

      const resizeObserver = new ResizeObserver(() => {
        resize();
        draw();
      });
      resizeObserver.observe(canvas);

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 },
      );
      intersectionObserver.observe(canvas);

      const onContextLost = (event: Event) => {
        event.preventDefault();
        contextLost = true;
        setReady(false);
        onAvailabilityChange?.(false);
      };
      canvas.addEventListener("webglcontextlost", onContextLost);

      cleanupWebGL = () => {
        window.cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        canvas.removeEventListener("webglcontextlost", onContextLost);
        gl.deleteTexture(texture);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
      };
    };

    const scheduleBoot = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => boot(), { timeout: 1400 });
      } else {
        startTimer = window.setTimeout(boot, 500);
      }
    };
    startTimer = window.setTimeout(scheduleBoot, 450);

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        disposed = true;
        cleanupWebGL?.();
        cleanupWebGL = null;
        setReady(false);
        onAvailabilityChange?.(false);
      }
    };
    mq.addEventListener("change", onMotionChange);

    return () => {
      disposed = true;
      window.clearTimeout(startTimer);
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      cleanupWebGL?.();
      mq.removeEventListener("change", onMotionChange);
    };
  }, [imageLoaded, onAvailabilityChange]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-1000 ease-out ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
