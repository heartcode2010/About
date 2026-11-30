import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { GLOBE_SKILLS } from '../data/portfolioData';

interface SpherePoint {
  text: string;
  x: number;
  y: number;
  z: number;
  projX: number;
  projY: number;
  scale: number;
  accent: boolean;
}

export function SkillGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = container.clientWidth || 420;
    let height = 360;
    let radius = Math.min(width, height) * 0.36;

    const setupSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth || 420;
      height = 360;
      radius = Math.min(width, height) * 0.36;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupSize();

    const points: SpherePoint[] = GLOBE_SKILLS.map((skill, idx) => {
      const phi = Math.acos(-1 + (2 * idx) / GLOBE_SKILLS.length);
      const theta = Math.sqrt(GLOBE_SKILLS.length * Math.PI) * phi;
      return {
        text: skill,
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        projX: 0,
        projY: 0,
        scale: 1,
        accent: idx % 3 === 0,
      };
    });

    let rotX = prefersReducedMotion ? 0 : 0.0022;
    let rotY = prefersReducedMotion ? 0 : 0.0042;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        rotY = dx * 0.0045;
        rotX = -dy * 0.0045;
        prevX = e.clientX;
        prevY = e.clientY;
      } else if (!prefersReducedMotion) {
        const mx = e.clientX - rect.left - width / 2;
        const my = e.clientY - rect.top - height / 2;
        rotY = mx * 0.000025;
        rotX = -my * 0.000025;
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('resize', setupSize);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const focalLength = 320;
      const cx = width / 2;
      const cy = height / 2;

      const activeRotX = pausedRef.current && !isDragging ? 0 : rotX;
      const activeRotY = pausedRef.current && !isDragging ? 0 : rotY;

      for (const p of points) {
        const cosX = Math.cos(activeRotX);
        const sinX = Math.sin(activeRotX);
        const y1 = p.y * cosX - p.z * sinX;
        const z1 = p.y * sinX + p.z * cosX;
        p.y = y1;
        p.z = z1;

        const cosY = Math.cos(activeRotY);
        const sinY = Math.sin(activeRotY);
        const x2 = p.x * cosY + p.z * sinY;
        const z2 = -p.x * sinY + p.z * cosY;
        p.x = x2;
        p.z = z2;

        const scale = focalLength / (focalLength + p.z + radius);
        p.projX = cx + p.x * scale;
        p.projY = cy + p.y * scale;
        p.scale = scale;
      }

      const sorted = [...points].sort((a, b) => a.z - b.z);

      ctx.lineWidth = 0.6;
      for (let i = 0; i < sorted.length; i++) {
        for (let j = i + 1; j < sorted.length; j++) {
          const dx = sorted[i].x - sorted[j].x;
          const dy = sorted[i].y - sorted[j].y;
          const dz = sorted[i].z - sorted[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < radius * 0.82) {
            const alpha = (1 - dist / (radius * 0.82)) * 0.18 * ((sorted[i].scale + sorted[j].scale) / 2);
            ctx.strokeStyle = `rgba(249, 115, 22, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(sorted[i].projX, sorted[i].projY);
            ctx.lineTo(sorted[j].projX, sorted[j].projY);
            ctx.stroke();
          }
        }
      }

      for (const p of sorted) {
        const depthAlpha = Math.max(0.22, (p.z + radius) / (2 * radius));
        const fontSize = Math.max(10, Math.round(13 * p.scale));
        ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
        ctx.fillStyle = p.accent ? '#fb923c' : '#e4e4e7';
        ctx.globalAlpha = depthAlpha;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.text, p.projX, p.projY);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', setupSize);
    };
  }, []);

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-800 bg-[#111114] p-6">
      <div className="flex items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
        <div>
          <h3 className="font-display text-base font-semibold text-zinc-100">
            Interactive Stack Constellation
          </h3>
          <p className="text-xs text-zinc-400">Drag or move pointer to rotate</p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Resume rotation' : 'Pause rotation'}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>

      <div ref={containerRef} className="relative w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D stack visualization"
          className="block w-full cursor-grab active:cursor-grabbing touch-none"
        />
      </div>
    </div>
  );
}
