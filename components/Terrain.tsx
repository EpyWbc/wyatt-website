"use client";

import { useEffect, useRef } from "react";

// Live topographic terrain: contour lines over a tilted plane, with a peak
// that rises under the cursor. Raw WebGL2, no 3D library.
const vert = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const frag = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;   // plane coords
uniform float uTime;
uniform float uRise;   // 0 -> 1 on load
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float d = 0.66 - uv.y;                  // depth: far at the top, near at the bottom
  vec2 P = vec2(uv.x, 1.0) / d;           // point on the tilted ground plane

  float h = fbm(P * 0.85 + vec2(0.0, uTime * 0.03));
  vec2 m = P - uMouse;
  h += 0.55 * exp(-dot(m, m) * 3.0);      // the cursor peak
  h *= uRise;

  float n = h * 16.0;
  float w = fwidth(n);
  float dist = abs(fract(n + 0.5) - 0.5);                      // distance to nearest contour
  float index = 1.0 - step(0.5, mod(floor(n + 0.5), 5.0));    // every 5th is an index contour
  float line = 1.0 - smoothstep(w * (0.4 + index * 0.5), w * (1.2 + index * 0.6), dist);

  float fog = smoothstep(7.0, 1.4, P.y);
  // faint hillshade from the upper left gives the surface volume
  vec3 nrm = normalize(vec3(-dFdx(h), -dFdy(h), 0.006));
  float shade = dot(nrm, normalize(vec3(-0.5, 0.6, 0.6))) * fog;
  vec3 paper = vec3(0.867, 0.882, 0.902);
  vec3 ink = vec3(0.067, 0.094, 0.153);
  vec3 blue = vec3(0.180, 0.231, 1.0);
  paper *= 0.97 + 0.05 * shade;
  vec3 col = mix(paper, mix(ink, blue, index), line * fog * mix(0.32, 0.85, index));
  outColor = vec4(col, 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

export function Terrain({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl2", { antialias: false });
    if (!gl) return; // no WebGL: the paper background stands in

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uMouse = u("uMouse"), uTime = u("uTime"), uRise = u("uRise");

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0.35, y: 1.6 };
    const mouse = { ...target };
    let visible = true, frame = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    // Project the pointer onto the same ground plane the shader uses.
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / r.height;
      const y = (r.height / 2 - (e.clientY - r.top)) / r.height;
      const d = 0.66 - y;
      if (d > 0.05) Object.assign(target, { x: x / d, y: 1 / d });
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      mouse.x += (target.x - mouse.x) * 0.06;
      mouse.y += (target.y - mouse.y) * 0.06;
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uTime, still ? 0 : t);
      gl.uniform1f(uRise, still ? 1 : 1 - Math.pow(1 - Math.min(t / 1.8, 1), 3));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !still) frame = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });

    resize();
    io.observe(canvas);
    addEventListener("resize", resize);
    if (!still) addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
