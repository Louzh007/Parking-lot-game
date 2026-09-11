# 展厅四门模型

2026-09-10：SU7、SU7 Ultra、YU7 均增加左右后门铰链和动画，生产 GLB 已更新。

- `xiaomi su7-action3-four-doors.blend`、`su7U2-four-doors.blend`：可编辑的四门工程。
- `xiaomi-yu7-four-doors.blend`：基于修复接缝、换装 Ultra 胎面的版本；从现有车身拆分后门外板、玻璃、内饰和下沿饰条。车架/B 柱/固定三角窗保留在车身上。
- 三个工程第 1 帧关门，第 31 帧开门。新增 `zuohoumen_hinge` / `youhoumen_hinge`；对应导出动画 `zuohoumen动作` / `youhoumen动作`，后门最大开度 62°。
- 原 GLB 备份在 `../../artifacts/rear-doors/backups/`，候选模型和处理报告位于其上一级目录。

处理脚本：`../../scripts/prepare-rear-doors.py`。使用 Blender 后台运行。SU7 系列生产文件仅追加节点和动画缓冲，原始 Draco 网格、纹理及已有动画缓冲按字节保留；YU7 分离已有连通网格后导出，面数不变。脚本只生成候选文件，验证后再复制到 `public/models`。

展厅交互由 `src/components/Car.jsx` 和 `vehicleDoors.js` 接入：四扇门独立点击、最近可见表面拾取、中途反向播放、起步自动关门。

验证页面：开发服务器 `/tests/rear-doors.html`。58 项检查覆盖三款车的四门动画、关闭归位、中途反向、拾取归属、闭合尺寸、面数/材质接口和 YU7 胎面保留。真实展厅另行验证点击与起步关门。构建输出使用 `/tmp`，不覆盖已有 `dist`。
