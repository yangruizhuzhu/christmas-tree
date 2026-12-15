import { Renderer, Scene, particles, Sound, palette } from "./engine.js";

const canvas = document.querySelector("canvas");
const status = document.querySelector("p");
const mobile = matchMedia("(pointer: coarse)").matches;
const scene = new Scene(matchMedia("(prefers-reduced-motion: reduce)").matches);
const sound = new Sound();
const renderer = await Renderer.create(canvas, particles(mobile ? 0.55 : 1));
if (!renderer) {
  status.textContent = "请使用支持 WebGL 2 的浏览器打开。";
  throw Error("WebGL 2 unavailable");
}
renderer.palette(palette("rose").data);
status.remove();
let scale;
function resize() {
  scale = Math.min(devicePixelRatio, 2);
  renderer.resize(
    Math.round(canvas.clientWidth * scale),
    Math.round(canvas.clientHeight * scale),
  );
}
resize();
new ResizeObserver(resize).observe(canvas);
let last = performance.now();
function draw(now) {
  scene.beat(sound.level());
  scene.step(Math.min(0.05, (now - last) / 1000));
  last = now;
  renderer.draw(
    scene.frame(canvas.width, canvas.height, (mobile ? 20 : 34) * scale),
  );
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

let muted = false;
const controller = new AbortController();
function play() {
  if (!muted) sound.start(controller.signal).catch(() => {});
}
function toggle() {
  const scatter = scene.mode === "tree";
  scene.setMode(scatter ? "galaxy" : "tree");
  canvas.dataset.mode = scene.mode;
  scene.burst();
  if (!muted) sound.chime(scatter);
}
document.addEventListener("visibilitychange", () =>
  sound.suspend(document.hidden),
);
window.addEventListener("keydown", (e) => {
  if (e.repeat) return;
  if (e.key.toLowerCase() === "m") {
    muted = !muted;
    if (muted) sound.stop();
  }
  play();
  if (e.code === "Space") {
    e.preventDefault();
    toggle();
  }
  if (e.key === "ArrowLeft") scene.nudge(-1.2);
  if (e.key === "ArrowRight") scene.nudge(1.2);
});
let drag;
canvas.onpointerdown = (e) => {
  if (!e.isPrimary) return;
  play();
  canvas.setPointerCapture(e.pointerId);
  scene.grab();
  drag = { x: e.clientX, y: e.clientY, time: e.timeStamp, distance: 0 };
};
canvas.onpointermove = (e) => {
  if (!e.isPrimary) return;
  if (!drag) {
    scene.hover(
      (2 * e.clientX) / canvas.clientWidth - 1,
      1 - (2 * e.clientY) / canvas.clientHeight,
    );
    return;
  }
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  scene.drag(
    dx / canvas.clientHeight,
    dy / canvas.clientHeight,
    (e.timeStamp - drag.time) / 1000,
  );
  drag = {
    x: e.clientX,
    y: e.clientY,
    time: e.timeStamp,
    distance: drag.distance + Math.hypot(dx, dy),
  };
};
canvas.onpointerup = (e) => {
  if (!drag || !e.isPrimary) return;
  scene.letGo((e.timeStamp - drag.time) / 1000);
  if (drag.distance < 6) {
    if (
      scene.mode === "tree" &&
      scene.hitsStar(e.clientX * scale, e.clientY * scale, 42 * scale)
    ) {
      scene.burst();
      if (!muted) sound.sparkle();
    } else toggle();
  }
  drag = null;
};
canvas.onpointercancel = () => {
  drag = null;
  scene.letGo(1);
};
canvas.onwheel = (e) => {
  e.preventDefault();
  scene.zoom(Math.exp(e.deltaY * 0.0012));
};
