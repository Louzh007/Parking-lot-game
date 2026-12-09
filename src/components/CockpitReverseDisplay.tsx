import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  BufferGeometry,
  Float32BufferAttribute,
  HalfFloatType,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  OrthographicCamera,
  Quaternion,
  Vector3,
  WebGLRenderTarget,
} from "three";
import { getCockpitDisplayCorners } from "../config/cockpitDisplays";
import type { VehicleConfig } from "../config/vehicles";
import { createReverseGuides } from "./parking/reverseGuides";
import { useInputStore } from "./state";

interface CockpitReverseDisplayProps {
  vehicle: VehicleConfig;
  carVisualRef: RefObject<Object3D | null>;
  wheelSpeedRef: RefObject<number>;
  reverseRequested?: boolean;
}

const REFRESH_MS = 1000 / 20;
const HALF_HEIGHT = 2.8;

export function CockpitReverseDisplay({ vehicle, carVisualRef, wheelSpeedRef, reverseRequested }: CockpitReverseDisplayProps) {
  const carPosition = useRef(new Vector3());
  const carRotation = useRef(new Quaternion());
  const cameraFocus = useRef(new Vector3());
  const lastRefresh = useRef(-Infinity);
  const cachedHideTargetsRef = useRef<Object3D[] | null>(null);

  const display = useMemo(() => {
    const corners = getCockpitDisplayCorners(vehicle.id);
    if (!corners) return null;
    const [topLeft, topRight, bottomLeft, bottomRight] = corners.map((corner) => new Vector3(...corner));
    const aspect = (topLeft.distanceTo(topRight) + bottomLeft.distanceTo(bottomRight)) /
      (topLeft.distanceTo(bottomLeft) + topRight.distanceTo(bottomRight));
    const camera = new OrthographicCamera(-HALF_HEIGHT * aspect, HALF_HEIGHT * aspect, HALF_HEIGHT, -HALF_HEIGHT, 0.1, 20);
    const target = new WebGLRenderTarget(Math.round(240 * aspect), 240, { type: HalfFloatType });
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(corners.flat(), 3));
    geometry.setAttribute("uv", new Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2));
    geometry.setIndex([0, 2, 1, 1, 2, 3]);
    const material = new MeshBasicMaterial({ map: target.texture, fog: false });
    const panel = new Mesh(geometry, material);
    panel.name = "cockpit-reverse-display";
    panel.visible = false;
    const { centerX, halfLength, halfWidth } = vehicle.footprint;
    const guides = createReverseGuides(halfWidth, centerX - halfLength, vehicle.wheelbase);
    return { camera, target, panel, guides };
  }, [vehicle]);

  useEffect(() => () => {
    if (!display) return;
    display.panel.removeFromParent();
    display.panel.geometry.dispose();
    display.panel.material.dispose();
    display.target.dispose();
    display.guides.dispose();
  }, [display]);

  // After vehicle motion and before BloomEffect renders the main camera at priority 1.
  useFrame(({ gl, scene }) => {
    if (!display) return;
    const { camera, target, panel, guides } = display;
    const car = carVisualRef.current;
    const speed = wheelSpeedRef.current;
    const keys = useInputStore.getState().keys;
    const isReversingRequested = reverseRequested ?? (keys.s && !keys.w);
    const reversing = speed < 0 || (speed === 0 && isReversingRequested);
    if (!car || !reversing) {
      panel.visible = false;
      return;
    }
    if (!panel.parent) car.getObjectByName("carbodyParent")?.add(panel);
    if (!panel.parent) return;

    const now = performance.now();
    if (panel.visible && now - lastRefresh.current < REFRESH_MS) return;

    car.getWorldPosition(carPosition.current);
    car.getWorldQuaternion(carRotation.current);
    cameraFocus.current.set(-0.55, 0, 0).applyQuaternion(carRotation.current).add(carPosition.current);
    camera.position.copy(cameraFocus.current);
    camera.position.y += 5.5;
    camera.up.set(1, 0, 0).applyQuaternion(carRotation.current);
    camera.lookAt(cameraFocus.current);

    guides.group.position.set(carPosition.current.x, 0, carPosition.current.z);
    guides.group.quaternion.copy(carRotation.current);
    guides.update(car.getObjectByName("zuoqianlunParent")?.rotation.y ?? 0);

    const previousTarget = gl.getRenderTarget();
    const previousAutoClear = gl.autoClear;
    const previousShadowUpdate = gl.shadowMap.autoUpdate;

    // 仅在首次或缓存对象失效时扫描场景，避免每次刷新遍历整棵 3D 场景树
    if (
      !cachedHideTargetsRef.current ||
      cachedHideTargetsRef.current.some((obj) => !obj.parent)
    ) {
      const targets: Object3D[] = [];
      scene.traverse((object) => {
        if (object.name === "parking-carport-roof" || object.name === "ambient-particles") {
          targets.push(object);
        }
      });
      cachedHideTargetsRef.current = targets;
    }

    const hidden: Object3D[] = [];
    for (const object of cachedHideTargetsRef.current) {
      if (object.visible) {
        object.visible = false;
        hidden.push(object);
      }
    }

    panel.visible = false;
    scene.add(guides.group);
    try {
      gl.autoClear = true;
      gl.shadowMap.autoUpdate = false;
      gl.setRenderTarget(target);
      gl.render(scene, camera);
      lastRefresh.current = now;
      panel.visible = true;
    } finally {
      gl.setRenderTarget(previousTarget);
      gl.autoClear = previousAutoClear;
      gl.shadowMap.autoUpdate = previousShadowUpdate;
      guides.group.removeFromParent();
      for (const object of hidden) object.visible = true;
    }
  }, 0.5);

  return null;
}
