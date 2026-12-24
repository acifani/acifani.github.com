import { createFlock } from './flock.js';
import { createNightSky } from './night-sky.js';

const MAX_SHARPNESS = 2;
const LOW_SHARPNESS = 1.25;
const SLOW_FRAME_MS = 37; // slower than this is under about 27 frames a second
const FRAMES_BEFORE_EASING = 45;

const phone = matchMedia('(max-width: 760px)'); // the same width as in the page's CSS
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const flock = createFlock(document.querySelector('#flock'));
const nightSky = createNightSky(document.querySelector('#stars'), document.querySelector('#faint-stars'));
const scenes = [flock, nightSky];
const visible = new Set();

let sharpness = Math.min(MAX_SHARPNESS, devicePixelRatio || 1);
let frameRequest = 0;
let previousTime = 0;
let averageFrame = 16;
let framesSinceEasing = 0;

function resize() {
  for (const scene of scenes) {
    scene.resize({ isTall: phone.matches, sharpness });
    scene.draw();
  }
}

function frame(now) {
  frameRequest = requestAnimationFrame(frame);
  const ms = Math.min(60, now - previousTime);
  previousTime = now;
  easeOffIfSlow(ms);
  for (const scene of visible) {
    scene.step(ms);
    scene.draw();
  }
}

// Runs only while a painting is on screen, and never for people who prefer less motion.
function startOrStop() {
  const shouldRun = visible.size > 0 && !reducedMotion.matches;
  if (shouldRun && !frameRequest) {
    previousTime = performance.now();
    frameRequest = requestAnimationFrame(frame);
  } else if (!shouldRun && frameRequest) {
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
  }
}

// On a device that can't keep up, draw a little coarser first, then with fewer birds.
function easeOffIfSlow(ms) {
  averageFrame += (ms - averageFrame) * 0.06;
  framesSinceEasing++;
  if (averageFrame < SLOW_FRAME_MS || framesSinceEasing < FRAMES_BEFORE_EASING) return;
  framesSinceEasing = 0;
  if (sharpness > LOW_SHARPNESS) {
    sharpness = LOW_SHARPNESS;
    for (const scene of scenes) scene.setSharpness(sharpness);
  } else if (visible.has(flock)) {
    flock.thin();
  }
}

function positionOn(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return { x: event.clientX - box.left, y: event.clientY - box.top };
}

flock.canvas.addEventListener('pointermove', (event) => flock.setPointer(positionOn(flock.canvas, event)));
flock.canvas.addEventListener('pointerleave', () => flock.setPointer(null));
nightSky.canvas.addEventListener('click', (event) => {
  nightSky.light(positionOn(nightSky.canvas, event));
  nightSky.draw();
});

resize();

let width = flock.canvas.offsetWidth;
new ResizeObserver(() => {
  if (flock.canvas.offsetWidth === width) return; // only the height changed
  width = flock.canvas.offsetWidth;
  resize();
}).observe(flock.canvas);

const observer = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const scene = scenes.find(({ canvas }) => canvas === target);
    if (isIntersecting) visible.add(scene);
    else visible.delete(scene);
  }
  startOrStop();
});
for (const { canvas } of scenes) observer.observe(canvas);
reducedMotion.addEventListener('change', startOrStop);
