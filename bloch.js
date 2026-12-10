export function blochVectors(q, N) {
  const out = [];
  for (let t = 0; t < N; t++) {
    const bit = 1 << t;
    let r00 = 0, r11 = 0, re01 = 0, im01 = 0;
    for (let i = 0; i < q.re.length; i++) {
      const p = q.re[i] ** 2 + q.im[i] ** 2;
      if (i & bit) { r11 += p; continue; }
      r00 += p;
      const j = i | bit;
      re01 += q.re[i] * q.re[j] + q.im[i] * q.im[j];
      im01 += q.im[i] * q.re[j] - q.re[i] * q.im[j];
    }
    out.push([2 * re01, -2 * im01, r00 - r11]);
  }
  return out;
}

export function drawBloch(cv, v, title) {
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  const R = W * 0.36, cx = W / 2, cy = H / 2 + 6, a = -0.6, t = 0.35;
  const P = ([x, y, z]) => {
    const x2 = x * Math.cos(a) - y * Math.sin(a);
    const y2 = x * Math.sin(a) + y * Math.cos(a);
    return [cx + R * x2, cy - R * (z * Math.cos(t) + y2 * Math.sin(t))];
  };
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = '#456'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
  ctx.beginPath();
  for (let k = 0; k <= 60; k++) {
    const b = k / 60 * 2 * Math.PI;
    const [px, py] = P([Math.cos(b), Math.sin(b), 0]);
    k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.stroke();
  let [ax, ay] = P([0, 0, -1]), [bx, by] = P([0, 0, 1]);
  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  const [ex, ey] = P(v), [ox, oy] = P([0, 0, 0]);
  ctx.strokeStyle = '#5ff'; ctx.fillStyle = '#5ff'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.beginPath(); ctx.arc(ex, ey, 4, 0, 7); ctx.fill();
  ctx.fillStyle = '#9ab'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(title, cx, 12);
  ctx.fillText('|0⟩', cx + 16, cy - R - 2);
  ctx.fillText('|1⟩', cx + 16, cy + R + 12);
}
import './pwa.js';
