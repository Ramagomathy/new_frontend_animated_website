
'use client';

import { useEffect, useRef } from 'react';

export default function MotionAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let frame = 0;
    let raf = 0;

    let pointer = { x: -1000, y: -1000 };

    let particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      phase: number;
    }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);

      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);

      canvas.style.width = '100%';
      canvas.style.height = '100%';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = window.innerWidth < 700 ? 30 : 68;

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.2,
        r: Math.random() * 1.7 + 0.35,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const move = (e: MouseEvent) => {
      pointer = {
        x: e.clientX,
        y: e.clientY,
      };

      const hero = document.querySelector<HTMLElement>('.hero-visual');

      if (hero) {
        const r = hero.getBoundingClientRect();

        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;

        hero.style.setProperty('--tilt-x', `${nx * 4}deg`);
        hero.style.setProperty('--tilt-y', `${-ny * 4}deg`);
      }
    };

    const draw = () => {
      frame += 1;

      ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
      );

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = window.innerWidth + 10;
        if (p.x > window.innerWidth + 10) p.x = -10;

        if (p.y < -10) p.y = window.innerHeight + 10;
        if (p.y > window.innerHeight + 10) p.y = -10;

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 150) {
          p.x += (dx / (dist || 1)) * -0.12;
          p.y += (dy / (dist || 1)) * -0.12;
        }

        const alpha =
          0.24 + 0.36 * (0.5 + 0.5 * Math.sin(frame * 0.018 + p.phase));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244,190,119,${alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);

          if (d < 112) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);

            ctx.strokeStyle = `rgba(221,171,118,${(1 - d / 112) * 0.105})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      if (!reduceMotion) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onScroll = () => {
      const progress = Math.min(
        1,
        window.scrollY /
          (document.documentElement.scrollHeight - window.innerHeight || 1)
      );

      document.documentElement.style.setProperty(
        '--scroll-progress',
        `${progress * 100}%`
      );

      document.documentElement.style.setProperty(
        '--scroll-y',
        `${window.scrollY}px`
      );

      document.documentElement.style.setProperty(
        '--hero-parallax',
        `${Math.min(window.scrollY, 520) * 0.045}px`
      );
    };

    resize();
    draw();
    onScroll();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const revealTargets = document.querySelectorAll(
      '.section-heading,.compare-panel,.feature-layout,.explorer-grid,.explorer-detail,.ask-container,.orbit-layout,.trust-card,.price-card,.day-experience,.final-cta'
    );

    revealTargets.forEach((el) => {
      el.classList.add('motion-reveal');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('motion-in');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -7% 0px',
      }
    );

    revealTargets.forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(raf);

      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('scroll', onScroll);

      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="cosmos-canvas"
      aria-hidden="true"
    />
  );
}
