import { useEffect, useRef } from 'react';

export type BackdropEngine = 'shader' | 'matrix' | 'grid';

interface WebGLShaderCanvasProps {
  mode: BackdropEngine;
}

export function WebGLShaderCanvas({ mode }: WebGLShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (mode === 'grid') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (mode === 'matrix') {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);
      const fontSize = 13;
      let columns = Math.floor(width / fontSize);
      let drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -40));
      const chars = '01<>/{}[]HEARTCODE$*';

      const onResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        columns = Math.floor(width / fontSize);
        drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -40));
      };
      window.addEventListener('resize', onResize);

      let last = 0;
      let raf = 0;
      const drawMatrix = (t: number) => {
        if (!prefersReduced && t - last > 52) {
          last = t;
          ctx.fillStyle = 'rgba(7, 7, 10, 0.16)';
          ctx.fillRect(0, 0, width, height);
          ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
          ctx.fillStyle = '#f97316';
          ctx.globalAlpha = 0.16;
          for (let i = 0; i < drops.length; i++) {
            const ch = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
          }
          ctx.globalAlpha = 1;
        }
        raf = requestAnimationFrame(drawMatrix);
      };
      raf = requestAnimationFrame(drawMatrix);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', onResize);
      };
    }

    // Real-time GLSL WebGL Fluid Silk / Aurora Shader
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
    if (!gl) return;

    const vertSrc = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        vec2 st = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);
        vec2 mouseOffset = (u_mouse - 0.5) * 0.45;

        float t = u_time * 0.14;
        vec2 q = vec2(fbm(st + t + mouseOffset), fbm(st + vec2(5.2, 1.3) - t * 0.7));
        vec2 r = vec2(fbm(st + 2.4 * q + vec2(1.7, 9.2) + t * 0.4), fbm(st + 2.1 * q + vec2(8.3, 2.8)));
        float f = fbm(st + 1.8 * r);

        vec3 base = vec3(0.032, 0.032, 0.044);
        vec3 cobalt = vec3(0.07, 0.16, 0.36);
        vec3 amber = vec3(0.62, 0.25, 0.07);
        vec3 plum = vec3(0.28, 0.07, 0.24);

        vec3 col = mix(base, cobalt, smoothstep(0.25, 0.75, f) * 0.55);
        col = mix(col, plum, smoothstep(0.45, 0.9, r.x) * 0.42);
        col = mix(col, amber, smoothstep(0.58, 0.96, q.y * f * 1.45) * 0.52);

        float vignette = smoothstep(1.35, 0.18, length(uv - 0.5));
        col *= mix(0.45, 1.0, vignette);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(prog, 'u_res');
    const timeLoc = gl.getUniformLocation(prog, 'u_time');
    const mouseLoc = gl.getUniformLocation(prog, 'u_mouse');

    let mx = 0.5;
    let my = 0.5;
    let targetMx = 0.5;
    let targetMy = 0.5;

    const onResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetMx = e.clientX / Math.max(window.innerWidth, 1);
      targetMy = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    onResize();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove);

    let rafId = 0;
    const start = performance.now();

    const renderShader = (now: number) => {
      mx += (targetMx - mx) * 0.05;
      my += (targetMy - my) * 0.05;

      const elapsed = prefersReduced ? 1.5 : (now - start) / 1000;
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderShader);
      }
    };

    rafId = requestAnimationFrame(renderShader);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [mode]);

  if (mode === 'grid') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundColor: '#07070A',
          backgroundImage:
            'radial-gradient(circle at 20% 15%, rgba(249,115,22,0.09), transparent 45%), radial-gradient(circle at 80% 75%, rgba(37,99,235,0.08), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.028) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 48px 48px, 48px 48px',
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
