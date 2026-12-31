const $ = (q) => document.querySelector(q),
  canvas = $("canvas"),
  c = canvas.getContext("2d"),
  { sin, cos, PI } = Math,
  rad = PI / 180;
let W,
  H,
  R,
  Y,
  clock = 0,
  last = 0,
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  visible = true,
  offset = 0,
  target = 0;
const points = [],
  stars = [];
for (let i = 0; i < land.length; i += 2) {
  const a = (land[i] * rad) / 100,
    b = (land[i + 1] * rad) / 100;
  if (b > -0.45) points.push([cos(b) * cos(a), cos(b) * sin(a), sin(b)]);
}
for (let i = 0; i < 430; i++)
  stars.push([Math.random(), Math.random(), Math.random()]);
function size() {
  const d = Math.min(devicePixelRatio, 2);
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  canvas.width = W * d;
  canvas.height = H * d;
  c.setTransform(d, 0, 0, d, 0, 0);
  R = Math.max(W * 0.62, 510);
  Y = Math.max(H * 0.694, $(".copy").offsetHeight + 98) + R;
  draw();
}
function draw() {
  c.clearRect(0, 0, W, H);
  for (const [x, y, s] of stars) {
    c.fillStyle =
      "rgba(255,224,194," +
      (0.1 + s * 0.4 * (1 + sin(clock * 0.0015 + s * 250)) * 0.5) +
      ")";
    c.fillRect(x * W, y * H, 1.5 * s + 0.3, 1.5 * s + 0.3);
  }
  c.save();
  c.translate(W / 2, Y);
  let g = c.createRadialGradient(0, 0, R - 2, 0, 0, R + Math.min(225, R * 0.3));
  for (let [a, b] of [
    [0, "#ffab52"],
    [0.018, "#ff8826aa"],
    [0.09, "#e8631c5e"],
    [0.3, "#e8501424"],
    [1, "#cc430000"],
  ])
    g.addColorStop(a, b);
  c.fillStyle = g;
  c.fillRect(-W / 2, -Y, W, H);
  c.beginPath();
  c.arc(0, 0, R, 0, 2 * PI);
  g = c.createRadialGradient(0, 0, R * 0.64, 0, 0, R);
  g.addColorStop(0, "#06080e");
  g.addColorStop(0.73, "#17100f");
  g.addColorStop(0.96, "#512514");
  g.addColorStop(1, "#bc6023");
  c.fillStyle = g;
  c.fill();
  c.strokeStyle = "#ffc77c";
  c.lineWidth = 1.7;
  c.stroke();
  const angle = 1.26 + 0.35 * sin(clock * 0.00013) + offset,
    A = cos(angle),
    B = sin(angle),
    tilt = -0.79,
    T = cos(tilt),
    U = sin(tilt);
  c.fillStyle = "#ffad58";
  for (let i = 0; i < points.length; i++) {
    const p = points[i],
      z = p[0] * A + p[1] * B;
    if (z * T + p[2] * U < 0) continue;
    let y = (z * U - p[2] * T) * R;
    if (y + Y > H) continue;
    let x = (p[1] * A - p[0] * B) * R;
    let r = Math.min(3, R * 0.0032) * (0.6 + (i % 7) / 12);
    c.globalAlpha = 0.32 + (i % 9) * 0.07;
    c.fillRect(x, y, r, r);
  }
  c.globalAlpha = 1;
  for (let j = 1; j < 7; j++) {
    c.beginPath();
    c.ellipse(0, 0, R, R - j * j * 6, 0, PI, PI * 2);
    c.strokeStyle = "#ffa06120";
    c.lineWidth = 0.8;
    c.stroke();
  }
  const nodes = [
    [-0.42, 120],
    [-0.3, 59],
    [-0.197, 133],
    [-0.105, 69],
    [0.03, 119],
    [0.134, 47],
    [0.232, 114],
    [0.345, 88],
    [0.455, 127],
  ].map(([x, h]) => [
    x * W,
    -Math.sqrt(R * R - x * x * W * W) + h * (W < 600 ? 0.7 : 1),
  ]);
  const dot = (x, y, r) => {
    c.beginPath();
    c.arc(x, y, r, 0, PI * 2);
    c.fill();
  };
  for (const [k, l, height] of [
    [0, 3, 180],
    [2, 5, 245],
    [4, 6, 118],
    [5, 8, 204],
    [1, 2, 110],
    [6, 7, 105],
    [3, 4, 122],
  ]) {
    const [x, y] = nodes[k],
      [u, v] = nodes[l],
      m = (x + u) / 2,
      n = Math.min(y, v) - height * (W < 620 ? 0.53 : 0.76);
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(m, n, u, v);
    c.strokeStyle = "#ffbf7388";
    c.lineWidth = 0.95;
    c.stroke();
    const t = (clock * 0.00019 + k * 0.41) % 1;
    c.fillStyle = "#fff4d2";
    c.shadowBlur = 9;
    c.shadowColor = "#ff9430";
    dot(
      x + (u - x) * t,
      (1 - t) ** 2 * y + 2 * (1 - t) * t * n + t * t * v,
      2.15,
    );
    c.shadowBlur = 0;
  }
  for (let [x, y] of nodes) {
    c.fillStyle = "#ff982b40";
    dot(x, y, 9);
    c.fillStyle = "#ffbe64";
    dot(x, y, 3.5);
    c.fillStyle = "white";
    dot(x, y, 1.6);
  }
  c.restore();
  g = c.createLinearGradient(0, H - 140, 0, H);
  g.addColorStop(0, "#08090b00");
  g.addColorStop(1, "#08090b");
  c.fillStyle = g;
  c.fillRect(0, H - 140, W, 140);
}
function frame(t) {
  if (!paused && visible && t - last > 32) {
    clock += Math.min(t - last, 60);
    offset += (target - offset) * 0.055;
    last = t;
    draw();
  }
  requestAnimationFrame(frame);
}
function motion() {
  document.body.classList.toggle(
    "paused",
    paused && !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  $("#motion").textContent = paused ? "▶" : "Ⅱ";
  $("#motion").setAttribute(
    "aria-label",
    paused ? "Play animation" : "Pause animation",
  );
}
$("#motion").onclick = () => {
  paused = !paused;
  motion();
};
$(".hero").onpointermove = (e) => (target = (e.clientX / W - 0.5) * 0.19);
new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(
  canvas,
);
new ResizeObserver(size).observe($(".hero"));
document.fonts.ready.then(size);
motion();
size();
requestAnimationFrame(frame);
