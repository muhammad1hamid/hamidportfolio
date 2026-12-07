import * as THREE from "three";
import { corridorHalfWidth, pathFrame, ribbonGeometry } from "./geometry";
import type { CorridorProject } from "./projects";
import {
  floorInscription,
  floorBayOutline,
  wallArtGeometry,
} from "./gallery-art";

type Mount = {
  project: CorridorProject;
  width: number;
  anchor: { position: THREE.Vector3; quaternion: THREE.Quaternion };
};
const up = new THREE.Vector3(0, 1, 0);

function grain() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(128, 128);
  let seed = 91;
  for (let i = 0; i < image.data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const value = 222 + (seed % 11);
    image.data.set([value, value, value, 255], i);
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function titleTexture(title: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 112;
  const ctx = canvas.getContext("2d")!;
  const family = getComputedStyle(document.body).fontFamily;
  let size = 52;
  ctx.font = `600 ${size}px ${family}`;
  while (ctx.measureText(title).width > 728 && size > 22)
    ctx.font = `600 ${--size}px ${family}`;
  ctx.fillStyle = "#dedbd3";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(title, 384, 56);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  return texture;
}

/** Every fixture shares the corridor frame; no viewport decorations. */
export function populateArchitecture(
  root: THREE.Group,
  frames: Mount[],
  mobile: boolean,
  invalidate: () => void,
  anisotropy: number,
) {
  const half = mobile ? 2.12 : 3.2;
  const height = mobile ? 3.4 : 3.75;
  const stone = grain();
  const box = new THREE.BoxGeometry(1, 1, 1);
  const plane = new THREE.PlaneGeometry(1, 1);
  const dark = new THREE.MeshStandardMaterial({
    color: 0x23282b,
    roughness: 0.89,
  });
  const metal = new THREE.MeshStandardMaterial({
    color: 0x686d6d,
    roughness: 0.48,
    metalness: 0.65,
  });
  const seam = new THREE.MeshBasicMaterial({ color: 0x191d20 });
  const warm = new THREE.MeshBasicMaterial({
    color: 0xd9cdb4,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  const batches = new Map<THREE.Material, THREE.Matrix4[]>();
  let disposed = false;
  const loadedMaps = new Set<THREE.Texture>();
  const loader = new THREE.TextureLoader();
  const loadArt = (src: string, material: THREE.MeshBasicMaterial) => {
    const map = loader.load(src, () => {
      if (disposed) {
        map.dispose();
        return;
      }
      material.opacity = 1;
      material.needsUpdate = true;
      invalidate();
    });
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = anisotropy;
    material.map = map;
    loadedMaps.add(map);
  };
  const addBox = (
    position: THREE.Vector3,
    quaternion: THREE.Quaternion,
    scale: THREE.Vector3,
    material: THREE.Material,
  ) => {
    const items = batches.get(material) ?? [];
    items.push(new THREE.Matrix4().compose(position, quaternion, scale));
    batches.set(material, items);
  };
  const localBox = (
    matrix: THREE.Matrix4,
    xyz: number[],
    size: number[],
    material: THREE.Material,
  ) => {
    const p = new THREE.Vector3(...xyz).applyMatrix4(matrix);
    const q = new THREE.Quaternion().setFromRotationMatrix(matrix);
    addBox(p, q, new THREE.Vector3(...size), material);
  };

  for (const surface of [
    "left",
    "right",
    "floor",
    "ceiling",
    "light-left",
    "light-right",
  ] as const) {
    const light = surface.startsWith("light");
    const ceiling = surface === "ceiling";
    const material = light
      ? warm
      : new THREE.MeshStandardMaterial({
          color: surface === "floor" ? 0x454a4c : ceiling ? 0x4a4f52 : 0x3d4448,
          map: stone,
          vertexColors: true,
          roughness: 0.94,
          metalness: 0.06,
          emissive: ceiling ? 0x32383c : 0x171d21,
          emissiveIntensity: ceiling ? 0.38 : 0.16,
          side: THREE.DoubleSide,
        });
    const mesh = new THREE.Mesh(
      ribbonGeometry(
        half,
        height,
        surface,
        frames
          .filter((f) => f.project.wallSide === surface)
          .map((f) => f.project.distance),
      ),
      material,
    );
    mesh.userData.occluder = !light;
    root.add(mesh);
  }

  // Shared instanced panel joints, ceiling baffles and recessed fixture housings.
  for (let d = 3.2; d < 88; d += mobile ? 6.4 : 4.3) {
    const frame = pathFrame(d);
    const h = corridorHalfWidth(d, half);
    const q = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(
        frame.right,
        up,
        frame.tangent.clone().negate(),
      ),
    );
    addBox(
      frame.position.clone().setY(height - 0.025),
      q,
      new THREE.Vector3(h * 2, 0.045, 0.04),
      dark,
    );
    for (const side of [-1, 1]) {
      addBox(
        frame.position
          .clone()
          .addScaledVector(frame.right, side * (h - 0.005))
          .setY(height / 2),
        q,
        new THREE.Vector3(0.015, height, 0.022),
        seam,
      );
    }
  }

  frames.forEach(({ project, anchor, width }) => {
    const pictureHeight = width / project.imageAspect;
    const matrix = new THREE.Matrix4().compose(
      anchor.position,
      anchor.quaternion,
      new THREE.Vector3(1, 1, 1),
    );
    localBox(
      matrix,
      [0, 0, -0.045],
      [width + 0.18, pictureHeight + 0.18, 0.035],
      dark,
    );
    localBox(
      matrix,
      [0, pictureHeight / 2 + 0.22, 0.015],
      [width * 0.57, 0.045, 0.18],
      metal,
    );
    localBox(
      matrix,
      [0, pictureHeight / 2 + 0.194, 0.09],
      [width * 0.45, 0.009, 0.035],
      warm,
    );
    const titleMap = titleTexture(project.title);
    const titleMaterial = new THREE.MeshBasicMaterial({
      map: titleMap,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
    const plaque = new THREE.Mesh(plane, titleMaterial);
    plaque.scale.set(1.86, (1.86 * 112) / 768, 1);
    plaque.position.copy(
      new THREE.Vector3(0, -pictureHeight / 2 - 0.25, 0.02).applyMatrix4(
        matrix,
      ),
    );
    plaque.quaternion.copy(anchor.quaternion);
    plaque.userData.title = project.title;
    root.add(plaque);
    const floorFrame = pathFrame(project.floorBay.center);
    const floorMaterial = new THREE.MeshBasicMaterial({
      map: floorInscription(project, anisotropy),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const floorLabel = new THREE.Mesh(plane, floorMaterial);
    // The inscription stays on the centreline, regardless of the project's wall.
    // Extra physical depth counters foreshortening when read at walking height.
    floorLabel.scale.set(mobile ? 3.55 : 5.45, mobile ? 2.25 : 2.4, 1);
    floorLabel.position.copy(floorFrame.position).setY(0.014);
    floorLabel.quaternion.setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(floorFrame.right, floorFrame.tangent, up),
    );
    floorLabel.userData.floorTitle = project.title;
    floorLabel.userData.invitation = project.invitation;
    floorLabel.userData.projectId = project.id;
    floorLabel.userData.station = project.floorBay.center;
    floorLabel.userData.bayStart = project.floorBay.start;
    floorLabel.userData.bayEnd = project.floorBay.end;
    root.add(floorLabel);
  });

  const bayVertices: number[] = [];
  root.userData.floorBays = frames.map(({ project }) => {
    const outline = floorBayOutline(
      project.floorBay.start,
      project.floorBay.end,
      half,
    );
    bayVertices.push(...outline.getAttribute("position").array);
    outline.dispose();
    return { id: project.id, side: project.wallSide, ...project.floorBay };
  });
  const bayGeometry = new THREE.BufferGeometry();
  bayGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(bayVertices, 3),
  );
  const bayLines = new THREE.LineSegments(
    bayGeometry,
    new THREE.LineBasicMaterial({
      color: 0x666965,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  root.add(bayLines);

  // Original homepage marks printed onto the curved walls, between the exhibits.
  // Four shared textures/materials; no extra lighting, scroll engine or render loop.
  const marks = ["rocket", "plane", "code", "bulb"];
  const markMaterials = marks.map((name) => {
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
      color: 0x8c9698,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    loadArt(`/images/curve/hero-mark-${name}.webp`, material);
    return material;
  });
  frames.forEach(({ project }, index) => {
    // A given wall has a frame every other station. The next station on that
    // wall is empty, leaving a generous separation from both neighbouring frames.
    const station = project.distance - 4.0;
    const mark = index % marks.length;
    const size = mobile ? 1.3 : 1.7;
    const decal = new THREE.Mesh(
      wallArtGeometry(
        station,
        project.wallSide,
        half,
        size,
        size,
        index % 2 ? 2.15 : 1.95,
      ),
      markMaterials[mark],
    );
    decal.userData.wallArt = {
      kind: marks[mark],
      station,
      side: project.wallSide,
    };
    root.add(decal);
  });

  // Recessed, gently curved end wall with a framed portfolio print.
  const end = pathFrame(87.5);
  const endQ = new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(end.right, up, end.tangent.clone().negate()),
  );
  const terminal = new THREE.Group();
  terminal.position.copy(end.position);
  terminal.quaternion.copy(endQ);
  terminal.userData.installation = "THE CONVERGENCE";
  const endHalf = corridorHalfWidth(87.5, half);
  const wallGeo = new THREE.PlaneGeometry(endHalf * 2, height, 32, 1);
  const vertices = wallGeo.getAttribute("position");
  for (let i = 0; i < vertices.count; i++) {
    const u = vertices.getX(i) / endHalf;
    vertices.setZ(i, -0.3 * (1 - u * u));
  }
  wallGeo.computeVertexNormals();
  const endWall = new THREE.Mesh(
    wallGeo,
    new THREE.MeshStandardMaterial({
      color: 0x3a4143,
      roughness: 0.87,
      emissive: 0x181c1e,
      emissiveIntensity: 0.25,
    }),
  );
  endWall.position.y = height / 2;
  root.add(terminal);
  terminal.add(endWall);
  // A real capture of Hamid's existing hero, mounted in world space. Its pose
  // never follows the camera, including on resize, pinch zoom or frame return.
  const installation = new THREE.Group();
  installation.position.set(0, height / 2 + 0.02, 0.09);
  terminal.add(installation);
  const artWidth = mobile ? 2.35 : 5.25;
  const artHeight = artWidth / 1.6;
  const backing = new THREE.Mesh(box, dark);
  backing.scale.set(artWidth + 0.12, artHeight + 0.12, 0.1);
  installation.add(backing);
  const printMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    toneMapped: false,
    transparent: true,
    opacity: 0,
  });
  loadArt("/images/curve/hamid-gallery-hero.webp", printMaterial);
  const print = new THREE.Mesh(plane, printMaterial);
  print.position.z = 0.056;
  print.scale.set(artWidth, artHeight, 1);
  print.userData.endArtwork = true;
  installation.add(print);
  const mountingBar = new THREE.Mesh(box, metal);
  mountingBar.scale.set(artWidth * 0.65, 0.04, 0.18);
  mountingBar.position.set(0, artHeight / 2 + 0.11, 0.05);
  installation.add(mountingBar);
  const pictureLight = new THREE.Mesh(box, warm);
  pictureLight.scale.set(artWidth * 0.6, 0.008, 0.05);
  pictureLight.position.set(0, artHeight / 2 + 0.086, 0.1);
  installation.add(pictureLight);

  const glow = new THREE.PointLight(0xffd5a6, mobile ? 4 : 7, 10, 2);
  glow.position.set(0, 2.9, 1.2);
  terminal.add(glow);

  for (const [material, transforms] of batches) {
    const mesh = new THREE.InstancedMesh(box, material, transforms.length);
    transforms.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
    root.add(mesh);
  }
  return () => {
    disposed = true;
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const maps = new Set<THREE.Texture>(loadedMaps);
    root.traverse((node) => {
      if (node instanceof THREE.Mesh || node instanceof THREE.LineSegments) {
        geometries.add(node.geometry);
        const list = Array.isArray(node.material)
          ? node.material
          : [node.material];
        for (const material of list) {
          materials.add(material);
          const map = (material as THREE.MeshStandardMaterial).map;
          if (map) maps.add(map);
        }
      }
    });
    maps.forEach((map) => map.dispose());
    materials.forEach((material) => material.dispose());
    geometries.forEach((geometry) => geometry.dispose());
    root.clear();
  };
}
