import { createMorning } from './morning.js';
import { createNight } from './night.js';
import { SEA } from './sea.js';
import { loadImage } from './webgl.js';

// Sharpness is the number of canvas pixels per CSS pixel. The paintings are soft,
// so on a large screen more than this makes no visible difference.
const SHARPEST = { wide: 1.5, tall: 2 };
const BLURRIEST = 0.7;
const IMAGE_WIDTH = { wide: 2560, tall: 1100 };

// A device that can't keep up moves down this list, and then draws fewer birds.
const EASE = [1, 0.8, 0.6];
const SLOW_FRAME_MS = 21; // under about 48 frames a second
const FRAMES_TO_JUDGE = 30;

const DRAG_AFTER = 10; // CSS pixels to the side. Until then it may still turn out to be a tap or scrolling.

const PAN = { x: 0.0045, y: 0.006 }; // how far the view moves, as a part of the painting
const PAN_SMOOTHING_MS = 420;

const phone = matchMedia('(max-width: 760px) and (max-aspect-ratio: 3/2)'); // the same as in the page's CSS
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const paintings = [
  { name: 'morning', create: createMorning, antialias: true }, // for the wings of the birds
  { name: 'night', create: createNight, antialias: false },
].map((painting) => ({ ...painting, canvas: document.querySelector(`#${painting.name}`), scene: null, isVisible: false, pan: [0, 0], losses: 0 }));

let level = 0; // in EASE
let frameRequest = 0;
let previousTime = 0;
let averageFrame = 16;
let framesJudged = 0;
let frameBeforeEasing = Infinity;
let canEase = true;
let mouse = { x: 0, y: 0 }; // from -1 to 1 across the window

function sharpness() {
  const shape = phone.matches ? 'tall' : 'wide';
  const best = Math.min(devicePixelRatio || 1, SHARPEST[shape], IMAGE_WIDTH[shape] / innerWidth);
  return Math.max(Math.min(best, BLURRIEST), best * EASE[level]);
}

// The still painting stays in place until the moving one is ready, and forever if that fails.
async function start(painting) {
  const { canvas, name, create, antialias } = painting;
  const isTall = phone.matches;
  const gl = canvas.getContext('webgl2', { alpha: false, antialias, depth: false, powerPreference: 'low-power' });
  if (!gl) return;
  // The browser chose between AVIF and WebP for the still picture at the top, so follow that. Masks and boats are always WebP, their edges have to be exact.
  // Its address also has the version of the pictures, see version.mjs.
  const still = document.querySelector('.painting img');
  const { pathname, search: version } = new URL(still.currentSrc || still.src);
  const format = pathname.endsWith('.avif') ? 'avif' : 'webp';
  const shape = `${name}-${isTall ? 'tall' : 'wide'}`;
  const files = [`${shape}.${format}`, `${shape}-mask.webp`];
  if (name === 'morning') files.push('boats.webp');
  // The scene gets everything else ready while its images are still on their way
  const images = Promise.all(files.map((file) => loadImage(`/img/${file}${version}`)));
  const scene = await create(gl, { isTall, images, sea: SEA[shape] });
  for (const image of await images) image.close();
  if (painting.canvas !== canvas) return; // it was replaced in the meantime

  painting.scene = scene;
  scene.resize(sharpness());
  scene.step(0);
  scene.draw();
  canvas.classList.add('ready');
  startOrStop();
}

function tryToStart(painting) {
  painting.hasStarted = true;
  start(painting).catch((error) => console.warn(`The ${painting.name} painting stays still.`, error));
}

// Phones have paintings of their own, so a different width class starts from scratch.
function restart(painting) {
  const { canvas } = painting;
  const fresh = canvas.cloneNode();
  fresh.classList.remove('ready');
  observer.unobserve(canvas);
  canvas.replaceWith(fresh);
  canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
  Object.assign(painting, { canvas: fresh, scene: null, isVisible: false, hasStarted: false });
  prepare(painting);
}

function frame(now) {
  frameRequest = requestAnimationFrame(frame);
  const elapsed = Math.max(0, Math.min(100, now - previousTime)); // the first frame can carry a time from before the start
  previousTime = now;
  averageFrame += (Math.min(elapsed, 50) - averageFrame) * 0.06; // one hiccup doesn't make a slow device
  // Frames are shown at a steady pace even when their timestamps are a little off
  const ms = Math.abs(elapsed - averageFrame) < averageFrame * 0.3 ? averageFrame : elapsed;
  easeOffIfSlow();
  for (const painting of paintings) {
    if (!painting.isVisible || !painting.scene) continue;
    movePan(painting, ms);
    painting.scene.step(ms);
    painting.scene.draw();
  }
}

