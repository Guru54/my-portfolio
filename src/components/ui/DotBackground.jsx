import { useEffect, useRef } from "react";

export default function DotBackground({ dark = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dots = [];
    let mouse = { x: -9999, y: -9999 };
    let animId;

    const resize = () => {
      canvas.width  = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };

    const init = () => {
      dots.length = 0;
      for (let i = 0; i < 85; i++) {
        dots.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          r: Math.random() * 2 + 1.5,
          opacity: Math.random() * 0.5 + 0.25,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const lineRgb = dark ? "255,255,255" : "26,39,68";
      const dotFill = dark ? "rgba(255,255,255,0.55)" : "rgba(26,39,68,0.4)";

      dots.forEach((d) => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width)  d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        const dm = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (dm < 110) {
          d.x -= (d.x - mouse.x) * 0.02;
          d.y -= (d.y - mouse.y) * 0.02;
        }
      });

      // lines
      dots.forEach((a, i) => dots.slice(i + 1).forEach((b) => {
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${lineRgb},${(1 - dist / 130) * 0.18})`;
          ctx.lineWidth = 0.6; ctx.stroke();
        }
      }));
      // cursor lines
dots.forEach((d) => {
  const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);

  if (dist < 140) {
    ctx.beginPath();
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(mouse.x, mouse.y);

    ctx.strokeStyle = `rgba(${dark ? "255,255,255" : "26,39,68"}, ${1 - dist / 140})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
});

      // dots
      dots.forEach((d) => {
        const dm = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        const near = dm < 110;
        ctx.beginPath();
        ctx.arc(d.x, d.y, near ? d.r * 2.2 : d.r, 0, Math.PI * 2);
        ctx.fillStyle = near ? "#c9843a" : dotFill;
        ctx.globalAlpha = near ? 0.95 : d.opacity;
        ctx.fill(); ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(draw);
    };

    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onResize = () => { resize(); init(); };

    window.addEventListener("mousemove", onMouse);
    window.addEventListener("resize", onResize);
    resize(); init(); draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}