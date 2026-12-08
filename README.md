# React + TypeScript + Vite

## 驾驶舱视角

进入停车关卡后，点击右上角的视角按钮或按 `V`，在车外与驾驶舱之间切换。车内按住鼠标左键转头，左右最多 85°、上下最多 25°，松开后平滑回正；WASD 驾驶操作相同。支持 SU7、SU7 Ultra、YU7 各自的现有内饰，方向盘和后视镜暂为静态模型。

启动开发服务后，访问 `/tests/driving-camera.html` 可在无倒计时的场景中检查三车型、不同出生朝向、前进转弯、倒车和重置后的眼位、朝向及相机投影参数。

## 停车场曲线道路

编辑器中点击「曲线道路」，在画布连续落点。双击、按 Enter 或点击「完成绘制」生成道路；Esc 取消，Backspace 撤回上一个点。也可以从组件栏拖入一条默认弯道。

选中道路后，拖动方形节点移动路线，拖动蓝色控制柄调整贝塞尔曲线；Alt 拖动可独立调整单侧控制柄。属性面板可调整道路净宽、路沿高度和宽度，支持平滑曲线、删除节点、整体移动/旋转、复制和撤销重做。道路自动保存，旧地图自动补充空道路列表。

绘制提示和「撤回 / 取消 / 完成绘制 Enter」按钮位于画布上方的工具栏。道路净宽达到 3.2 时自动显示中央白色虚线，低于此宽度时隐藏；阈值按两辆 1.1 宽的车辆、两侧各 0.25 的路沿间隙及 0.5 的会车间隙计算。虚线沿完整曲线连续分布，编辑器和三维道路使用相同的显示规则。

道路首尾开放，两侧抬高路沿带固定碰撞，车辆无法从侧面驶入。要让道路成为停车场唯一入口，应将道路出口两侧路沿与停车区域的墙体或栅栏接合，围住其余边界。过急、交叉、越界或出生车压住路沿的道路会在试玩前提示。

运行 `node --test tests/roads.test.mjs tests/custom-roads.test.mjs tests/custom-facilities.test.mjs` 验证曲线、路沿碰撞和存档兼容。启动开发服务后，访问 `/tests/road-editor.html` 可独立验证编辑与三维显示；该页面使用专用存档命名空间。

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
