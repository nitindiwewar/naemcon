import React, { useEffect, useRef } from "react";

/**
 * Lightweight, self-contained HTML5 Canvas background for the dark hero stage:
 * matte obsidian-black surface with crisp architectural black & brushed-gold
 * (#C4AA78) diagonal/orthogonal circuit lines and calm traveling gold pulses.
 * Zero external requests, zero flashing, single static frame under reduced motion.
 */
export function HeroBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let reduced = Boolean(mq?.matches);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let active = true;
    let traces = [];
    let nodes = [];

    const buildScene = () => {
      const isMobile = width < 768;
      const traceCount = isMobile ? 8 : 16;
      traces = [];
      nodes = [];

      let seed = 2026;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let i = 0; i < traceCount; i++) {
        const yBase = height * (0.06 + (i / traceCount) * 0.88);
        const seg1 = width * (0.12 + rand() * 0.34);
        const jog = (rand() > 0.5 ? 1 : -1) * (20 + rand() * 54);
        const seg2 = seg1 + Math.abs(jog) * 1.15;
        const yEnd = Math.max(22, Math.min(height - 22, yBase + jog));
        const pts = [
          { x: -24, y: yBase },
          { x: seg1, y: yBase },
          { x: seg2, y: yEnd },
          { x: width + 24, y: yEnd },
        ];

        let totalLen = 0;
        const segLens = [];
        for (let k = 0; k < pts.length - 1; k++) {
          const len = Math.hypot(pts[k + 1].x - pts[k].x, pts[k + 1].y - pts[k].y);
          segLens.push(len);
          totalLen += len;
        }

        const isBrightGold = i % 2 === 0;
        traces.push({
          pts,
          segLens,
          totalLen,
          isBrightGold,
          speed: (isMobile ? 28 : 42) + rand() * 26,
          phase: rand() * totalLen,
          pulseLen: 95 + rand() * 75,
        });

        nodes.push({ x: pts[1].x, y: pts[1].y, isBrightGold });
        nodes.push({ x: pts[2].x, y: pts[2].y, isBrightGold });
      }
    };

    const samplePoint = (trace, dist) => {
      let d = ((dist % trace.totalLen) + trace.totalLen) % trace.totalLen;
      for (let i = 0; i < trace.segLens.length; i++) {
        const len = trace.segLens[i];
        if (d <= len) {
          const t = len === 0 ? 0 : d / len;
          const a = trace.pts[i];
          const b = trace.pts[i + 1];
          return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
        }
        d -= len;
      }
      return trace.pts[trace.pts.length - 1];
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = Math.max(1, parent.clientWidth);
      height = Math.max(1, parent.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
    };

    const renderFrame = (timeSec) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle architectural diagonal matte-black stripes for depth
      ctx.save();
      const stripeGap = width < 768 ? 44 : 62;
      ctx.strokeStyle = "rgba(0, 0, 0, 0.58)";
      ctx.lineWidth = width < 768 ? 14 : 20;
      ctx.beginPath();
      for (let x = -height; x < width + height; x += stripeGap) {
        ctx.moveTo(x, height);
        ctx.lineTo(x + height * 0.72, 0);
      }
      ctx.stroke();

      // Hairline gold bevel along select diagonal bands
      ctx.strokeStyle = "rgba(196, 170, 120, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = -height; x < width + height; x += stripeGap * 2) {
        ctx.moveTo(x, height);
        ctx.lineTo(x + height * 0.72, 0);
      }
      ctx.stroke();
      ctx.restore();

      // 2. Soft drifting warm champagne-gold & subtle obsidian ambient glow behind chip
      const driftX = Math.sin(timeSec * 0.22) * 32;
      const driftY = Math.cos(timeSec * 0.18) * 20;

      const goldBloom = ctx.createRadialGradient(
        width * 0.73 + driftX,
        height * 0.46 + driftY,
        16,
        width * 0.73 + driftX,
        height * 0.46 + driftY,
        Math.max(width, height) * 0.42
      );
      goldBloom.addColorStop(0, "rgba(196, 170, 120, 0.20)");
      goldBloom.addColorStop(0.5, "rgba(196, 170, 120, 0.06)");
      goldBloom.addColorStop(1, "rgba(10, 12, 16, 0)");
      ctx.fillStyle = goldBloom;
      ctx.fillRect(0, 0, width, height);

      // 3. Crisp horizontal & angled gold/charcoal circuit lines + calm traveling gold pulses
      for (let i = 0; i < traces.length; i++) {
        const tr = traces[i];
        ctx.beginPath();
        ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
        for (let k = 1; k < tr.pts.length; k++) {
          ctx.lineTo(tr.pts[k].x, tr.pts[k].y);
        }
        ctx.strokeStyle = tr.isBrightGold
          ? "rgba(196, 170, 120, 0.24)"
          : "rgba(255, 255, 255, 0.07)";
        ctx.lineWidth = tr.isBrightGold ? 1.15 : 0.9;
        ctx.stroke();

        // Moving champagne-gold light pulse
        const headDist = tr.phase + timeSec * tr.speed;
        const tailDist = headDist - tr.pulseLen;
        const head = samplePoint(tr, headDist);
        const tail = samplePoint(tr, tailDist);

        if (head.x >= tail.x) {
          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          if (tr.isBrightGold) {
            grad.addColorStop(0, "rgba(196, 170, 120, 0)");
            grad.addColorStop(0.7, "rgba(218, 192, 134, 0.56)");
            grad.addColorStop(1, "rgba(246, 229, 180, 0.92)");
          } else {
            grad.addColorStop(0, "rgba(196, 170, 120, 0)");
            grad.addColorStop(0.75, "rgba(196, 170, 120, 0.34)");
            grad.addColorStop(1, "rgba(232, 210, 158, 0.65)");
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          const steps = 10;
          for (let s = 0; s <= steps; s++) {
            const p = samplePoint(tr, tailDist + (tr.pulseLen * s) / steps);
            if (s === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();

          ctx.fillStyle = tr.isBrightGold ? "#F3DFAA" : "#C4AA78";
          ctx.beginPath();
          ctx.arc(head.x, head.y, 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Crisp gold corner junction dots
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = n.isBrightGold
          ? "rgba(196, 170, 120, 0.55)"
          : "rgba(196, 170, 120, 0.25)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const start = performance.now();
    const tick = (now) => {
      if (!active || reduced || document.hidden) {
        rafId = 0;
        return;
      }
      renderFrame((now - start) / 1000);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduced) {
        renderFrame(4.2);
        return;
      }
      if (!rafId && active && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startLoop();
      }
    };

    const onMotionChange = () => {
      reduced = Boolean(mq?.matches);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      startLoop();
    };

    const onResize = () => {
      resize();
      if (reduced) renderFrame(4.2);
    };

    resize();
    startLoop();
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    mq?.addEventListener?.("change", onMotionChange);

    return () => {
      active = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      mq?.removeEventListener?.("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
