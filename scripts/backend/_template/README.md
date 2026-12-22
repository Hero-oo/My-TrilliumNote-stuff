# my-backend-script

一句话说明这个后端脚本做什么。

- 笔记类型：Code → JavaScript (Trilium backend)
- 触发方式：手动 Execute / `#run=backendStartup|hourly|daily` / 事件关系
- 适配版本：TriliumNext 0.108.1
- 前置条件：设置 → Security 打开 backend scripting（默认关闭）

## 安装

1. 新建 Code 笔记，语言选 JavaScript (Trilium backend)。
2. 粘贴 [`script.js`](script.js)。
3. 按需加 `#run=...` 标签，或 `~runOnAttributeChange` 等关系。
