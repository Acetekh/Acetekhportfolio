"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; dx: number; dy: number; size: number };

/**
 * Particle constellation, scoped to its positioned parent (the hero section).
 * Dots drift, link up when close, and are pushed away by the cursor.
 * Only animates while the hero is on screen, so it costs nothing further down the page.
 */
export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse: { x: number | null; y: number | null; radius: number } = { x: null, y: null, radius: 120 };
    let frame = 0;

    const resize = () => {
      width = canvas.width = section.offsetWidth;
      height = canvas.height = section.offsetHeight;
    };

    const init = () => {
      particles = [];
      const count = (width * height) / 14000;
      for (let i = 0; i < count; i++) {
        particles.push({
          size: Math.random() * 1.2 + 0.6,
          x: Math.random() * width,
          y: Math.random() * height,
          dx: (Math.random() - 0.5) * 0.4,
          dy: (Math.random() - 0.5) * 0.4,
        });
      }
    };

    const update = (p: Particle) => {
      if (p.x > width || p.x < 0) p.dx = -p.dx;
      if (p.y > height || p.y < 0) p.dy = -p.dy;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          p.x -= (dx / distance) * force * 1.2;
          p.y -= (dy / distance) * force * 1.2;
        }
      }

      p.x += p.dx;
      p.y += p.dy;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2, false);
      ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
      ctx.fill();
    };

    const connect = () => {
      const limit = (width / 9) * (height / 9);
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const pa = particles[a];
          const pb = particles[b];
          const distance = (pa.x - pb.x) ** 2 + (pa.y - pb.y) ** 2;
          if (distance < limit) {
            const opacity = 1 - distance / 18000;
            if (opacity > 0) {
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.07})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(pa.x, pa.y);
              ctx.lineTo(pb.x, pb.y);
              ctx.stroke();
            }
          }
        }
      }
    };

    let running = false;
    const animate = () => {
      if (!running) return;
      frame = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);
      particles.forEach(update);
      connect();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseOut = () => {
      mouse.x = null;
      mouse.y = null;
    };
    const onResize = () => {
      resize();
      init();
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseout", onMouseOut);
    window.addEventListener("resize", onResize);
    resize();
    init();

    const io = new IntersectionObserver(([entry]) => {
      const was = running;
      running = entry.isIntersecting;
      if (running && !was) animate();
      if (!running) cancelAnimationFrame(frame);
    });
    io.observe(canvas);

    return () => {
      running = false;
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 pointer-events-none z-0" />;
}
