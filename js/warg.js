import { MeshoptDecoder } from '../assets/vendor/meshopt.js';
import {
  WebGLRenderer,
  PerspectiveCamera,
  Scene,
  Vector3,
  HemisphereLight,
  DirectionalLight,
  OrbitControls,
  GLTFLoader,
} from '../assets/vendor/three.js';

const assemblies = {
  'landing-gear': {
    camera: [0.58, 0.34, 1],
    distance: 0.65,
    offsets: {
      MountingClampUpper: [0, 0.063, 0],
      MountingClampLower: [0, 0.038, 0],
      WeakNeckSocket: [0, 0.021, 0],
      TubeTJoint: [0, -0.03, 0],
      HorizontalTube: [0, -0.083, 0],
    },
  },
  'esc-case': {
    camera: [0.66, 0.36, 1],
    distance: 0.16,
    offsets: {
      ESCCaseUpper: [0, 0, 0.034],
      ESCCaseLower: [0, 0, -0.034],
    },
  },
};

export async function mount(viewer, data) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const { scene: model } = await loader.parseAsync(data, '');
  if (!viewer.isConnected) return;
  const name = viewer.dataset.assembly;
  const settings = assemblies[name];
  const canvas = viewer.querySelector('canvas');
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.002, 5);
  camera.position.set(...settings.camera).setLength(settings.distance);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.rotateSpeed = 0.68;
  const light = new DirectionalLight(0xffecd3, 2.1);
  light.position.set(-3, 5, 4);
  const rim = new DirectionalLight(0x94dfff, 2.4);
  rim.position.set(3, 2, -3);
  scene.add(new HemisphereLight(0xe8e4ff, 0x9086be, 1.55), light, rim);
  scene.add(model);
  const parts = Object.entries(settings.offsets).map(([id, delta]) => {
    const part = model.getObjectByName(id);
    return { part, origin: part.position.clone(), vector: new Vector3(...delta) };
  });

  const draw = () => renderer.render(scene, camera);
  let dirty = false;
  controls.addEventListener('change', () => {
    if (dirty) return;
    dirty = true;
    requestAnimationFrame(() => {
      dirty = false;
      draw();
    });
  });
  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    if (
      camera.aspect === clientWidth / clientHeight &&
      canvas.width === Math.floor(clientWidth * renderer.getPixelRatio())
    )
      return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    draw();
  };
  new ResizeObserver(resize).observe(canvas);
  resize();
  viewer.classList.add('ready');
  const toggle = viewer.querySelector('[data-separate]');
  let amount = 0;
  let scale = 1;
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
      for (const { part, origin, vector } of parts) {
        part.position.copy(origin).addScaledVector(vector, amount);
      }
      camera.position.setLength(settings.distance * scale * (1 + 0.4 * amount));
      draw();
      if (t < 1) frame = requestAnimationFrame(animate);
    }
    animate(start);
  }
  toggle.addEventListener('click', () => spread(toggle.getAttribute('aria-pressed') !== 'true'));
  viewer.querySelector('[data-reset]').addEventListener('click', () => {
    scale = 1;
    controls.reset();
    spread(false, true);
  });
  function zoom(factor) {
    scale = Math.max(0.48, Math.min(2.5, scale * factor));
    camera.position.setLength(settings.distance * scale * (1 + 0.4 * amount));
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
    else if (event.key === 'Home') viewer.querySelector('[data-reset]').click();
    else return;
    event.preventDefault();
  });
  canvas.addEventListener('webglcontextlost', () => {
    viewer.classList.remove('ready');
    viewer.querySelector('.model-status').textContent = '3D view paused';
  });
  canvas.addEventListener('webglcontextrestored', () => {
    draw();
    viewer.classList.add('ready');
  });
}
