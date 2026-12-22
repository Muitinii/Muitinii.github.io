import { OrbitControls, PerspectiveCamera, Vector3 } from '../assets/vendor/three.js';

const assemblies = {
  'landing-gear': {
    camera: [0.64, 0.36, 1],
    fov: 24,
    distance: 0.79,
    separatedDistance: 1.415,
    offsets: {
      MountingClampUpper: [0, 0.106, -0.012],
      MountingClampLower: [0, 0.066, -0.012],
      NewWeakNeckSocket: [0, 0.042, -0.011],
      TubeTJoint: [0, -0.05, 0.013],
      Skid: [0, -0.114, 0.013],
      HorizontalTubeSupport1: [-0.046, -0.114, 0.013],
      HorizontalTubeSupport2: [0.046, -0.114, 0.013],
    },
  },
  'esc-case': {
    camera: [0.66, 0.36, 1],
    fov: 32,
    distance: 0.16,
    separatedDistance: 0.224,
    offsets: {
      ESCCaseUpper: [0, 0, 0.034],
      ESCCaseLower: [0, 0, -0.034],
    },
  },
};

const rendererUrl = new URL('./warg-renderer.js', import.meta.url);
rendererUrl.search = new URL(import.meta.url).search;

function startWorker(canvas, model, settings, view, onPause) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(rendererUrl, { type: 'module' });
    let busy = true;
    let pending;
    function draw(view) {
      if (busy) {
        pending = view;
        return;
      }
      busy = true;
      worker.postMessage({ view });
    }
    function fail() {
      worker.terminate();
      reject(new Error('Offscreen rendering unavailable'));
    }
    worker.onerror = fail;
    worker.onmessage = ({ data }) => {
      if (data === 'unavailable') return fail();
      if (data === 'paused' || data === 'restored') return onPause(data === 'paused');
      busy = false;
      resolve(draw);
      if (pending) {
        const next = pending;
        pending = null;
        draw(next);
      }
    };
    try {
      const display = canvas.transferControlToOffscreen();
      worker.postMessage({ canvas: display, model, settings, view }, [display]);
    } catch {
      fail();
    }
  });
}

export async function mount(viewer, data) {
  if (!viewer.isConnected) return;
  const settings = assemblies[viewer.dataset.assembly];
  let canvas = viewer.querySelector('canvas');
  const camera = new PerspectiveCamera(settings.fov, 1, 0.002, 5);
  camera.position.set(...settings.camera).setLength(settings.distance);
  camera.lookAt(0, 0, 0);
  let amount = 0;
  let scale = 1;
  let width = 1;
  let height = 1;
  function view() {
    return { width, height, orientation: camera.quaternion.toArray(), amount, scale };
  }
  function measure() {
    const ratio = Math.min(devicePixelRatio, 1.6);
    const w = Math.floor(canvas.clientWidth * ratio);
    const h = Math.floor(canvas.clientHeight * ratio);
    if (!w || !h || (w === width && h === height)) return false;
    width = w;
    height = h;
    return true;
  }
  function onPause(paused) {
    viewer.classList.toggle('ready', !paused);
    viewer.querySelector('.model-status').textContent = '3D view paused';
  }

  measure();
  let render;
  if (canvas.transferControlToOffscreen && window.Worker) {
    try {
      render = await startWorker(canvas, data, settings, view(), onPause);
    } catch {
      const replacement = canvas.cloneNode();
      canvas.replaceWith(replacement);
      canvas = replacement;
    }
  }
  if (!render) {
    const { createScene } = await import(rendererUrl);
    render = await createScene(canvas, data, settings, onPause);
    render(view());
  }
  const draw = () => render(view());
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.rotateSpeed = 0.68;
  let dirty = false;
  controls.addEventListener('change', () => {
    if (dirty) return;
    dirty = true;
    requestAnimationFrame(() => {
      dirty = false;
      draw();
    });
  });
  new ResizeObserver(() => {
    if (measure()) draw();
  }).observe(canvas);
  viewer.classList.add('ready');
  const toggle = viewer.querySelector('[data-separate]');
  let frame;
  function spread(open, instant = false) {
    cancelAnimationFrame(frame);
    toggle.setAttribute('aria-pressed', open);
    toggle.textContent = open ? 'Assemble' : 'Separate';
    const start = performance.now();
    const from = amount;
    function animate(now) {
      const t = instant || quiet ? 1 : Math.min(1, Math.max(0, (now - start) / 460));
      amount = from + (Number(open) - from) * t * t * (3 - 2 * t);
      draw();
      if (t < 1) frame = requestAnimationFrame(animate);
    }
    animate(start);
  }
  toggle.addEventListener('click', () => spread(toggle.getAttribute('aria-pressed') !== 'true'));
  function zoom(factor) {
    scale = Math.max(0.48, Math.min(2.5, scale * factor));
    draw();
  }
  for (const button of viewer.querySelectorAll('[data-zoom]')) {
    button.addEventListener('click', () => zoom(Number(button.dataset.zoom)));
  }
  canvas.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const keys = { ArrowLeft: [0, 1], ArrowRight: [0, -1], ArrowUp: [1, 0], ArrowDown: [-1, 0] };
    const rotation = keys[event.key];
    if (rotation) {
      const axis = new Vector3(...rotation, 0).applyQuaternion(camera.quaternion);
      camera.position.applyAxisAngle(axis, Math.PI / 14);
      controls.update();
    } else if (event.key === '+' || event.key === '=') zoom(0.83);
    else if (event.key === '-') zoom(1.2);
    else if (event.key === 'Home') {
      scale = 1;
      controls.reset();
      spread(false, true);
    } else return;
    event.preventDefault();
  });
}
