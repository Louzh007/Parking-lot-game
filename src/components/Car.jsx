import { useMemo, useRef, useState, useEffect, useCallback } from "react";
import {
  useGLTF,
  useTexture,
  Cloud,
  Clouds,
  useAnimations,
  Select,
  useCursor,
  Html,
} from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Vector3,
  AnimationMixer,
  AnimationAction,
  Vector2,
  LoopOnce,
} from "three";
import { useApp, useInputStore, runtimeVehicleState } from "./state";
import { CarPaintMaterial } from "../Carpaint/CarPaintMaterial"; // 导入自定义材质
import * as THREE from "three";
import { CarShadow } from "./CarShadow"; //导入阴影组件
import ParticleWaveGround from "./background";
import ShowroomGround from "./ShowroomGround";
import { CloudMaterial } from "./CloudMaterial";
import FlowLines from "./FlowLines";
import { getVehicleConfig, getVehiclePaint } from "../config/vehicles";
import { cloneVehicleScene, disposeVehicleScene } from "./vehicleScene";
import { VEHICLE_INTERACTIONS, getVehicleInteraction, playVehicleInteraction } from "./vehicleDoors";

// }
const Car = ({
  currentModel = "xiaomi su7-action3", // 默认模型
  keyPressed, // 可选：测试页面可传自定义按键，默认直接读 useInputStore
  setIsLoading,
  setLoadingProgress, // 默认空函数
  setWheelSpeed, // 可选回调
  setChetoufangxiang, // 可选回调
}) => {
  const cloudOpacityRef = useRef(0); // 云朵初始透明度为 0
  const cloudGroupRef = useRef(null); // 引用云朵组

  const wheelSpeedRef = useRef(0); // 保留 ref 存储实时值（避免异步问题）
  // 记录车上一次位置，用于判断车辆是否移动
  const prevCarPosition = useRef(null);
  const tempVec3 = useRef(new THREE.Vector3()); // 预分配 Vector3 减少 GC
  const upAxisRef = useRef(new THREE.Vector3(0, 1, 0));
  const sideVecRef = useRef(new THREE.Vector3());
  const turnCenterRef = useRef(new THREE.Vector3());
  const relativePosRef = useRef(new THREE.Vector3());

  const getActiveKeys = () => keyPressed ?? useInputStore.getState().keys;

  const syncSpeed = (nextSpeed) => {
    if (nextSpeed === wheelSpeedRef.current) return;
    wheelSpeedRef.current = nextSpeed;
    runtimeVehicleState.wheelSpeed = nextSpeed;
    setWheelSpeed?.(nextSpeed);
  };

  useEffect(() => {
    runtimeVehicleState.wheelSpeed = 0;
    runtimeVehicleState.chetoufangxiang.set(1, 0, 0);
    return () => {
      runtimeVehicleState.wheelSpeed = 0;
    };
  }, [currentModel]);

  const { raycaster, camera } = useThree(); // 从 react-three-fiber 上下文获取 raycaster
  const [raycastEnabled, setRaycastEnabled] = useState(true); // 控制是否启用射线检测

  // 1. 动态加载模型（根据currentModel）
  const vehicle = getVehicleConfig(currentModel);
  const modelPath = vehicle.modelPath;
  const { scene: loadedScene, animations } = useGLTF(modelPath);
  const scene = useMemo(() => cloneVehicleScene(loadedScene), [loadedScene]);
  useEffect(() => () => disposeVehicleScene(scene), [scene]);

  // 正确的状态监听
  const paint = useApp((state) => getVehiclePaint(vehicle.id, state.paintByVehicle[vehicle.id]));
  const paintRef = useRef(paint);
  paintRef.current = paint;

  const applyPaintColor = useCallback((targetColor) => {
    if (carbodyMaterialsRef.current.length === 0 || !targetColor) return;

    requestAnimationFrame(() => {
      carbodyMaterialsRef.current.forEach((material) => {
        material.setColors(
          targetColor.color,
          targetColor.perl,
          targetColor.flake,
        );
      });
    });
  }, []);

  const currentFlow = vehicle.flow;

  const currentPaintColor = useMemo(() => {
    const targetColor = paint;
    if (!targetColor) return currentFlow.color; // 兜底用模型默认色

    const c = new THREE.Color(targetColor.flake); // hex 转 THREE.Color
    return [c.r, c.g, c.b]; // 转成 [r, g, b] 数组传给 FlowLines
  }, [paint, currentFlow.color]);

  // 车辆状态管理

  const jiasudu = 0.008; // 加速度
  const MAX_WHEEL_SPEED = 0.79; // 最大转速
  const friction = 0.95; // 摩擦力（减速用）
  const TURN_ANGLE = 0.01; //设置轮胎旋转角度
  const WHEEL_RADIUS = vehicle.wheelRadius;
  const zhouju = vehicle.wheelbase;
  const MAX_TURN_ANGLE = 0.52; //轮胎最大转向角度

  //定义车身悬挂初始角度,悬架两个轴旋转，一个绕z轴也就是前后，一个是绕x轴也就是左右
  // let carbodyRotationz = 0;
  const carbodyRotationz = useRef(0);
  const carbodyRotationx = useRef(0);

  //定义车悬挂启动后加速度，这里用在起步和刹车的压头和抬头时候
  const xuanguajiasu = 0.0045;
  //定义 加速时车身悬挂最大翘起角度
  const MAX_xuanguajiao = 0.039;
  //定义刹车时车身悬挂最大压下角度
  const MIN_xuanguajiao = -0.03;
  //定义车悬挂左转右转的比例
  const xuanguajiasuzuoyou = 0.0015;
  //定义刹车时车身悬挂左右摆动最大角度
  const MAX_xuanguajiaozuoyou = 0.04;

  // 模型相关 Ref
  // 整个模型的引用，在 return 里通过 primitive 组件的 ref 属性关联，这里才是将模型与 modelRef 关联的关键
  const modelRef = useRef(null);

  //一个车身父级，控制启动的悬挂;一个整车父级，控制车身的旋转;还有一个车中心点，用于绑定摄像机目标点
  const carParent = useRef(null);
  const carbodyParent = useRef(null);
  const car_center_point = useRef(null);
  const cheyuandian = useRef(null);
  //给两个前轮绑定一个父级，来控制左右转向，定义这两个父级的名字
  const zuoqianlunParent = useRef(null);
  const youqianlunParent = useRef(null);

  const [openParts, setOpenParts] = useState({});
  const openPartsRef = useRef({});
  const weiyiOpen = openParts.cheweiyi ?? false;

  // 鼠标悬停状态
  // 获取state 中悬浮 div 的全局状态和更新方法
  const { setTip } = useApp();
  useEffect(() => () => setTip({ visible: false }), [setTip]);

  //添加动画相关引用
  const mixerRef = useRef(null);
  const partActionsRef = useRef({});

  const wheelRefs = {
    zuoqianlun: useRef(null), // 左前轮
    youqianlun: useRef(null), // 右前轮
    zuohoulun: useRef(null), // 左后轮
    youhoulun: useRef(null), // 右后轮
  };

  // 定义材质引用（存储捕获到的材质）
  // 定义材质引用 - 使用数组
  const carbodyMaterialsRef = useRef([]); // 改为数组
  const glassMaterialRef = useRef(null);
  const backlightMaterialRef = useRef(null);
  const dadengMaterialRef = useRef(null);
  const yingziMaterialRef = useRef(null);

  // 正确的状态监听

  // Each door has its own action, including the rear doors.
  useEffect(() => {
    const mixer = new AnimationMixer(scene);
    mixerRef.current = mixer;
    partActionsRef.current = {};
    openPartsRef.current = {};
    setOpenParts({});
    setTip({ visible: false });
    for (const part of VEHICLE_INTERACTIONS) {
      const clip = animations.find((entry) => entry.name === `${part.node}动作`);
      if (!clip) continue;
      const action = mixer.clipAction(clip);
      action.setLoop(LoopOnce, 1);
      action.clampWhenFinished = true;
      partActionsRef.current[part.key] = action;
    }
    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(scene);
      partActionsRef.current = {};
      mixerRef.current = null;
    };
  }, [scene, animations, setTip]);

  // 加载模型
  // const { scene } = useGLTF("./models/xiaomi su7-action3.glb");

  // 1. 初始化：找到模型中的轮胎节点
  useEffect(() => {
    if (!modelRef.current) return;

    // 清空之前的引用
    carbodyMaterialsRef.current = [];
    const paintMaterialCache = new Map();

    // 新增：如果有旧模型，先恢复其原始材质（避免修改残留）
    if (modelRef.current) {
      modelRef.current.traverse((node) => {
        if (node.userData.yuanshiMaterial) {
          // 存储过原始材质才恢复
          node.material = node.userData.yuanshiMaterial;
          delete node.userData.yuanshiMaterial; // 恢复后删除标记
        }
      });
    }

    // 遍历模型找到轮胎
    modelRef.current.traverse((node) => {
      // 为所有 Mesh 开启阴影投射和接收
      if (node.isMesh) {
        node.castShadow = true; // 模型投射阴影
        // node.receiveShadow = true; // 模型接收其他物体的阴影
      }

      if (node.name in wheelRefs) {
        wheelRefs[node.name].current = node; // 绑定轮胎节点到对应 ref
        // console.log(`找到轮胎节点: ${node.name}`);
      }

      // 捕获 左前轮和右前轮的父级
      if (node.name === "zuoqianlunParent") {
        zuoqianlunParent.current = node; // 直接使用导出的父级
        // console.log(`找到轮胎父级节点: ${zuoqianlunParent.current.name}`);
      }
      if (node.name === "youqianlunParent") {
        youqianlunParent.current = node;
        // console.log(`找到轮胎父级节点: ${youqianlunParent.current.name}`);
      }
      //捕获 车身父级 和车父级,还有车中心点
      if (node.name === "carbodyParent") {
        carbodyParent.current = node;
        // console.log(`找到车身父级节点: ${carbodyParent.current.name}`);
      }
      // if (node.name === "carParent") {
      // carParent.current = node;
      //   // console.log(`找到车父级节点: ${carParent.current.name}`);
      // }
      if (node.name === "car_center_point") {
        car_center_point.current = node;
        // console.log(`找到车中心点节点: ${car_center_point.current.name}`);
      }
      if (node.name === "cheyuandian") {
        cheyuandian.current = node;
      }

      // 处理单个/多个材质的情况
      // 处理glb中是单个或多个材质的情况，统一转换成数组并过滤无效值
      let materials;
      if (Array.isArray(node.material)) {
        materials = node.material
          .map((material, materialIndex) => ({ material, materialIndex }))
          .filter(({ material }) => material != null); // 过滤数组中的null/undefined
      } else {
        materials = node.material
          ? [{ material: node.material, materialIndex: 0 }]
          : []; // 单个材质存在才包装成数组
      }

      materials.forEach(({ material, materialIndex }) => {
        // 捕获车身材质
        if (material.name === "Car_body") {
          // 存储原始材质到节点的 userData 中
          if (!node.userData.yuanshiMaterial) {
            node.userData.yuanshiMaterial = Array.isArray(node.material)
              ? [...node.material] // 多材质深拷贝
              : node.material.clone(); // 单材质克隆
          }
          // 按贴图属性复用同一辆车上的车漆实例，避免每个车身网格重复编译/并发动画
          const cacheKey = `${material.aoMap?.uuid ?? ""}_${material.normalMap?.uuid ?? ""}`;
          let customPaint = paintMaterialCache.get(cacheKey);
          if (!customPaint) {
            customPaint = new CarPaintMaterial(material, {
              enableMicroDetail: true,
            });
            paintMaterialCache.set(cacheKey, customPaint);
            carbodyMaterialsRef.current.push(customPaint);
          }

          // 替换材质
          if (Array.isArray(node.material)) {
            node.material[materialIndex] = customPaint; // 使用 materialIndex，不是 index
          } else {
            node.material = customPaint;
          }
        }
        // 捕获玻璃材质
        if (material.name === "Car_window") {
          glassMaterialRef.current = material;
          // 玻璃材质初始化（可选）
        }
        // 捕获车尾灯材质
        if (material.name === "Car_backlight") {
          backlightMaterialRef.current = material;
          // 尾灯材质初始化（可选）
        }
        // 捕获车大灯材质
        if (material.name === "dadeng") {
          dadengMaterialRef.current = material;
          // 大灯灯材质初始化（可选）
        }
      });
    });
    applyPaintColor(paintRef.current);
    // console.log(`找到 ${carbodyMaterialsRef.current.length} 个车身材质`);
  }, [applyPaintColor, currentModel]); // 模型加载完成后执行, currentModel变化时重新执行

  // 2. 监听模型加载状态的正确方式
  const [loadingStarted, setLoadingStarted] = useState(false); // 避免重复启动加载

  useEffect(() => {
    if (!loadingStarted) {
      setLoadingStarted(true);
      setIsLoading(true);
      setLoadingProgress(0);
    }

    // 模拟加载进度或使用实际加载状态
    let progressInterval;
    let currentProgress = 0;

    const updateProgress = () => {
      currentProgress += Math.random() * 15; // 随机增加进度
      if (currentProgress >= 100) {
        currentProgress = 100;
        setLoadingProgress(100);
        setTimeout(() => {
          setIsLoading(false); // 延迟一点隐藏加载界面，让用户看到100%
        }, 500);
        clearInterval(progressInterval);
      } else {
        setLoadingProgress(Math.round(currentProgress));
      }
    };

    // 检查场景是否已经加载
    if (scene) {
      // 如果场景已存在，快速完成加载
      progressInterval = setInterval(updateProgress, 50);
    } else {
      // 否则等待场景加载
      const checkScene = setInterval(() => {
        if (scene) {
          clearInterval(checkScene);
          progressInterval = setInterval(updateProgress, 100);
        }
      }, 100);
    }

    return () => {
      if (progressInterval) clearInterval(progressInterval);
    };
  }, [modelPath, scene, setIsLoading, setLoadingProgress, loadingStarted]);

  // 3.汽车材质变化
  // 3.1监听颜色切换，更新车身材质（核心：与状态联动）
  // 优化材质更新逻辑
  useEffect(() => {
    applyPaintColor(paint);
  }, [applyPaintColor, paint]); // 当前车型的车漆变化时更新

  //3.2 汽车车尾灯与大灯材质变化
  const applyLights = useCallback((isBraking, isForward) => {
    if (backlightMaterialRef.current) {
      if (isBraking) {
        backlightMaterialRef.current.color.set(1, 0, 0);
        backlightMaterialRef.current.emissive.set(1, 0, 0);
        backlightMaterialRef.current.emissiveIntensity = 50;
      } else {
        backlightMaterialRef.current.color.set(1, 1, 1);
        backlightMaterialRef.current.emissive.set(1, 1, 1);
        backlightMaterialRef.current.emissiveIntensity = 0;
      }
    }
    if (dadengMaterialRef.current) {
      dadengMaterialRef.current.emissiveIntensity = isForward ? 100 : 0;
    }
  }, []);

  useEffect(() => {
    if (keyPressed) {
      applyLights(keyPressed.s, keyPressed.w);
      return;
    }
    const { s, w } = useInputStore.getState().keys;
    applyLights(s, w);
    return useInputStore.subscribe((state, prevState) => {
      if (state.keys.s !== prevState.keys.s || state.keys.w !== prevState.keys.w) {
        applyLights(state.keys.s, state.keys.w);
      }
    });
  }, [applyLights, keyPressed]);

  const setPartOpen = useCallback((key, open) => {
    const action = partActionsRef.current[key];
    if (!action) return;
    playVehicleInteraction(action, open);
    openPartsRef.current = { ...openPartsRef.current, [key]: open };
    setOpenParts(openPartsRef.current);
    setTip({ visible: false });
  }, [setTip]);

  // Use the closest visible surface, so a body panel cannot click a door behind it.
  const pickInteraction = useCallback((event) => {
    if (!raycastEnabled || !modelRef.current || !camera) return null;
    const rect = event.currentTarget.getBoundingClientRect();
    const mouse = new Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(mouse, camera);
    const hit = raycaster.intersectObject(modelRef.current, true)[0];
    const part = hit ? getVehicleInteraction(hit.object) : null;
    return part && partActionsRef.current[part.key] ? part : null;
  }, [raycastEnabled, camera, raycaster]);

  const handleCarClick = useCallback((event) => {
    const part = pickInteraction(event);
    if (part) setPartOpen(part.key, !openPartsRef.current[part.key]);
  }, [pickInteraction, setPartOpen]);

  const handleMouseMove = useCallback((event) => {
    const part = pickInteraction(event);
    if (!part) {
      setTip({ visible: false });
      return;
    }
    const open = openPartsRef.current[part.key];
    const prefix = part.key === "cheweiyi" ? "weiyi" : "door";
    setTip({
      visible: true,
      type: `${prefix}${open ? "Close" : "Open"}`,
      position: { x: event.clientX + 15, y: event.clientY + 15 },
    });
  }, [pickInteraction, setTip]);

  useEffect(() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;
    const clearTip = () => setTip({ visible: false });
    canvas.addEventListener("click", handleCarClick);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", clearTip);
    return () => {
      canvas.removeEventListener("click", handleCarClick);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", clearTip);
    };
  }, [handleCarClick, handleMouseMove, setTip]);

  function zidongguanmen(activeKeys) {
    const wheelSpeed2 = wheelSpeedRef.current;
    if (Math.abs(wheelSpeed2) > 0.01) {
      for (const part of VEHICLE_INTERACTIONS) {
        if (part.key !== "cheweiyi" && openPartsRef.current[part.key]) {
          setPartOpen(part.key, false);
        }
      }
    }
    if (wheelSpeed2 > 0.35 && !weiyiOpen) setPartOpen("cheweiyi", true);
    if (wheelSpeed2 < 0.35 && weiyiOpen && !activeKeys.w) setPartOpen("cheweiyi", false);
  }

  // --- 处理车轮转速 ---

  //这是车悬挂加速减速抬头压头的函数
  // 悬挂更新函数
  function update_xuangua(activeKeys) {
    // 安全检查：如果车身父节点不存在，直接返回
    if (!carbodyParent.current) return;

    // 从状态中获取当前角度（不能直接修改状态变量，用临时变量处理）
    let currentRotationz = carbodyRotationz.current;

    //是否达到最大速度
    const atMaxSpeed =
      Math.abs(wheelSpeedRef.current) >= MAX_WHEEL_SPEED - 0.01;

    // 1. 处理加速（W键）抬头逻辑
    if (activeKeys.w && !atMaxSpeed) {
      // 逐步增加角度，不超过最大值（允许微小误差，解决浮点数精度问题）
      currentRotationz = Math.min(
        currentRotationz + xuanguajiasu,
        MAX_xuanguajiao,
      );
    }
    // 2. 处理刹车（S键）压头逻辑
    else if (activeKeys.s && !atMaxSpeed) {
      // 逐步减小角度，不低于最小值
      currentRotationz = Math.max(
        currentRotationz - xuanguajiasu,
        MIN_xuanguajiao,
      );
    }
    // 3. 既不加速也不刹车：缓慢回正
    else {
      // 根据当前角度方向，用不同系数回正（模拟物理阻尼）
      if (currentRotationz > 0) {
        currentRotationz *= 0.98; // 抬头后回正（慢）
        // 角度接近0时强制归0，避免微小抖动
        if (currentRotationz < 0.001) currentRotationz = 0;
      } else if (currentRotationz < 0) {
        currentRotationz *= 0.98; // 刹车后回正（快）
        if (currentRotationz > -0.001) currentRotationz = 0;
      }
    }

    // 关键：通过 ref 更新
    carbodyRotationz.current = currentRotationz;
    // 应用到模型
    carbodyParent.current.rotation.z = currentRotationz;
  }

  //这是车悬挂左右转弯时车摆动的函数
  function update_xuangua_zuoyou(activeKeys) {
    // 安全检查：如果车身父节点不存在，直接返回
    if (!carbodyParent.current) return;

    //如果速度很小，就不处理
    if (Math.abs(wheelSpeedRef.current) < 0.015) return;
    // 车速过低时，缓慢回正

    // 从状态中获取当前角度（不能直接修改状态变量，用临时变量处理）
    let currentRotationx = carbodyRotationx.current;
    // 1. 处理左转（A）逻辑
    if (activeKeys.a) {
      // 逐步增加角度，不超过最大值（允许微小误差，解决浮点数精度问题）
      currentRotationx = Math.min(
        currentRotationx + xuanguajiasuzuoyou,
        MAX_xuanguajiaozuoyou,
      );
    }
    // 2. 处理右转（D）逻辑
    else if (activeKeys.d) {
      // 逐步减小角度，不低于最小值
      currentRotationx = Math.max(
        currentRotationx - xuanguajiasuzuoyou,
        -MAX_xuanguajiaozuoyou,
      );
    } // 3. 松开后 缓慢回正
    else {
      // 根据当前角度方向，用不同系数回正（模拟物理阻尼）
      if (Math.abs(currentRotationx) > 0) {
        currentRotationx *= 0.98; // 抬头后回正（慢）
        // 角度接近0时强制归0，避免微小抖动
        if (Math.abs(currentRotationx) < 0.001) currentRotationx = 0;
      }
    }

    // 关键：通过 ref 更新
    carbodyRotationx.current = currentRotationx;
    // 应用到模型
    carbodyParent.current.rotation.x = currentRotationx;
  }

  // 计算基于汽车车身Y轴旋转后，新的前进方向，得到一个矢量值
  const getForwardqianhoufangxiang = (rotationY) => {
    // 根据Y轴旋转角度计算前进方向向量
    return tempVec3.current
      .set(
        Math.cos(rotationY), // X分量
        0, // Y分量（保持在同一平面）
        -Math.sin(rotationY), // Z分量
      )
      .normalize();
  };

  useFrame((state, delta) => {
    // --------------- 所有操作前先判空 ---------------
    if (
      !modelRef.current ||
      !carParent.current ||
      !zuoqianlunParent.current ||
      !youqianlunParent.current ||
      !carbodyParent.current
    ) {
      return; // 未找到节点时直接退出，避免报错
    }

    //车的开关门动画和车尾翼动画
    if (mixerRef.current) {
      mixerRef.current.update(delta / 2);
    }

    const activeKeys = getActiveKeys();

    // 根据 W/S 键更新车轮转速
    if (activeKeys.w && !activeKeys.s) {
      const newSpeed = Math.min(
        wheelSpeedRef.current + jiasudu,
        MAX_WHEEL_SPEED,
      );
      syncSpeed(newSpeed);
    } else if (activeKeys.s && !activeKeys.w) {
      const newSpeed = Math.max(
        wheelSpeedRef.current - jiasudu,
        -MAX_WHEEL_SPEED,
      );
      syncSpeed(newSpeed);
    } else if (activeKeys.s && activeKeys.w) {
      const newSpeed = wheelSpeedRef.current * 0.9;
      const finalSpeed = Math.abs(newSpeed) < 0.01 ? 0 : newSpeed;
      syncSpeed(finalSpeed);
    } else if (wheelSpeedRef.current !== 0) {
      const newSpeed = wheelSpeedRef.current * friction;
      const finalSpeed = Math.abs(newSpeed) < 0.01 ? 0 : newSpeed;
      syncSpeed(finalSpeed);
    }

    // --- 旋转轮胎 ---
    if (wheelSpeedRef.current !== 0) {
      Object.values(wheelRefs).forEach((wheel) => {
        if (wheel.current) {
          wheel.current.rotation.z -= wheelSpeedRef.current; // 轮胎绕 z 轴旋转（根据模型朝向调整轴）
        }
      });
    }

    // --- 处理转向 ---

    // 如果按下了 A 键（左转）
    if (activeKeys.a) {
      zuoqianlunParent.current.rotation.y += TURN_ANGLE;
      zuoqianlunParent.current.rotation.y = Math.min(
        zuoqianlunParent.current.rotation.y,
        MAX_TURN_ANGLE,
      );
      youqianlunParent.current.rotation.y += TURN_ANGLE;
      youqianlunParent.current.rotation.y = Math.min(
        youqianlunParent.current.rotation.y,
        MAX_TURN_ANGLE,
      );
    }
    // 如果按下了 D 键（右转）
    if (activeKeys.d) {
      zuoqianlunParent.current.rotation.y -= TURN_ANGLE;
      zuoqianlunParent.current.rotation.y = Math.max(
        zuoqianlunParent.current.rotation.y,
        -MAX_TURN_ANGLE,
      );
      youqianlunParent.current.rotation.y -= TURN_ANGLE;
      youqianlunParent.current.rotation.y = Math.max(
        youqianlunParent.current.rotation.y,
        -MAX_TURN_ANGLE,
      );
    }

    // 松开转向键后轮胎自动回正
    if ((!activeKeys.a && !activeKeys.d) || (activeKeys.a && activeKeys.d)) {
      zuoqianlunParent.current.rotation.y *= 0.9;
      youqianlunParent.current.rotation.y *= 0.9;

      // 车身回正
      const newRotation = carbodyRotationx.current * 0.95;
      carbodyRotationx.current =
        Math.abs(newRotation) < 0.002 ? 0 : newRotation;
      carbodyParent.current.rotation.x = carbodyRotationx.current;
    }

    // 接近零时强制归零
    if (Math.abs(zuoqianlunParent.current.rotation.y) < 0.001) {
      zuoqianlunParent.current.rotation.y = 0;
      youqianlunParent.current.rotation.y = 0;
    }

    // --- 云朵过渡逻辑 ---
    const isStopped = Math.abs(wheelSpeedRef.current) < 0.01;
    const fadeSpeed = 0.8; // 渐变速度，数值越大越快

    if (isStopped) {
      // 停车：透明度向 1 靠拢 (淡入)
      cloudOpacityRef.current = THREE.MathUtils.lerp(
        cloudOpacityRef.current,
        0.1,
        delta * fadeSpeed,
      );
    } else {
      // 运动：透明度向 0 靠拢 (淡出)
      cloudOpacityRef.current = THREE.MathUtils.lerp(
        cloudOpacityRef.current,
        0,
        delta * fadeSpeed * 3,
      ); // 消失可以快一点
    }

    // 将计算好的值应用到云朵
    if (cloudGroupRef.current) {
      // 性能优化：完全透明时关闭显示
      cloudGroupRef.current.visible = cloudOpacityRef.current > 0.01;

      // 找到云朵的 Mesh 并更新自定义 Uniform
      cloudGroupRef.current.traverse((node) => {
        if (node.isMesh && node.material && node.material.uniforms) {
          // 直接设置 uniform 的值最为稳妥
          if (node.material.uniforms.uOpacity) {
            node.material.uniforms.uOpacity.value = cloudOpacityRef.current;
          }
        }
      });
    }

    // --------------- 6. 新核心：基于物理的转向+移动 ---------------
    if (Math.abs(wheelSpeedRef.current) < 0.01) return; // 以下都是车运动后才会执行的操作，车速过慢，不处理转向

    // 6.1 计算转弯半径（核心公式）
    let turnRadius;
    const zhuanxiangjiao = zuoqianlunParent.current.rotation.y; // 前轮转向角（假设左转为正）
    const zuoyoufangxiang = Math.sign(zhuanxiangjiao); // 转向方向：1=按下a左转，-1= 按下d右转
    // console.log("zuoyoufangxiang:", zuoyoufangxiang);
    // console.log("qianhoufangxiang:", qianhoufangxiang);
    const chetoufangxiang = getForwardqianhoufangxiang(
      carParent.current.rotation.y,
    );

    runtimeVehicleState.chetoufangxiang.copy(chetoufangxiang);
    if (setChetoufangxiang) {
      setChetoufangxiang(chetoufangxiang.clone());
    }

    if (Math.abs(zhuanxiangjiao) < 0.01) {
      const moveDistance = wheelSpeedRef.current * WHEEL_RADIUS;
      carParent.current.position.addScaledVector(chetoufangxiang, moveDistance);
    } else {
      const wspeed = zuoyoufangxiang * wheelSpeedRef.current;
      const moveDistance = wspeed * WHEEL_RADIUS;
      turnRadius = zhouju / Math.tan(Math.abs(zhuanxiangjiao));

      const turnAngle = moveDistance / turnRadius;

      const side = sideVecRef.current
        .copy(chetoufangxiang)
        .cross(upAxisRef.current)
        .multiplyScalar(zuoyoufangxiang || 1)
        .normalize();
      const turnCenter = turnCenterRef.current
        .copy(carParent.current.position)
        .addScaledVector(side, turnRadius);

      const relativePos = relativePosRef.current
        .copy(carParent.current.position)
        .sub(turnCenter);

      relativePos.applyAxisAngle(upAxisRef.current, -turnAngle);
      carParent.current.position.copy(turnCenter).add(relativePos);

      carParent.current.rotation.y += turnAngle;
    }

    // --------------------------
    // 车自动关门函数
    // --------------------------
    zidongguanmen(activeKeys);

    // --------------------------
    // 车身悬挂逻辑
    // --------------------------
    update_xuangua(activeKeys); // 调用悬挂函数（上面定义的）
    update_xuangua_zuoyou(activeKeys); // 调用悬挂左右摆动函数
  });

  return (
    <>
      <ShowroomGround />
      {/* 车辆逻辑组 */}
      <group ref={carParent}>
        <CarShadow width={3.1} height={3.6} opacity={0.8} />
        <ParticleWaveGround color={currentPaintColor} />

        {/* 注入流光线条组件 */}
        <FlowLines
          modelPath={currentFlow.path}
          scale={currentFlow.scale}
          position={currentFlow.position}
          intensity={currentFlow.intensity}
          glowWidth={currentFlow.glowWidth}
          doubleSided={currentFlow.doubleSided}
          speedRef={wheelSpeedRef} // 传递整个 Ref 对象
          color={currentPaintColor}
        />

        {/* 云朵逻辑组 - */}
        <group ref={cloudGroupRef}>
          <Clouds material={CloudMaterial} texture="./image/cloud.png">
            <Cloud
              seed={42}
              position={[0, 0, -7]}
              speed={0.1}
              segments={20}
              volume={6}
              bounds={[20, 0.5, 1]}
            />
          </Clouds>
        </group>
        <primitive object={scene} ref={modelRef} />
      </group>
    </>
  );
};

export default Car;
