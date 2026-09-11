# Xiaomi YU7 项目资源

已接入展厅和停车模式，车型 ID 为 `xiaomi-yu7`。原始文件 `/Users/louzhihang/Downloads/xiaomiyu7.blend` 保持不变。

## 文件

- `xiaomi-yu7-game-ready.blend`：处理后的 Blender 工程。`YU7_GAME_READY` 是导出模型，`YU7_SOURCE_ORIGINAL` 保留原始网格并默认隐藏。
- `../../public/models/xiaomi-yu7.glb`：游戏显示模型，Draco 压缩，约 4.19 MB（3.99 MiB）。
- `../../public/models/xiaomi-yu7-collision.glb`：60 个三角面的凸包碰撞代理，不包含后视镜。
- `../../public/models/xiaomi-yu7-flow.glb`：贴合车身的展厅流光辅助线。

## 模型约定

glTF 车头朝 +X，+Y 向上，车长 2.4 游戏单位。尺寸约为 X 2.400 × Y 0.764 × Z 1.026（含后视镜），轮胎最低点 Y = 0.003。停车判定使用车身宽度 0.96，中心 X = 0.15。

显示网格由 121 个对象合并为 11 个对象，三角面从 579,290 降为 373,443，减少约 35.5%。glTF 加载时会按材质拆分渲染网格，因此 Three.js 网格数量会高于 Blender 对象数。纹理最长边不超过 1024 像素；内饰纹理保留。

- 整车/悬挂/相机节点：`carParent`、`carbodyParent`、`car_center_point`、`cheyuandian`、`xiangjimubiao`。
- 前轮转向父级：`zuoqianlunParent`、`youqianlunParent`。
- 四轮滚动节点：`zuoqianlun`、`youqianlun`、`zuohoulun`、`youhoulun`；卡钳与轮胎分离。
- 轮半径 0.1835873529，轴距 1.4371087316。
- 前门动画：`zuoqianmen动作`、`youqianmen动作`；独立铰链，开启角度 62°。Blender 第 1 帧为关闭状态，第 31 帧为打开状态。
- 材质接口：`Car_body` 车漆、`Car_window` 玻璃、`dadeng` 前灯、`Car_backlight` 尾灯。
- 车窗和天幕使用与 SU7 Ultra `Car_window` 完全一致的深色反射参数（包括原车型的透明混合方式）。出气口等 `dark_Gray_Map` 饰板改为深灰；卡钳主体沿用 SU7 的金色参数，螺丝及次要金属件为石墨色，关闭原卡钳自发光并保留贴图细节。
- 展厅支持前门开关和换色；未添加主动尾翼动画。

## 重新处理和导出

`scripts/prepare-yu7.py` 必须在原始导入场景中执行，原始网格需位于 `group1` 下。脚本会另存到本目录，不覆盖下载的源文件。已处理工程内禁止重复执行 prepare。

接着执行 `scripts/yu7-materials.py` 完成玻璃、深色饰板和卡钳的材质修正。该脚本可重复执行，只修改 `YU7_GAME_READY` 使用的材质，保留原始网格材质。

最后执行 `scripts/export-yu7.py`，重新生成碰撞代理和流光线，并导出三个 GLB。再次导出会替换本流水线生成的辅助集合；已保存工程的材质修正会保留。跨机器使用时先调整 prepare/export 两个脚本的 `PROJECT` 路径。

车型配置位于 `src/config/vehicles.ts`，包含模型、碰撞体、尺寸和转场资源。场景实例的车漆、车门和轮胎状态不会污染共享 GLTF 缓存。

## 验证

运行 `npm run dev -- --host 127.0.0.1` 后访问 `/tests/yu7-runtime.html`，执行生产 `GameCar` 的真实 Three.js / Rapier 浏览器检查：模型接口、尺寸、纹理、前门动画、缓存隔离、前进/倒车、转向、轮胎与卡钳、障碍碰撞，共 12 项。

三个 GLB 的格式验证结果在 `artifacts/yu7/`，均为 0 errors / 0 warnings。Draco 网格也已通过实际浏览器解码显示。执行 `npx tsc -b --pretty false --noEmit` 检查类型；使用 `npm run build -- --outDir /tmp/parking-lot-yu7-build` 验证构建，避免覆盖项目现有 dist。

## 2026-09-11：四门与流光更新

最新可编辑工程为 `../rear-doors/xiaomi-yu7-four-doors-flow.blend`，包含修复后的车身、Ultra 胎面、四扇独立车门和新的七条风洞流线。车身 GLB 为 `public/models/xiaomi-yu7.glb`，流光 GLB 为 `public/models/xiaomi-yu7-flow.glb`（约 48 KB）。

流线沿用 SU7 的布局：中央线 + 两对车顶线 + 一对侧面线。长度 6.45 游戏单位，按 YU7 关闭状态的车身表面生成外包络，距表面至少约 0.088 单位，给车身俯仰留出余量。细管网格从两侧都可见；UV 为车尾 0、车头 1，使前进时光从车头流向车尾。

用 `scripts/prepare-yu7-flow.py` 重新生成流光候选文件和 Blender 工程，再将验证通过的 `artifacts/yu7-flow/xiaomi-yu7-flow.glb` 复制到 `public/models`。旧流光备份在 `artifacts/yu7-flow/flow-before.glb`。不要用旧 `export-yu7.py` 重建流线，它会生成早期的六条贴面短线。

`FlowLines.tsx` 控制速度触发、停车淡出、倒车反向和换色，并在卸载时释放自建材质。YU7 亮度在 `src/config/vehicles.ts` 的 `flow.intensity` 设置，当前为 0.4，与 SU7 一致。YU7 的 `flow.glowWidth` 为 0.1，对齐 SU7 在车身中段约 1.3 单位的光斑长度；`flow.doubleSided` 为 false，避免闭合细管背面重复叠光。效果仅接入现有展厅行驶模式。

验证页 `/tests/yu7-flow.html` 使用生产 FlowLines 组件，提供前进、倒车、停止和换色控制；报告见 `artifacts/yu7-flow/verification.json`。
