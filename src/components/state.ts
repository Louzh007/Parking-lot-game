import { create } from "zustand";
import { Vector3 } from "three";

import { getVehicleConfig } from "../config/vehicles";
import { GAME_LEVELS } from "../config/gameLevels";

// export const CAMERAS = ["Side", "Closeup", "Front", "Top", "Rear "];

// 在state.ts中添加相机位置配置
export const CAMERA_VIEWS = [
  { name: "Side", offset: new Vector3(0, 0.8, 4) }, // 侧视图
  { name: "Closeup", offset: new Vector3(-1.5, 1, -2) }, // 近景
  { name: "Left", offset: new Vector3(0, 0.8, -4) }, // 侧视图2
  { name: "Front", offset: new Vector3(3, 0.5, 0) }, // 前视图
  { name: "Top", offset: new Vector3(0, 3.5, 0) }, // 俯视图
];

export const CAMERAS = CAMERA_VIEWS.map((view) => view.name);

export interface KeyPressedState {
  w: boolean;
  a: boolean;
  s: boolean;
  d: boolean;
  space: boolean;
}

const INITIAL_KEYS: KeyPressedState = {
  w: false,
  a: false,
  s: false,
  d: false,
  space: false,
};

interface InputStoreState {
  keys: KeyPressedState;
  setKey: (key: keyof KeyPressedState, isPressed: boolean) => void;
  resetKeys: () => void;
}

/** 高频按键输入 store，避免放在 App 顶层引起整个 3D 场景树重渲染 */
export const useInputStore = create<InputStoreState>((set) => ({
  keys: { ...INITIAL_KEYS },
  setKey: (key, isPressed) =>
    set((state) => {
      if (state.keys[key] === isPressed) return state;
      return { keys: { ...state.keys, [key]: isPressed } };
    }),
  resetKeys: () => set({ keys: { ...INITIAL_KEYS } }),
}));

/** 高频瞬态运动状态（每帧读写，不触发 React 重渲染） */
export const runtimeVehicleState = {
  wheelSpeed: 0,
  chetoufangxiang: new Vector3(1, 0, 0),
};

interface GameTimerStoreState {
  remainingTime: number;
  setRemainingTime: (time: number | ((prev: number) => number)) => void;
}

/** 关卡倒计时独立 store，防止每秒刷新导致 App 与 Canvas 重渲染 */
export const useGameTimerStore = create<GameTimerStoreState>((set) => ({
  remainingTime: GAME_LEVELS[0].timeLimitSec,
  setRemainingTime: (time) =>
    set((state) => ({
      remainingTime:
        typeof time === "function" ? time(state.remainingTime) : time,
    })),
}));

interface TipState {
  visible: boolean; // 是否显示
  type: string; // 提示类型：'doorOpen' | 'doorClose' | 'weiyiOpen' | 'weiyiClose'
  position: { x: number; y: number }; // 显示位置
}

interface AppState {
  paintByVehicle: Record<string, string>;
  setVehiclePaint: (modelId: string, paintId: string) => void;
  currentCamera: number;
  setCurrentCamera: (index: number) => void; // 新增

  // 提示框状态,tip 的类型是TipState接口中的三个参数
  tip: TipState;
  //函数 setTip 中参数 newTip 的类型是 TipState接口中的三个参数
  setTip: (newTip: TipState) => void;
}

// useApp：全局状态管理（车漆颜色、相机视角）  create：创建一个 Zustand store
export const useApp = create<AppState>((set) => ({
  paintByVehicle: {},
  setVehiclePaint: (modelId, paintId) => {
    const vehicle = getVehicleConfig(modelId);
    if (!vehicle.paints.some((paint) => paint.id === paintId)) return;
    set((state) => ({
      paintByVehicle: { ...state.paintByVehicle, [vehicle.id]: paintId },
    }));
  },
  currentCamera: 0,
  setCurrentCamera: (index) => set({ currentCamera: index }), // 实现 setter

  // 初始提示框状态（隐藏）
  tip: {
    visible: false,
    type: "",
    position: { x: 0, y: 0 },
  },
  // 更新提示框状态的方法（支持部分更新）
  setTip: (newTip) =>
    set((state) => ({
      tip: { ...state.tip, ...newTip }, // 合并新的提示框状态
    })),
  //这个方法的执行流程：接收 newTip 参数（部分更新数据）调用 Zustand 的 set 函数,  ...state.tip 保留当前所有属性,  ...newTip 覆盖需要更新的属性
}));
