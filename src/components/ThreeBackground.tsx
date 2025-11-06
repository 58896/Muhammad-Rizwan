import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

function AnimatedStars() {
  const groupRef = useRef<any>(null);
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.01;
    }
  });
  return (
    <group ref={groupRef}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </group>
  );
}

export function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background dark:from-slate-950/50 dark:via-slate-900/80 dark:to-slate-950" />
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ambientLight intensity={0.5} />
        <AnimatedStars />
      </Canvas>
      <SmokeCursor />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(160px 160px at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.07), rgba(255,255,255,0) 60%)`,
          mixBlendMode: 'overlay',
          transition: 'background-position 0.08s linear',
        }}
      />
    </div>
  );
}

type SmokeParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 0..1
  size: number;
  rotation: number;
  vr: number;
};

function SmokeCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<SmokeParticle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const rafRef = useRef<number | null>(null);
  const lastSpawnRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const resize = () => {
      const { innerWidth, innerHeight } = window;
      canvas.width = Math.floor(innerWidth * dpr);
      canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };
    const onLeave = () => {
      mouseRef.current.active = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', resize);

    const spawnParticles = (now: number) => {
      const spawnIntervalMs = 12; // density
      if (!mouseRef.current.active) return;
      if (now - lastSpawnRef.current < spawnIntervalMs) return;
      lastSpawnRef.current = now;

      for (let i = 0; i < 2; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.2 + Math.random() * 0.5;
        const drift = (Math.random() - 0.5) * 0.2;
        particlesRef.current.push({
          x: mouseRef.current.x + (Math.random() - 0.5) * 4,
          y: mouseRef.current.y + (Math.random() - 0.5) * 4,
          vx: Math.cos(angle) * speed + drift,
          vy: Math.sin(angle) * speed - (0.2 + Math.random() * 0.2),
          life: 1,
          size: 10 + Math.random() * 22,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.02,
        });
      }
    };

    const step = (now: number) => {
      spawnParticles(now);
      // fade canvas slightly for smooth trails
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(0,0,0,0)';
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // draw particles
      const next: SmokeParticle[] = [];
      for (const p of particlesRef.current) {
        // update
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.005; // slight upward float
        p.rotation += p.vr;
        p.life -= 0.012; // fade out
        if (p.life > 0) next.push(p);
        const alpha = Math.max(0, Math.min(1, p.life));

        // render soft smoke puff
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        grad.addColorStop(0, `rgba(200,200,200,${0.08 * alpha})`);
        grad.addColorStop(0.5, `rgba(200,200,200,${0.05 * alpha})`);
        grad.addColorStop(1, 'rgba(200,200,200,0)');
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      particlesRef.current = next;
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      style={{ filter: 'blur(0.5px)' }}
      aria-hidden
    />
  );
}
