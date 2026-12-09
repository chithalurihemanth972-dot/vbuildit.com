import { useEffect, useRef } from 'react';
import { PerspectiveCamera, Scene, WebGLRenderer } from 'three';

export type SceneContext = {
  scene: Scene;
  camera: PerspectiveCamera;
  renderer: WebGLRenderer;
  /** pointer position over the whole window, -1..1 on each axis */
  pointer: { x: number; y: number };
};

export type SceneHandlers = {
  /** called every frame with seconds since start and since the last frame */
  update: (time: number, delta: number) => void;
  dispose: () => void;
};

/**
 * Mounts a transparent three.js canvas that fills its parent. The scene only animates
 * while on screen, and draws a single still frame for visitors who prefer reduced motion.
 */
export const useThreeCanvas = (setup: (ctx: SceneContext) => SceneHandlers) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const setupRef = useRef(setup);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return; // no WebGL: the page still works, it just has no 3D layer
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, 1, 0.1, 100);
    const pointer = { x: 0, y: 0 };
    const handlers = setupRef.current({ scene, camera, renderer, pointer });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = (width: number, height: number) => {
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(([entry]) => resize(entry.contentRect.width, entry.contentRect.height));
    observer.observe(host);

    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let frame = 0;
    let visible = true;
    let last = performance.now();
    const start = last;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible) {
        last = now;
        return;
      }
      handlers.update((now - start) / 1000, Math.min((now - last) / 1000, 0.05));
      last = now;
      renderer.render(scene, camera);
    };

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(host);

    if (still) {
      handlers.update(4, 0);
      renderer.render(scene, camera);
    } else {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      handlers.dispose();
      renderer.dispose();
    };
  }, []);

  return ref;
};
