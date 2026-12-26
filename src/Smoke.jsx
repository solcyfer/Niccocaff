import { useEffect, useRef } from "react";

/* Slow smoke drifting up the page. `tint` is an "r,g,b" string. */
export default function Smoke({ tint }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;

    // one soft puff, drawn once and reused
    const puff = document.createElement("canvas");
    puff.width = puff.height = 128;
    const pctx = puff.getContext("2d");
    const g = pctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, `rgba(${tint},0.55)`);
    g.addColorStop(1, `rgba(${tint},0)`);
    pctx.fillStyle = g;
    pctx.fillRect(0, 0, 128, 128);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // a few plumes, each a chain of puffs that widens and fades as it climbs
    const plumes = [0.08, 0.3, 0.72, 0.93];
    const puffs = [];
    plumes.forEach((at, p) => {
      for (let i = 0; i < 26; i++) {
        puffs.push({ at, life: i / 26, seed: p * 2 + i * 0.12 });
      }
    });

    let t = 0;
    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      puffs.forEach((s) => {
        const life = (s.life + t * 0.00035) % 1;
        const sway = Math.sin(life * 9 + s.seed + t * 0.006) * (12 + life * 70);
        const size = 30 + life * 200;
        ctx.globalAlpha = Math.sin(life * Math.PI) * 0.13;
        ctx.drawImage(puff, s.at * width + sway - size / 2, height * (1.05 - life) - size / 2, size, size);
      });
      ctx.globalAlpha = 1;
      t += 1;
      if (!still) frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [tint]);

  return <canvas id="smoke-canvas" ref={canvasRef} />;
}
