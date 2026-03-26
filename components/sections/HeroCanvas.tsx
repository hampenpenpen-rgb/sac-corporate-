"use client";

import { useEffect, useRef } from "react";

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0;
    let H = 0;

    // Particle type
    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
    };

    const particles: Particle[] = [];
    const MAX_PARTICLES = 60;
    const GOLD = "199, 166, 106";
    const BLUE = "167, 175, 188";

    function resize() {
      W = canvas!.width = window.innerWidth;
      H = canvas!.height = window.innerHeight;
    }

    function spawnParticle(): Particle {
      const fromEdge = Math.random() < 0.5;
      let x: number, y: number, vx: number, vy: number;

      if (fromEdge) {
        x = Math.random() < 0.5 ? 0 : W;
        y = Math.random() * H;
        vx = x === 0 ? Math.random() * 0.4 + 0.1 : -(Math.random() * 0.4 + 0.1);
        vy = (Math.random() - 0.5) * 0.2;
      } else {
        x = Math.random() * W;
        y = Math.random() < 0.5 ? 0 : H;
        vx = (Math.random() - 0.5) * 0.2;
        vy = y === 0 ? Math.random() * 0.4 + 0.1 : -(Math.random() * 0.4 + 0.1);
      }

      const maxLife = 180 + Math.random() * 240;
      return { x, y, vx, vy, life: 0, maxLife, size: Math.random() * 1.5 + 0.5 };
    }

    // Sparse grid lines
    function drawGrid() {
      const cols = 8;
      const rows = 5;
      const colW = W / cols;
      const rowH = H / rows;
      ctx!.strokeStyle = `rgba(35, 40, 52, 0.6)`;
      ctx!.lineWidth = 0.5;

      for (let c = 1; c < cols; c++) {
        ctx!.beginPath();
        ctx!.moveTo(c * colW, 0);
        ctx!.lineTo(c * colW, H);
        ctx!.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx!.beginPath();
        ctx!.moveTo(0, r * rowH);
        ctx!.lineTo(W, r * rowH);
        ctx!.stroke();
      }
    }

    // Connection lines between nearby particles
    function drawConnections() {
      const DIST = 160;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < DIST) {
            const opacity = (1 - dist / DIST) * 0.12;
            ctx!.strokeStyle = `rgba(${BLUE}, ${opacity})`;
            ctx!.lineWidth = 0.5;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }
    }

    function tick() {
      ctx!.clearRect(0, 0, W, H);

      // Background
      ctx!.fillStyle = "#0B0D12";
      ctx!.fillRect(0, 0, W, H);

      drawGrid();

      // Spawn
      while (particles.length < MAX_PARTICLES) {
        particles.push(spawnParticle());
      }

      drawConnections();

      // Update + draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        const progress = p.life / p.maxLife;
        const fade = progress < 0.15
          ? progress / 0.15
          : progress > 0.75
          ? 1 - (progress - 0.75) / 0.25
          : 1;

        const isGold = i % 5 === 0;
        const color = isGold ? GOLD : BLUE;
        const alpha = isGold ? fade * 0.7 : fade * 0.35;

        // Glow
        const grd = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 6);
        grd.addColorStop(0, `rgba(${color}, ${alpha * 0.5})`);
        grd.addColorStop(1, `rgba(${color}, 0)`);
        ctx!.fillStyle = grd;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size * 6, 0, Math.PI * 2);
        ctx!.fill();

        // Core dot
        ctx!.fillStyle = `rgba(${color}, ${alpha})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fill();

        if (p.life >= p.maxLife || p.x < -50 || p.x > W + 50 || p.y < -50 || p.y > H + 50) {
          particles.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
    />
  );
}
