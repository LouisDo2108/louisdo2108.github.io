// Hero visual: a lensed black hole inside a slowly rotating wireframe icosahedron.
// Usage: <canvas data-blackhole aria-hidden="true"></canvas> inside a sized container.
// The black hole, disk and stars are painted once to an offscreen canvas (and again
// on resize); each frame only redraws the cached layer plus the 30 cage edges.
(() => {
  "use strict";
  const canvas = document.querySelector("canvas[data-blackhole]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Icosahedron: 12 vertices (0, ±1, ±φ) and cyclic permutations; edges have length 2.
  const PHI = (1 + Math.sqrt(5)) / 2;
  const VERTS = [];
  for (const a of [-1, 1]) for (const b of [-1, 1]) VERTS.push([0, a, b * PHI], [a, b * PHI, 0], [a * PHI, 0, b]);
  const EDGES = [];
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) {
    const [p, q] = [VERTS[i], VERTS[j]];
    if (Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) - 2) < 0.01) EDGES.push([i, j]);
  }
  const VERT_NORM = Math.hypot(1, PHI);

  // Seeded RNG so the star field is the same on every visit.
  const rnd = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
  const STARS = Array.from({ length: 110 }, () => [rnd(), rnd(), rnd() * 0.8 + 0.15]);

  let W, H, cx, cy, r, S, dpr;
  const layer = document.createElement("canvas");

  const gradient = (g, stops) => { for (const [o, c] of stops) g.addColorStop(o, c); return g; };

  function paintStatic() {
    layer.width = canvas.width; layer.height = canvas.height;
    const b = layer.getContext("2d");
    b.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Stars fade out towards the edges so the canvas has no visible boundary.
    for (const [u, v, a] of STARS) {
      const edge = Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.5) / 0.55);
      b.globalAlpha = a * 0.5 * edge; b.fillStyle = "#c8a2c8"; b.fillRect(u * W, v * H, 1, 1);
    }
    b.globalAlpha = 1;

    const dy = r * 0.06, K = 0.075, R1 = r * 1.28, R2 = r * 4.4;

    // Thin accretion disk: a flattened annulus, split into the half behind the hole and the half in front.
    const disk = (half) => {
      b.save(); b.beginPath();
      if (half === "back") b.rect(0, 0, W, cy + dy); else b.rect(0, cy + dy, W, H);
      b.clip();
      b.translate(cx, cy + dy); b.scale(1, K);
      b.fillStyle = gradient(b.createRadialGradient(0, 0, R1, 0, 0, R2), [
        [0, "rgba(251,243,255,.95)"], [0.12, "rgba(230,200,240,.9)"], [0.35, "rgba(180,138,214,.75)"],
        [0.6, "rgba(125,75,176,.5)"], [0.82, "rgba(74,25,66,.3)"], [1, "rgba(74,25,66,0)"]]);
      b.beginPath(); b.arc(0, 0, R2, 0, 7); b.arc(0, 0, R1, 0, 7, true); b.fill("evenodd");
      b.strokeStyle = "#e6c8f0"; b.lineWidth = (1 / K) * 0.6; b.globalAlpha = 0.12;
      for (const f of [0.3, 0.5, 0.72]) { b.beginPath(); b.arc(0, 0, R1 + (R2 - R1) * f, 0, 7); b.stroke(); }
      b.restore();
    };
    // Lensed image of the disk's underside, peeking out below the shadow.
    const under = () => {
      b.save(); b.beginPath(); b.rect(0, cy + dy, W, H); b.clip();
      b.fillStyle = gradient(b.createRadialGradient(cx, cy + dy, r * 1.02, cx, cy + dy, r * 1.55), [
        [0, "rgba(230,200,240,.75)"], [0.3, "rgba(180,138,214,.55)"], [0.65, "rgba(106,58,143,.3)"], [1, "rgba(74,25,66,0)"]]);
      b.beginPath(); b.arc(cx, cy + dy, r * 1.55, 0, Math.PI); b.arc(cx, cy + dy, r * 1.02, Math.PI, 0, true); b.fill();
      b.restore();
    };
    // Lensed far side of the disk: an arch over the shadow that flares into the disk.
    const arch = () => {
      const L = r * 2.7, T = r * 1.8;
      b.save(); b.beginPath(); b.moveTo(cx - L, cy + dy);
      b.bezierCurveTo(cx - r * 1.55, cy + dy - r * 0.04, cx - r * 1.75, cy - T, cx, cy - T);
      b.bezierCurveTo(cx + r * 1.75, cy - T, cx + r * 1.55, cy + dy - r * 0.04, cx + L, cy + dy);
      b.closePath();
      b.fillStyle = gradient(b.createRadialGradient(cx, cy + dy, r, cx, cy + dy, L), [
        [0, "rgba(251,243,255,1)"], [0.08, "rgba(230,200,240,.95)"], [0.24, "rgba(180,138,214,.8)"],
        [0.42, "rgba(106,58,143,.55)"], [0.62, "rgba(74,25,66,.25)"], [1, "rgba(74,25,66,0)"]]);
      b.fill(); b.restore();
    };
    // Soft glow: a blurred copy under the sharp one (browsers without canvas filters just skip the blur).
    const withGlow = (draw, px, alpha) => {
      b.save(); b.filter = `blur(${px}px)`; b.globalAlpha = alpha; draw(); b.restore(); draw();
    };

    withGlow(() => disk("back"), r * 0.12, 0.7);
    withGlow(under, r * 0.1, 0.6);
    withGlow(arch, r * 0.16, 0.7);
    b.fillStyle = "#000"; b.beginPath(); b.arc(cx, cy, r, 0, 7); b.fill();
    b.strokeStyle = "rgba(230,200,240,.55)"; b.lineWidth = 0.8; b.beginPath(); b.arc(cx, cy, r * 1.015, 0, 7); b.stroke();
    withGlow(() => disk("front"), r * 0.12, 0.7);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    if (!W || !H) return false;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    cx = W / 2; cy = H * 0.5;
    r = Math.min(W * 0.1, H * 0.15);          // shadow radius; the disk spans about 8.8 r
    S = Math.min(W * 0.36, H * 0.44);         // icosahedron circumradius
    paintStatic();
    return true;
  }

  function drawCage(t) {
    const tilt = 0.42 + 0.15 * Math.sin(t * 0.7);
    const ca = Math.cos(t), sa = Math.sin(t), cb = Math.cos(tilt), sb = Math.sin(tilt);
    const pts = VERTS.map(([X, Y, Z]) => {
      const X1 = X * ca + Z * sa, Z1 = -X * sa + Z * ca;
      return [cx + (X1 / VERT_NORM) * S, cy + ((Y * cb - Z1 * sb) / VERT_NORM) * S, (Y * sb + Z1 * cb) / VERT_NORM];
    });
    // Depth cue: far edges fade continuously, so the spin direction stays readable.
    ctx.lineWidth = 0.8; ctx.strokeStyle = "#b48ad6";
    for (const [i, j] of EDGES) {
      ctx.globalAlpha = 0.1 + 0.3 * ((pts[i][2] + pts[j][2]) / 2 + 1) / 2;
      ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
    }
    ctx.fillStyle = "#c8a2c8";
    for (const p of pts) {
      ctx.globalAlpha = 0.15 + 0.35 * (p[2] + 1) / 2;
      ctx.beginPath(); ctx.arc(p[0], p[1], 1.1, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  let t = 0, visible = true, raf = 0;
  function frame() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(layer, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCage(t);
  }
  function loop() {
    raf = 0;
    frame();
    t += 0.003;
    if (visible && !reduceMotion) raf = requestAnimationFrame(loop);
  }

  new ResizeObserver(() => { if (resize()) frame(); }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf && !reduceMotion) raf = requestAnimationFrame(loop);
  }).observe(canvas);
  if (resize()) loop();
})();
