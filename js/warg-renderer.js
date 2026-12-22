import { MeshoptDecoder } from '../assets/vendor/meshopt.js';
import {
  WebGLRenderer,
  PerspectiveCamera,
  Scene,
  Vector3,
  Box3,
  HemisphereLight,
  DirectionalLight,
  GLTFLoader,
} from '../assets/vendor/three.js';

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

export async function createScene(canvas, data, settings, onPause) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const { scene: model } = await loader.parseAsync(data, '');
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(settings.fov, 1, 0.002, 5);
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
  let previous;
  let paused = false;

  function draw(view) {
    if (paused) return;
    const { width, height, orientation, amount, scale } = view;
    if (!previous || width !== previous.width || height !== previous.height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    if (amount !== previous?.amount) {
      for (const { part, origin, vector } of parts) {
        part.position.copy(origin).addScaledVector(vector, amount);
      }
    }
    previous = view;
    camera.quaternion.fromArray(orientation);
    rotation.copy(camera.quaternion).invert();
    let distance = settings.distance + (settings.separatedDistance - settings.distance) * amount;
    for (const { offset, position } of bounds) {
      point.copy(position).add(offset).applyQuaternion(rotation);
      const height = Math.max(Math.abs(point.x) / camera.aspect, Math.abs(point.y));
      distance = Math.max(distance, point.z + height / halfHeight);
    }
    camera.position.set(0, 0, scale * distance).applyQuaternion(camera.quaternion);
    renderer.render(scene, camera);
  }

  canvas.addEventListener('webglcontextlost', () => {
    paused = true;
    onPause(true);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    paused = false;
    if (previous) draw(previous);
    onPause(false);
  });
  await renderer.compileAsync(scene, camera);
  return draw;
}

if (typeof document === 'undefined') {
  let draw;
  self.onmessage = async ({ data }) => {
    if (data.canvas) {
      try {
        draw = await createScene(data.canvas, data.model, data.settings, (paused) =>
          self.postMessage(paused ? 'paused' : 'restored')
        );
      } catch {
        self.postMessage('unavailable');
        return;
      }
    }
    draw(data.view);
    self.postMessage('drawn');
  };
}
