/**
 * High-DPI Canvas Visual Engine for ALIE // POLARIS OS.
 * - mountOrbitCore: Living concentric orbital intelligence engine (Home & Login Gate)
 * - mountWaveformSignal: Harmonic crimson filament signal (Telemetry workspace)
 * Both strictly respect prefers-reduced-motion and clean up RAF listeners on unmount.
 */

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mountOrbitCore(canvas, { status = 'nominal', interactive = true, onPulse = null } = {}) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let rafId = 0;
  let pulse = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let tiltX = 0;
  let tiltY = 0;
  let destroyed = false;

  const isLight = () => document.documentElement.dataset.theme === 'light';

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const cssSize = Math.max(Math.min(rect.width || 300, rect.height || 300), 140);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return cssSize;
  }

  let size = resize();

  function handleResize() {
    if (!destroyed) {
      size = resize();
      if (reducedMotion()) draw(performance.now());
    }
  }

  function handleMove(e) {
    if (!interactive) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetTiltX = Math.max(-1, Math.min(1, nx)) * 8;
    targetTiltY = Math.max(-1, Math.min(1, ny)) * 8;
  }

  function handleLeave() {
    targetTiltX = 0;
    targetTiltY = 0;
  }

  function handleClick() {
    pulse = 1;
    if (onPulse) onPulse();
    if (reducedMotion()) draw(performance.now());
  }

  if (interactive) {
    canvas.addEventListener('pointermove', handleMove);
    canvas.addEventListener('pointerleave', handleLeave);
    canvas.addEventListener('click', handleClick);
  }
  window.addEventListener('resize', handleResize);

  function draw(t) {
    if (destroyed) return;
    const light = isLight();
    const cx = size / 2;
    const cy = size / 2;
    const rBase = size * 0.44;

    tiltX += (targetTiltX - tiltX) * 0.08;
    tiltY += (targetTiltY - tiltY) * 0.08;
    pulse *= 0.92;

    ctx.clearRect(0, 0, size, size);

    const accentHex = status === 'attention' ? '#f59e0b' : '#ff2a55';
    const accentRgb = status === 'attention' ? '245, 158, 11' : '225, 29, 72';
    const inkRgb = light ? '15, 23, 42' : '241, 245, 249';
    const speedMult = status === 'syncing' ? 4.8 : status === 'error' ? 2.2 : 1;

    // 1. Atmospheric radial illumination
    const halo = ctx.createRadialGradient(
      cx + tiltX * 0.6,
      cy + tiltY * 0.6,
      rBase * 0.06,
      cx,
      cy,
      rBase * 1.12,
    );
    halo.addColorStop(0, `rgba(${accentRgb}, ${(light ? 0.22 : 0.36) + pulse * 0.3})`);
    halo.addColorStop(0.38, `rgba(${accentRgb}, ${light ? 0.07 : 0.12})`);
    halo.addColorStop(1, `rgba(${accentRgb}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, rBase * 1.12, 0, Math.PI * 2);
    ctx.fill();

    // Pulse ripple ring on click
    if (pulse > 0.03) {
      const rippleR = rBase * (0.28 + (1 - pulse) * 0.78);
      ctx.strokeStyle = `rgba(${accentRgb}, ${pulse * 0.75})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, rippleR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 2. Outer calibrated degree reticle
    ctx.save();
    ctx.translate(cx + tiltX * 0.25, cy + tiltY * 0.25);
    ctx.rotate(t * 0.00014 * speedMult);
    const ticks = 72;
    for (let i = 0; i < ticks; i += 1) {
      const a = (i / ticks) * Math.PI * 2;
      const major = i % 6 === 0;
      ctx.strokeStyle = `rgba(${inkRgb}, ${major ? 0.28 : 0.09})`;
      ctx.lineWidth = major ? 1.25 : 0.75;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (rBase * 0.91), Math.sin(a) * (rBase * 0.91));
      ctx.lineTo(Math.cos(a) * (rBase * (major ? 0.99 : 0.95)), Math.sin(a) * (rBase * (major ? 0.99 : 0.95)));
      ctx.stroke();
    }
    // Primary luminous telemetry arc
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, rBase * 0.85, -0.5, 1.05);
    ctx.stroke();

    // Subtle secondary opposite arc
    ctx.strokeStyle = `rgba(${inkRgb}, 0.22)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, rBase * 0.85, Math.PI - 0.3, Math.PI + 0.75);
    ctx.stroke();
    ctx.restore();

    // 3. Mid counter-rotating dashed orbital track + orbiting beacon
    ctx.save();
    ctx.translate(cx + tiltX * 0.5, cy + tiltY * 0.5);
    ctx.rotate(-t * 0.00028 * speedMult);
    ctx.setLineDash([3, 7]);
    ctx.strokeStyle = `rgba(${inkRgb}, 0.2)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, rBase * 0.65, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = `rgba(${accentRgb}, 0.82)`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, rBase * 0.65, 0.4, 2.15);
    ctx.stroke();

    const bx = Math.cos(2.15) * (rBase * 0.65);
    const by = Math.sin(2.15) * (rBase * 0.65);
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Inner breathing Polaris compass lattice
    const breath = 1 + Math.sin(t * 0.002) * 0.035 + pulse * 0.12;
    ctx.save();
    ctx.translate(cx + tiltX * 0.85, cy + tiltY * 0.85);
    ctx.scale(breath, breath);
    ctx.rotate(t * 0.00042 * speedMult);

    ctx.strokeStyle = `rgba(${accentRgb}, 0.45)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, rBase * 0.44, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = `rgba(${accentRgb}, ${light ? 0.14 : 0.19})`;
    ctx.strokeStyle = `rgba(${accentRgb}, 0.85)`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * Math.PI * 2;
      const rad = i % 2 === 0 ? rBase * 0.42 : rBase * 0.14;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 5. Obsidian nucleus with luminous crimson core
    ctx.save();
    ctx.translate(cx + tiltX, cy + tiltY);
    ctx.fillStyle = light ? '#ffffff' : '#050609';
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, rBase * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(0, 0, rBase * 0.044 + pulse * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (!reducedMotion()) {
      rafId = requestAnimationFrame(draw);
    }
  }

  draw(performance.now());

  return () => {
    destroyed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', handleResize);
    if (interactive) {
      canvas.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('pointerleave', handleLeave);
      canvas.removeEventListener('click', handleClick);
    }
  };
}

export function mountWaveformSignal(canvas, { status = 'nominal' } = {}) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let rafId = 0;
  let destroyed = false;
  const isLight = () => document.documentElement.dataset.theme === 'light';

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(rect.width || 360, 200);
    const h = Math.max(rect.height || 86, 68);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  let dims = resize();

  function handleResize() {
    if (!destroyed) {
      dims = resize();
      if (reducedMotion()) draw(performance.now());
    }
  }
  window.addEventListener('resize', handleResize);

  function draw(t) {
    if (destroyed) return;
    const { w, h } = dims;
    const mid = h / 2;
    const light = isLight();
    ctx.clearRect(0, 0, w, h);

    const rgb = status === 'attention' ? '245, 158, 11' : '225, 29, 72';
    const hot = status === 'attention' ? 'rgba(245, 158, 11, 0.92)' : 'rgba(255, 42, 85, 0.92)';

    // Hairline center axis
    ctx.strokeStyle = light ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, mid);
    ctx.lineTo(w, mid);
    ctx.stroke();

    const layers = [
      { amp: h * 0.34, freq: 0.017, speed: 0.0014, color: hot, lw: 1.8 },
      { amp: h * 0.22, freq: 0.027, speed: -0.002, color: `rgba(${rgb}, 0.45)`, lw: 1.2 },
      {
        amp: h * 0.12,
        freq: 0.041,
        speed: 0.0026,
        color: light ? 'rgba(15, 23, 42, 0.22)' : 'rgba(241, 245, 249, 0.22)',
        lw: 0.9,
      },
    ];

    for (const l of layers) {
      ctx.strokeStyle = l.color;
      ctx.lineWidth = l.lw;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const env = Math.sin((x / w) * Math.PI);
        const y =
          mid +
          Math.sin(x * l.freq + t * l.speed) *
            l.amp *
            env *
            (0.72 + 0.28 * Math.cos(x * 0.009 - t * 0.001));
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    if (!reducedMotion()) {
      rafId = requestAnimationFrame(draw);
    }
  }

  draw(performance.now());

  return () => {
    destroyed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', handleResize);
  };
}
