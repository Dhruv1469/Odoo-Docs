import { useEffect, useRef } from 'react';
import styles from './styles.module.css';

// Living network behind the homepage hero: drifting nodes, faint links, and signals in the
// four module colours (the modules talking to each other). Reacts gently to the cursor.
// Colours come from the site's CSS variables, so it follows light/dark automatically.
// Canvas + one rAF loop; stays still when the user prefers reduced motion.
const KEYS = ['--accent-3', '--accent-2', '--accent-4', '--accent-1'];

export default function NetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -999, y: -999 };
    const colors = {};
    let width = 0;
    let height = 0;
    let nodes = [];
    let packets = [];
    let raf = 0;

    function readColors() {
      const cs = getComputedStyle(root);
      KEYS.forEach((k) => {
        colors[k] = cs.getPropertyValue(k).trim();
      });
      colors.ink = cs.getPropertyValue('--ifm-font-color-base').trim();
      colors.muted = cs.getPropertyValue('--ifm-font-color-secondary').trim();
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(60, Math.max(22, (width * height) / 16000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        hub: i < 8,
        color: KEYS[i % 4],
      }));
    }

    function spawnPacket() {
      const a = nodes[Math.floor(Math.random() * nodes.length)];
      let best = null;
      let bestDist = 170;
      nodes.forEach((b) => {
        if (b === a) return;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < bestDist && d > 40) {
          bestDist = d;
          best = b;
        }
      });
      if (best) {
        packets.push({
          a,
          b: best,
          t: 0,
          speed: 0.012 + Math.random() * 0.01,
          color: a.color,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      if (!reduced) {
        nodes.forEach((n) => {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dm = Math.hypot(dx, dy);
          if (dm < 130 && dm > 1) {
            n.x += (dx / dm) * 1.1;
            n.y += (dy / dm) * 1.1;
          }
        });
      }

      ctx.lineWidth = 1.25;
      ctx.strokeStyle = colors.ink;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < 150) {
            ctx.globalAlpha = (1 - d / 150) * 0.3;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach((n) => {
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (d < 170) {
          ctx.globalAlpha = (1 - d / 170) * 0.45;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      });

      for (let i = packets.length - 1; i >= 0; i -= 1) {
        const p = packets[i];
        p.t += p.speed;
        if (p.t >= 1) {
          packets.splice(i, 1);
        } else {
          const px = p.a.x + (p.b.x - p.a.x) * p.t;
          const py = p.a.y + (p.b.y - p.a.y) * p.t;
          ctx.fillStyle = colors[p.color];
          ctx.shadowColor = colors[p.color];
          ctx.shadowBlur = 16;
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 0.3;
          ctx.beginPath();
          ctx.arc(px, py, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      nodes.forEach((n) => {
        ctx.fillStyle = colors[n.color];
        ctx.shadowColor = colors[n.color];
        ctx.shadowBlur = n.hub ? 18 : 8;
        ctx.globalAlpha = n.hub ? 1 : 0.85;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.hub ? 7.5 : 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (n.hub) {
          ctx.globalAlpha = 0.16;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 17, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = colors[n.color];
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.6;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 17, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = colors.ink;
          ctx.lineWidth = 1.25;
        }
      });
      ctx.globalAlpha = 1;
    }

    function loop() {
      if (packets.length < 12 && Math.random() < 0.09) spawnPacket();
      draw();
      raf = requestAnimationFrame(loop);
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }
    function onLeave() {
      mouse.x = -999;
      mouse.y = -999;
    }

    readColors();
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);
    const observer = new MutationObserver(() => {
      readColors();
      if (reduced) draw();
    });
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    if (reduced) draw();
    else loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={styles.bg} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