// The view follows the mouse and the scrolling a little, which gives the painting depth.
function movePan({ canvas, scene, pan }, ms) {
  const box = canvas.getBoundingClientRect();
  const scrolled = Math.max(-1, Math.min(1, (innerHeight / 2 - (box.top + box.height / 2)) / innerHeight));
  const follow = 1 - Math.exp(-ms / PAN_SMOOTHING_MS);
  pan[0] += (mouse.x * PAN.x - pan[0]) * follow;
  pan[1] += (mouse.y * PAN.y * 0.5 + scrolled * PAN.y - pan[1]) * follow;
  scene.setPan(pan[0], pan[1]);
}

// Runs only while a painting is on screen, and never for people who prefer less motion.
function startOrStop() {
  const shouldRun = !reducedMotion.matches && paintings.some(({ isVisible, scene }) => isVisible && scene);
  if (shouldRun && !frameRequest) {
    previousTime = performance.now();
    framesJudged = 0;
    frameRequest = requestAnimationFrame(frame);
  } else if (!shouldRun && frameRequest) {
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
  }
}

function setLevel(newLevel) {
  level = newLevel;
  for (const { scene } of paintings) scene?.setSharpness(sharpness());
}

function easeOffIfSlow() {
  if (!canEase || ++framesJudged < FRAMES_TO_JUDGE || averageFrame < SLOW_FRAME_MS) return;
  framesJudged = 0;
  if (averageFrame > frameBeforeEasing * 0.93) {
    // The last step made no difference, so the browser itself holds back, to save power for example
    canEase = false;
    setLevel(level - 1);
    return;
  }
  if (level < EASE.length - 1) {
    frameBeforeEasing = averageFrame;
    setLevel(level + 1);
  } else {
    canEase = paintings[0].scene?.thin() ?? false;
  }
}

function positionOn(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return { x: event.clientX - box.left, y: event.clientY - box.top };
}

const observer = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const painting = paintings.find(({ canvas }) => canvas === target);
    if (painting) painting.isVisible = isIntersecting;
  }
  startOrStop();
});

function prepare(painting) {
  const { canvas } = painting;
  observer.observe(canvas);

  // Gets ready a little before it scrolls into view
  const approach = new IntersectionObserver(([{ isIntersecting }]) => {
    if (!isIntersecting) return;
    approach.disconnect();
    if (painting.canvas === canvas) tryToStart(painting);
  }, { rootMargin: '100% 0%' });
  approach.observe(canvas);

  let pressed = null; // where, while the mouse button or a finger is down
  let isDragging = false;
  const answer = (action, ...values) => {
    const isStill = !frameRequest;
    painting.scene?.[action]?.(...values, { isStill });
    if (isStill) painting.scene?.draw();
  };
  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button) return;
    pressed = positionOn(canvas, event);
    isDragging = false;
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!event.isPrimary) return;
    const point = positionOn(canvas, event);
    painting.scene?.setPointer(point);
    if (!pressed || !painting.scene?.drag) return;
    if (!isDragging) {
      const aside = Math.abs(point.x - pressed.x);
      if (aside < DRAG_AFTER || aside < Math.abs(point.y - pressed.y)) return;
      isDragging = true;
      canvas.setPointerCapture(event.pointerId);
      answer('drag', pressed);
    }
    answer('drag', point);
  });
  for (const type of ['pointerleave', 'pointerup', 'pointercancel']) {
    canvas.addEventListener(type, (event) => {
      if (!event.isPrimary) return;
      pressed = null;
      if (isDragging) painting.scene?.release();
      if (type !== 'pointerup' || event.pointerType !== 'mouse') painting.scene?.setPointer(null);
    });
  }
  // A click is a tap that didn't turn into scrolling or drawing
  canvas.addEventListener('click', (event) => {
    if (!isDragging) answer('touch', positionOn(canvas, event));
    isDragging = false;
  });
  canvas.addEventListener('webglcontextlost', () => {
    if (painting.canvas === canvas && ++painting.losses < 4) restart(painting);
  });
}

for (const painting of paintings) prepare(painting);

let width = innerWidth;
addEventListener('resize', () => {
  if (innerWidth === width) return; // only the height changed, as when a phone hides its address bar
  width = innerWidth;
  for (const { scene } of paintings) {
    scene?.resize(sharpness());
    scene?.draw();
  }
});
addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse') return;
  mouse = { x: event.clientX / innerWidth * 2 - 1, y: event.clientY / innerHeight * 2 - 1 };
}, { passive: true });
phone.addEventListener('change', () => paintings.forEach(restart));
reducedMotion.addEventListener('change', startOrStop);
