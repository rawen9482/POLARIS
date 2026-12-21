/**
 * High-DPI Canvas Engine for POLARIS OS (Dual-Color Obsidian / Electric Blue / Crimson).
 * - mountOrbitCore: Precision concentric AI core inspired by futuristic HUD telemetry
 *   with an original POLARIS North Star compass, dual-color electric-blue intelligence
 *   rings, and restrained crimson command nucleus. Only reflects real application states.
 * - mountWaveformSignal: Dual-carrier harmonic telemetry signal for 04 TELEMETRY.
 * Strictly respects prefers-reduced-motion and cleans up RAF & event listeners cleanly.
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
    const cssSize = Math.max(Math.min(rect.width || 292, rect.height || 292), 140);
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
    targetTiltX = Math.max(-1, Math.min(1, nx)) * 6;
    targetTiltY = Math.max(-1, Math.min(1, ny)) * 6;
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
    const R = size * 0.455;

    tiltX += (targetTiltX - tiltX) * 0.08;
    tiltY += (targetTiltY - tiltY) * 0.08;
    pulse *= 0.91;

    ctx.clearRect(0, 0, size, size);

    // Dual-color palette anchored strictly to POLARIS design tokens
    const blueHex = light ? '#0284c7' : '#42C8FF';
    const blueRgb = light ? '2, 132, 199' : '66, 200, 255';
    const deepBlueRgb = light ? '20, 125, 206' : '20, 125, 206';
    const crimsonHex = light ? '#C51F3A' : '#FF405C';
    const crimsonRgb = light ? '197, 31, 58' : '255, 64, 92';
    const warnHex = '#F59E0B';
    const warnRgb = '245, 158, 11';
    const inkRgb = light ? '15, 23, 42' : '234, 242, 255';

    // Real state mapping: only accelerate or shift hue on genuine system states
    const isError = status === 'error';
    const isAttention = status === 'attention';
    const isThinking = status === 'thinking';
    const isSyncing = status === 'syncing';

    const primaryHex = isError ? crimsonHex : isAttention ? warnHex : blueHex;
    const primaryRgb = isError ? crimsonRgb : isAttention ? warnRgb : blueRgb;
    const secondaryHex = isError ? crimsonHex : crimsonHex;
    const secondaryRgb = crimsonRgb;
    const speed = isSyncing ? 3.8 : isThinking ? 3.0 : isError ? 1.8 : 1.0;

    // 1. Controlled atmospheric core illumination (electric blue outer, restrained crimson center)
    const halo = ctx.createRadialGradient(
      cx + tiltX * 0.45,
      cy + tiltY * 0.45,
      R * 0.04,
      cx,
      cy,
      R * 1.06,
    );
    halo.addColorStop(0, `rgba(${isError ? crimsonRgb : blueRgb}, ${(light ? 0.16 : 0.24) + pulse * 0.2})`);
    halo.addColorStop(0.42, `rgba(${deepBlueRgb}, ${light ? 0.06 : 0.11})`);
    halo.addColorStop(1, `rgba(${deepBlueRgb}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.06, 0, Math.PI * 2);
    ctx.fill();

    // Subtle click/pulse shockwave
    if (pulse > 0.03) {
      const rippleR = R * (0.24 + (1 - pulse) * 0.74);
      ctx.strokeStyle = `rgba(${crimsonRgb}, ${pulse * 0.65})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, rippleR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 2. Outer calibrated degree reticle (72 precision ticks + cardinal markers)
    ctx.save();
    ctx.translate(cx + tiltX * 0.2, cy + tiltY * 0.2);

    // Static outer technical frame ring + cardinal brackets
    ctx.strokeStyle = `rgba(${primaryRgb}, ${light ? 0.22 : 0.18})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.99, 0, Math.PI * 2);
    ctx.stroke();

    // Slow rotating tick scale
    ctx.rotate(t * 0.00011 * speed);
    const ticks = 72;
    for (let i = 0; i < ticks; i += 1) {
      const a = (i / ticks) * Math.PI * 2;
      const cardinal = i % 18 === 0;
      const major = i % 6 === 0;
      const rIn = R * (cardinal ? 0.87 : major ? 0.9 : 0.935);
      const rOut = R * 0.975;
      ctx.strokeStyle = cardinal
        ? `rgba(${primaryRgb}, 0.72)`
        : major
          ? `rgba(${inkRgb}, 0.28)`
          : `rgba(${inkRgb}, 0.1)`;
      ctx.lineWidth = cardinal ? 1.5 : major ? 1.1 : 0.75;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
      ctx.lineTo(Math.cos(a) * rOut, Math.sin(a) * rOut);
      ctx.stroke();
    }

    // Primary electric-blue telemetry arc
    ctx.strokeStyle = primaryHex;
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.84, -0.75, 0.95);
    ctx.stroke();

    // Restrained opposing crimson command arc
    ctx.strokeStyle = `rgba(${secondaryRgb}, ${isThinking || isError ? 0.92 : 0.68})`;
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.84, Math.PI - 0.45, Math.PI + 0.55);
    ctx.stroke();
    ctx.restore();

    // 3. Segmented JARVIS-inspired concentric telemetry blocks (12 precision arcs)
    ctx.save();
    ctx.translate(cx + tiltX * 0.42, cy + tiltY * 0.42);
    ctx.rotate(-t * 0.00022 * speed);
    const segs = 12;
    const gap = 0.085;
    const step = (Math.PI * 2) / segs;
    for (let i = 0; i < segs; i += 1) {
      const a0 = i * step + gap;
      const a1 = (i + 1) * step - gap;
      const isCrimsonSeg = i === 0 || (isThinking && i === 6) || (isError && i % 3 === 0);
      const isActiveSeg = i % 3 === 1 || i % 4 === 2;
      ctx.strokeStyle = isCrimsonSeg
        ? `rgba(${secondaryRgb}, 0.72)`
        : isActiveSeg
          ? `rgba(${primaryRgb}, 0.48)`
          : `rgba(${inkRgb}, 0.12)`;
      ctx.lineWidth = isCrimsonSeg || isActiveSeg ? 3.4 : 2;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.72, a0, a1);
      ctx.stroke();
    }

    // Thin inner orbital track + orbiting intelligence beacon
    ctx.setLineDash([2.5, 5.5]);
    ctx.strokeStyle = `rgba(${primaryRgb}, 0.3)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = `rgba(${primaryRgb}, 0.82)`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.58, 0.35, 1.85);
    ctx.stroke();

    const bx = Math.cos(1.85) * (R * 0.58);
    const by = Math.sin(1.85) * (R * 0.58);
    ctx.fillStyle = primaryHex;
    ctx.beginPath();
    ctx.arc(bx, by, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Opposing crimson command node on inner track
    const rx = Math.cos(Math.PI + 1.85) * (R * 0.58);
    const ry = Math.sin(Math.PI + 1.85) * (R * 0.58);
    ctx.fillStyle = secondaryHex;
    ctx.beginPath();
    ctx.arc(rx, ry, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Inner breathing POLARIS 4-point North Star compass inside geometric ring
    const breath = 1 + Math.sin(t * 0.0018) * 0.028 + pulse * 0.09;
    ctx.save();
    ctx.translate(cx + tiltX * 0.72, cy + tiltY * 0.72);
    ctx.scale(breath, breath);

    // Subtle static inner ring
    ctx.strokeStyle = `rgba(${primaryRgb}, 0.38)`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.43, 0, Math.PI * 2);
    ctx.stroke();

    // Rotating subtle technical crosshairs
    ctx.save();
    ctx.rotate(t * 0.00028 * speed);
    ctx.strokeStyle = `rgba(${inkRgb}, 0.14)`;
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (R * 0.22), Math.sin(a) * (R * 0.22));
      ctx.lineTo(Math.cos(a) * (R * 0.43), Math.sin(a) * (R * 0.43));
      ctx.stroke();
    }
    ctx.restore();

    // Original POLARIS 4-point star (upright with subtle breathing, electric blue outline)
    ctx.fillStyle = `rgba(${primaryRgb}, ${light ? 0.12 : 0.14})`;
    ctx.strokeStyle = primaryHex;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    for (let i = 0; i < 8; i += 1) {
      const a = -Math.PI / 2 + (i / 8) * Math.PI * 2;
      const rad = i % 2 === 0 ? R * 0.4 : R * 0.125;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 5. Obsidian aperture nucleus with electric-blue rim & restrained crimson power center
    ctx.save();
    ctx.translate(cx + tiltX * 0.9, cy + tiltY * 0.9);
    ctx.fillStyle = light ? '#ffffff' : '#080B12';
    ctx.strokeStyle = primaryHex;
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.125, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = secondaryHex;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.05 + pulse * 2.5, 0, Math.PI * 2);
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
    const h = Math.max(rect.height || 82, 66);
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

    const blueColor = status === 'error'
      ? 'rgba(255, 64, 92, 0.92)'
      : status === 'attention'
        ? 'rgba(245, 158, 11, 0.9)'
        : 'rgba(66, 200, 255, 0.92)';
    const crimsonColor = status === 'attention'
      ? 'rgba(245, 158, 11, 0.42)'
      : 'rgba(255, 64, 92, 0.52)';

    // Subtle technical grid reference axis
    ctx.strokeStyle = light ? 'rgba(15, 23, 42, 0.12)' : 'rgba(66, 200, 255, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, mid);
    ctx.lineTo(w, mid);
    ctx.stroke();

    const layers = [
      { amp: h * 0.32, freq: 0.017, speed: 0.0013, color: blueColor, lw: 1.75 },
      { amp: h * 0.2, freq: 0.028, speed: -0.0019, color: crimsonColor, lw: 1.25 },
      {
        amp: h * 0.11,
        freq: 0.043,
        speed: 0.0024,
        color: light ? 'rgba(15, 23, 42, 0.18)' : 'rgba(234, 242, 255, 0.2)',
        lw: 0.85,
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
            (0.74 + 0.26 * Math.cos(x * 0.009 - t * 0.001));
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
