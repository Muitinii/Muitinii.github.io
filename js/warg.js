import { MeshoptDecoder } from '../assets/vendor/meshopt.js';
import {
  WebGLRenderer,
  PerspectiveCamera,
  Scene,
  Vector3,
  Box3,
  HemisphereLight,
  DirectionalLight,
  OrbitControls,
  GLTFLoader,
} from '../assets/vendor/three.js';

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

function corners(model) {
  const points = [];
  for (const part of model.children) {
    const { min, max } = new Box3().setFromObject(part);
    for (const x of [min.x, max.x]) {
      for (const y of [min.y, max.y]) {
        for (const z of [min.z, max.z]) {
          const offset = new Vector3(x, y, z).sub(part.position);
          points.push({ offset, position: part.position });
        }
      }
    }
  }
  return points;
}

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
  const camera = new PerspectiveCamera(settings.fov, 1, 0.002, 5);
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

  const bounds = corners(model);
  const point = new Vector3();
  const rotation = camera.quaternion.clone();
  const halfHeight = Math.tan((settings.fov * Math.PI) / 360) * 0.93;
  let amount = 0;
  let scale = 1;
  function draw() {
    rotation.copy(camera.quaternion).invert();
    let distance = settings.distance + (settings.separatedDistance - settings.distance) * amount;
    for (const { offset, position } of bounds) {
      point.copy(position).add(offset).applyQuaternion(rotation);
      const height = Math.max(Math.abs(point.x) / camera.aspect, Math.abs(point.y));
      distance = Math.max(distance, point.z + height / halfHeight);
    }
    camera.position.setLength(scale * distance);
    renderer.render(scene, camera);
  }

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
  canvas.addEventListener('webglcontextlost', () => {
    viewer.classList.remove('ready');
    viewer.querySelector('.model-status').textContent = '3D view paused';
  });
  canvas.addEventListener('webglcontextrestored', () => {
    draw();
    viewer.classList.add('ready');
  });
}
