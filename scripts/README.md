# scripts

Trilium 里脚本也是笔记，按运行位置分为：

| 目录 | 笔记语言 | 运行位置 |
|---|---|---|
| [`frontend/`](frontend/) | JavaScript (Trilium frontend) | Electron 客户端 / 浏览器 |
| [`backend/`](backend/) | JavaScript (Trilium backend) | Node.js 服务端 |

- 前端脚本：手动执行（Code 笔记的 Execute 按钮），或用 Frontend Events 触发。
- 后端脚本：手动执行，或 `#run=backendStartup` / `hourly` / `daily`、
  `~runOnAttributeChange` 等事件关系触发。
- 后端脚本在 0.104 之后**默认禁用**（设置 → Security 里的 backend scripting）；
  这份桌面实例的 `config.ini` 里目前是 `backendScriptingEnabled=false`。
- 脚本可以改笔记、读文件、执行命令 —— 只运行信任的代码。
- 一个脚本的子 Code 笔记会被加载为模块（script bundle），不需要打包工具、
  也没有 npm 依赖管理。

每个脚本目录建议包含：`README.md`（用途、触发方式、适配版本）+ 一个入口 `.js` 文件。
