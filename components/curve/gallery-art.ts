import * as THREE from "three";
import { corridorHalfWidth, pathFrame } from "./geometry";
import type { CorridorProject } from "./projects";

/** A floor inscription: strong expanded type, with optical depth compensation. */
export function floorInscription(project: CorridorProject, anisotropy: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext("2d")!;
  const family = getComputedStyle(document.body).fontFamily;
  const title = project.title.toUpperCase();
  const words = title.split(" ");
  let lines = [title];
  if (title.length > 23) {
    let split = 1;
    for (let i = 2; i < words.length; i++) {
      if (
        Math.abs(
          words.slice(0, i).join(" ").length - words.slice(i).join(" ").length,
        ) <
        Math.abs(
          words.slice(0, split).join(" ").length -
            words.slice(split).join(" ").length,
        )
      )
        split = i;
    }
    lines = [words.slice(0, split).join(" "), words.slice(split).join(" ")];
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ff8651";
  ctx.font = `600 32px ${family}`;
  ctx.fillText(
    `${String(project.rank + 1).padStart(2, "0")}  ${project.wallSide === "left" ? "←" : "→"}`,
    512,
    32,
  );
  ctx.fillStyle = "#f0f0ec";
  ctx.font = `800 ${lines.length === 1 ? 124 : 100}px ${family}`;
  lines.forEach((line, index) => {
    ctx.save();
    ctx.translate(512, lines.length === 1 ? 170 : 128 + index * 100);
    // Modest horizontal expansion within a fixed safe measure, including long names.
    ctx.scale(Math.min(1.18, 960 / ctx.measureText(line).width), 1);
    ctx.fillText(line, 0, 0);
    ctx.restore();
  });
  ctx.font = `600 36px ${family}`;
  ctx.fillStyle = "#e1ddd5";
  ctx.fillText(project.invitation, 512, 330, 944);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

/** Decal vertices follow the actual curved wall, so even wide art cannot peel off. */
export function wallArtGeometry(
  distance: number,
  side: "left" | "right",
  halfWidth: number,
  width: number,
  height: number,
  centerY: number,
) {
  const positions: number[] = [],
    uvs: number[] = [],
    indices: number[] = [];
  const sign = side === "left" ? -1 : 1;
  const segments = 16;
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const station = distance - sign * (u - 0.5) * width;
    const f = pathFrame(station);
    const point = f.position.addScaledVector(
      f.right,
      sign * (corridorHalfWidth(station, halfWidth) - 0.024),
    );
    for (const v of [0, 1]) {
      positions.push(point.x, centerY + (v - 0.5) * height, point.z);
      uvs.push(u, v);
    }
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
