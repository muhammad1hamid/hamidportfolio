"use client";

import { useEffect, useRef } from "react";
import { ResponsiveImage } from "@/components/seo/ResponsiveImage";

export function ChromeMark() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = host.current;
    if (!target || !("IntersectionObserver" in window)) return;
    const motion = matchMedia(
      "(min-width: 701px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let revision = 0;
    let cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const current = revision;
        try {
          const T = await import("three");
          if (current !== revision || !motion.matches) return;
          const scene = new T.Scene();
          const camera = new T.PerspectiveCamera(
            32,
            target.clientWidth / target.clientHeight,
            0.1,
            30,
          );
          camera.position.z = 7;
          const renderer = new T.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "low-power",
          });
          renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
          renderer.setSize(target.clientWidth, target.clientHeight);
          renderer.setClearColor(0x000000, 0);
          target.appendChild(renderer.domElement);
          target.classList.add("has-canvas");
          const mark = new T.Group();
          // Fine relief gives the existing H a matte, mineral surface.
          const grain = document.createElement("canvas");
          grain.width = grain.height = 128;
          const grainContext = grain.getContext("2d");
          let relief: InstanceType<typeof T.CanvasTexture> | undefined;
          if (grainContext) {
            const pixels = grainContext.createImageData(128, 128);
            let seed = 17;
            for (let i = 0; i < pixels.data.length; i += 4) {
              seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
              const value = 105 + (seed % 46);
              pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value;
              pixels.data[i + 3] = 255;
            }
            grainContext.putImageData(pixels, 0, 0);
            relief = new T.CanvasTexture(grain);
          }
          const material = new T.MeshStandardMaterial({
            color: 0xe7d3b8,
            metalness: 0,
            roughness: 0.96,
            bumpMap: relief,
            bumpScale: 0.018,
          });
          const geometry = new T.BoxGeometry(0.52, 2.4, 0.6);
          const horizontal = new T.BoxGeometry(1.7, 0.52, 0.6);
          [-0.85, 0.85].forEach((x) => {
            const mesh = new T.Mesh(geometry, material);
            mesh.position.x = x;
            mark.add(mesh);
          });
          mark.add(new T.Mesh(horizontal, material));
          scene.add(mark, new T.AmbientLight(0xfff4e4, 0.8));
          const key = new T.DirectionalLight(0xffedd7, 2.2);
          key.position.set(-3, 4, 5);
          scene.add(key);
          const rim = new T.DirectionalLight(0xffd2a3, 0.6);
          rim.position.set(3, -2, 1);
          scene.add(rim);
          let px = 0,
            py = 0,
            frame = 0,
            visible = true;
          const move = (e: MouseEvent) => {
            const rect = target.getBoundingClientRect();
            px = ((e.clientX - rect.left) / rect.width - 0.5) * 0.2;
            py = ((e.clientY - rect.top) / rect.height - 0.5) * 0.12;
          };
          const render = (time: number) => {
            if (!visible || document.hidden) {
              frame = 0;
              return;
            }
            mark.rotation.y +=
              (-0.38 + Math.sin(time * 0.00025) * 0.12 + px - mark.rotation.y) *
              0.035;
            mark.rotation.x += (0.15 + py - mark.rotation.x) * 0.035;
            mark.rotation.z = -0.1;
            renderer.render(scene, camera);
            frame = requestAnimationFrame(render);
          };
          const start = () => {
            if (!frame && visible && !document.hidden)
              frame = requestAnimationFrame(render);
          };
          const visibility = new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting;
            start();
          });
          visibility.observe(target);
          const resize = new ResizeObserver(() => {
            if (!target.clientWidth) return;
            camera.aspect = target.clientWidth / target.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(target.clientWidth, target.clientHeight);
          });
          resize.observe(target);
          target.addEventListener("mousemove", move);
          document.addEventListener("visibilitychange", start);
          start();
          cleanup = () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            visibility.disconnect();
            target.removeEventListener("mousemove", move);
            document.removeEventListener("visibilitychange", start);
            geometry.dispose();
            horizontal.dispose();
            material.dispose();
            relief?.dispose();
            renderer.dispose();
            renderer.domElement.remove();
            target.classList.remove("has-canvas");
          };
        } catch {
          /* A typographic monogram remains when WebGL is unavailable. */
        }
      },
      { rootMargin: "120px" },
    );
    const stop = () => {
      revision++;
      observer.disconnect();
      cleanup?.();
      cleanup = undefined;
    };
    const syncMotion = () => {
      stop();
      if (motion.matches) observer.observe(target);
    };
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      stop();
    };
  }, []);
  return (
    <div className="chrome-mark" ref={host} aria-hidden="true">
      <ResponsiveImage
        src="/images/services/editorial/hamid-monogram.webp"
        alt=""
        width={365}
        height={226}
      />
    </div>
  );
}
