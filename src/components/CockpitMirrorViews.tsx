import { SCENERY_LAYER } from "./parking/sceneLayers";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  AgXToneMapping,
  HalfFloatType,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Scene,
  Vector3,
  Vector4,
  WebGLRenderTarget,
} from "three";

export type MirrorViewports = readonly [RefObject<HTMLDivElement | null>, RefObject<HTMLDivElement | null>];

interface CockpitMirrorViewsProps {
  carVisualRef: RefObject<Object3D | null>;
  halfWidth: number;
  viewports: MirrorViewports;
}

const MIRROR_WIDTH = 320;
const MIRROR_HEIGHT = 192;
const REFRESH_MS = 1000 / 20;

export function CockpitMirrorViews({ carVisualRef, halfWidth, viewports }: CockpitMirrorViewsProps) {
  const lastRefresh = useRef(-Infinity);
  const carPosition = useRef(new Vector3());
  const carRotation = useRef(new Quaternion());
  const lookAt = useRef(new Vector3());
  const savedViewport = useRef(new Vector4());

  const mirrors = useMemo(() => [-1, 1].map((side) => {
    const target = new WebGLRenderTarget(MIRROR_WIDTH, MIRROR_HEIGHT, { type: HalfFloatType });
    // Match the horizontal reversal of an optical mirror.
    target.texture.repeat.x = -1;
    target.texture.offset.x = 1;
    const camera = new PerspectiveCamera(44, MIRROR_WIDTH / MIRROR_HEIGHT, 0.04, 60);
    camera.layers.enable(SCENERY_LAYER);
    return {
      side,
      target,
      camera,
      viewport: new Vector4(),
    };
  }), []);

  const blit = useMemo(() => {
    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    const geometry = new PlaneGeometry(2, 2);
    const material = new MeshBasicMaterial({ map: mirrors[0].target.texture, depthTest: false, depthWrite: false });
    scene.add(new Mesh(geometry, material));
    return { scene, camera, geometry, material };
  }, [mirrors]);

  useEffect(() => () => {
    for (const mirror of mirrors) mirror.target.dispose();
    blit.geometry.dispose();
    blit.material.dispose();
  }, [mirrors, blit]);

  // BloomEffect draws the main view at priority 1. Draw the small feeds on top.
  useFrame(({ gl, scene }) => {
    const car = carVisualRef.current;
    const [left, right] = viewports;
    if (!car || !left.current || !right.current || gl.getRenderTarget() !== null) return;

    const now = performance.now();
    const refresh = now - lastRefresh.current >= REFRESH_MS;
    const { autoClear, toneMapping } = gl;
    const scissorTest = gl.getScissorTest();
    const shadowAutoUpdate = gl.shadowMap.autoUpdate;
    gl.getViewport(savedViewport.current);

    try {
      if (refresh) {
        car.getWorldPosition(carPosition.current);
        car.getWorldQuaternion(carRotation.current);
        const canvas = gl.domElement.getBoundingClientRect();
        const openings = [left.current, right.current];
        gl.autoClear = true;
        gl.shadowMap.autoUpdate = false;

        mirrors.forEach(({ side, target, camera, viewport }, index) => {
          const opening = openings[index].getBoundingClientRect();
          // Three.js converts these logical pixels to drawing-buffer pixels.
          viewport.set(opening.left - canvas.left, canvas.bottom - opening.bottom, opening.width, opening.height);

          // Vehicle coordinates: +X is forward and -Z is the driver's left.
          camera.position.set(0.34, 0.55, side * (halfWidth + 0.15))
            .applyQuaternion(carRotation.current).add(carPosition.current);
          lookAt.current.set(-1, -0.24, side * 0.26)
            .applyQuaternion(carRotation.current).add(camera.position);
          camera.lookAt(lookAt.current);
          gl.setRenderTarget(target);
          gl.render(scene, camera);
        });

        lastRefresh.current = now;
        gl.setRenderTarget(null);
      }

      gl.autoClear = false;
      gl.setScissorTest(false);
      gl.toneMapping = AgXToneMapping;
      for (const { target, viewport } of mirrors) {
        if (viewport.z <= 0 || viewport.w <= 0) continue;
        gl.setViewport(viewport);
        blit.material.map = target.texture;
        gl.render(blit.scene, blit.camera);
      }
    } finally {
      gl.setRenderTarget(null);
      gl.setViewport(savedViewport.current);
      gl.setScissorTest(scissorTest);
      gl.autoClear = autoClear;
      gl.toneMapping = toneMapping;
      gl.shadowMap.autoUpdate = shadowAutoUpdate;
    }
  }, 2);

  return null;
}
