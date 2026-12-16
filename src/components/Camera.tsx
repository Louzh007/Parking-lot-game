import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type RefObject } from "react";
import {
  MathUtils,
  Object3D,
  Vector3,
  PerspectiveCamera,
  Matrix4,
} from "three";
import { CAMERA_VIEWS, runtimeVehicleState, useApp } from "./state";

const MAX_SHOWROOM_WHEEL_SPEED = 0.79;
const MAX_SPEED_CAMERA_DISTANCE_SCALE = 1.2;
const CAMERA_DISTANCE_LERP = 0.12;
const ENABLE_CAMERA_SHAKE = false; // 改成 true 即可重新启用速度镜头抖动
const CAMERA_SHAKE_START_SPEED_AMOUNT = 0.5;
const MAX_CAMERA_SHAKE_OFFSET = 0.015;
const CAMERA_SHAKE_FREQUENCY = 50;

interface CameraProps {
  wheelSpeed?: number;
  wheelSpeedRef?: RefObject<number>;
  currentModel: string;
  chetoufangxiang?: Vector3;
}

export function Camera({
  wheelSpeed: propWheelSpeed,
  wheelSpeedRef,
  currentModel,
  chetoufangxiang: propDirection,
}: CameraProps) {
  const controls = useThree((state) => state.controls) as CameraControlsImpl;
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);

  // Maintain enough horizontal room for the full side profile in portrait.
  const framing = useThree(({ size }) => MathUtils.clamp(1.18 * size.height / size.width, 1, 3.1));

  const carRef = useRef<Object3D | null>(null);
  const cameraOffsetRef = useRef(new Vector3());
  const dynamicCameraOffsetRef = useRef(new Vector3());
  const isCarStationaryRef = useRef(true);
  const isFollowingRef = useRef(false);
  const isSettlingCameraRef = useRef(false);
  const initializedRef = useRef(false);

  // 预分配临时数学对象，避免 useFrame 中产生 GC
  const tempCarPosRef = useRef(new Vector3());
  const tempCamPosRef = useRef(new Vector3());
  const tempTargetOffsetRef = useRef(new Vector3());
  const tempShakeRef = useRef(new Vector3());
  const tempNewCamPosRef = useRef(new Vector3());
  const tempRotMatrixRef = useRef(new Matrix4());

  // 1. 初始化相机：重置到第一个视角
  useEffect(() => {
    if (!controls || !scene) return;

    const targetNode = scene.getObjectByName("car_center_point") as Object3D;
    if (!targetNode) return;
    carRef.current = targetNode;

    const initialOffset = CAMERA_VIEWS[0].offset;
    const carPos = targetNode.getWorldPosition(tempCarPosRef.current);

    controls.setLookAt(
      initialOffset.x,
      initialOffset.y,
      initialOffset.z,
      carPos.x,
      carPos.y,
      carPos.z,
      true,
    );

    cameraOffsetRef.current.copy(initialOffset);
    dynamicCameraOffsetRef.current.copy(initialOffset);
    initializedRef.current = true;
  }, [scene, controls]);

  const currentCamera = useApp((state) => state.currentCamera);

  const rotateOffsetByCarDirection = (offset: Vector3, direction: Vector3) => {
    const carRotationY = Math.atan2(-direction.z, direction.x);
    tempRotMatrixRef.current.makeRotationY(carRotationY);
    return offset.clone().applyMatrix4(tempRotMatrixRef.current);
  };

  // 2. 视角或车型变化时切换到目标预设位置
  useEffect(() => {
    const direction = propDirection ?? runtimeVehicleState.chetoufangxiang;
    if (!controls || !direction) return;

    const targetNode =
      (scene.getObjectByName("xiangjimubiao") as Object3D) ??
      (scene.getObjectByName("car_center_point") as Object3D);
    if (!targetNode) return;
    carRef.current = targetNode;

    const view = CAMERA_VIEWS[currentCamera];
    if (!view) return;

    const rotatedOffset = rotateOffsetByCarDirection(view.offset, direction).multiplyScalar(framing);
    const carPos = targetNode.getWorldPosition(tempCarPosRef.current);
    const nextCameraPos = tempNewCamPosRef.current.copy(carPos).add(rotatedOffset);

    controls.setLookAt(
      nextCameraPos.x,
      nextCameraPos.y,
      nextCameraPos.z,
      carPos.x,
      carPos.y,
      carPos.z,
      false,
    );

    cameraOffsetRef.current.copy(rotatedOffset);
    dynamicCameraOffsetRef.current.copy(rotatedOffset);
  }, [controls, currentModel, currentCamera, propDirection, scene, framing]);

  useEffect(() => {
    carRef.current = scene.getObjectByName("car_center_point") as Object3D;
    initializedRef.current = false;

    if (carRef.current && controls && !initializedRef.current) {
      const carPos = carRef.current.getWorldPosition(tempCarPosRef.current);
      const initialCameraPos = tempNewCamPosRef.current
        .copy(carPos)
        .add(cameraOffsetRef.current);

      controls.setLookAt(
        initialCameraPos.x,
        initialCameraPos.y,
        initialCameraPos.z,
        carPos.x,
        carPos.y,
        carPos.z,
        true,
      );

      initializedRef.current = true;
    }
  }, [controls, scene, currentModel]);

  useEffect(() => {
    if (camera instanceof PerspectiveCamera && camera.fov !== 35) {
      camera.fov = 35;
      camera.updateProjectionMatrix();
    }
  }, [camera]);

  useFrame((state) => {
    if (!carRef.current || !controls || !camera) return;

    const carPos = carRef.current.getWorldPosition(tempCarPosRef.current);
    const currentWheelSpeed =
      propWheelSpeed ?? wheelSpeedRef?.current ?? runtimeVehicleState.wheelSpeed;

    const wasStationary = isCarStationaryRef.current;
    const chejingzhi = Math.abs(currentWheelSpeed) === 0;
    isCarStationaryRef.current = chejingzhi;

    // 车辆从运动变为静止时，记录当前相机偏移并进入平稳回归
    if (chejingzhi && !wasStationary) {
      const cameraPos = camera.getWorldPosition(tempCamPosRef.current);
      dynamicCameraOffsetRef.current.copy(cameraPos).sub(carPos);
      isFollowingRef.current = false;
      isSettlingCameraRef.current = true;
      controls.enabled = false;
      return;
    }

    // 车辆静止时，允许用户自由操作相机
    if (chejingzhi) {
      if (isSettlingCameraRef.current) {
        dynamicCameraOffsetRef.current.lerp(
          cameraOffsetRef.current,
          CAMERA_DISTANCE_LERP,
        );

        const newCameraPos = tempNewCamPosRef.current
          .copy(carPos)
          .add(dynamicCameraOffsetRef.current);
        controls.setLookAt(
          newCameraPos.x,
          newCameraPos.y,
          newCameraPos.z,
          carPos.x,
          carPos.y,
          carPos.z,
          true,
        );

        if (
          dynamicCameraOffsetRef.current.distanceTo(cameraOffsetRef.current) <
          0.01
        ) {
          dynamicCameraOffsetRef.current.copy(cameraOffsetRef.current);
          isSettlingCameraRef.current = false;
          controls.enabled = true;
        }
        return;
      }

      const cameraPos = camera.getWorldPosition(tempCamPosRef.current);
      cameraOffsetRef.current.copy(cameraPos).sub(carPos);
      dynamicCameraOffsetRef.current.copy(cameraOffsetRef.current);
      return;
    }

    // 车辆开始运动时，强制相机跟随
    isSettlingCameraRef.current = false;

    if (!isFollowingRef.current) {
      controls.enabled = false;
      isFollowingRef.current = true;
    }

    const speedAmount = MathUtils.clamp(
      Math.abs(currentWheelSpeed) / MAX_SHOWROOM_WHEEL_SPEED,
      0,
      1,
    );
    const speedDistanceScale = MathUtils.lerp(
      1,
      MAX_SPEED_CAMERA_DISTANCE_SCALE,
      speedAmount,
    );
    const targetOffset = tempTargetOffsetRef.current
      .copy(cameraOffsetRef.current)
      .multiplyScalar(speedDistanceScale);

    dynamicCameraOffsetRef.current.lerp(targetOffset, CAMERA_DISTANCE_LERP);

    const cameraShake = tempShakeRef.current.set(0, 0, 0);
    if (ENABLE_CAMERA_SHAKE) {
      const shakeAmount = MathUtils.smoothstep(
        speedAmount,
        CAMERA_SHAKE_START_SPEED_AMOUNT,
        1,
      );
      const shakeOffset = MAX_CAMERA_SHAKE_OFFSET * shakeAmount;
      const shakeTime = state.clock.elapsedTime * CAMERA_SHAKE_FREQUENCY;
      cameraShake.set(
        0,
        Math.sin(shakeTime) * shakeOffset,
        Math.cos(shakeTime * 1.37) * shakeOffset * 0.25,
      );
    }

    const newCameraPos = tempNewCamPosRef.current
      .copy(carPos)
      .add(dynamicCameraOffsetRef.current)
      .add(cameraShake);

    controls.setLookAt(
      newCameraPos.x,
      newCameraPos.y,
      newCameraPos.z,
      carPos.x,
      carPos.y,
      carPos.z,
      true,
    );
  });

  return (
    <CameraControls
      makeDefault
      minPolarAngle={MathUtils.degToRad(1)}
      maxPolarAngle={MathUtils.degToRad(90)}
      maxDistance={13}
      minDistance={0.5}
      smoothTime={0}
    />
  );
}
