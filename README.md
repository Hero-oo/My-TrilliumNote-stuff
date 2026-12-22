# My-TrilliumNote-stuff

我的 Trilium / TriliumNext 主题、Widget 和脚本仓库。

## 当前适配版本

- TriliumNext **0.108.1**（macOS）
- 最后验证：2026-12-22

> Trilium 没有插件市场，也不会从 Git 仓库自动安装东西。这里的每个主题或插件，
> 本质上都是一条带特定标签的 Trilium 笔记；本仓库只是保存源码、模板和可导入的导出包。

## 已收录

| 主题 | 说明 |
|---|---|
| [typora-dark](themes/typora-dark/) | 基于 [mermehr/trilium-typora-theme](https://github.com/mermehr/trilium-typora-theme) 适配 0.108.1 的 Typora 风格深色主题 |

## 已收录的脚本

| 脚本 | 说明 |
|---|---|
| [random-note](scripts/frontend/random-note/) | 「随机一篇」Script Launcher：可配范围 / 排除范围 / 类型 / 标签 / 避免重复 |

## 目录

| 目录 | 用途 |
|---|---|
| [`themes/`](themes/) | 主题（CSS Code note，`#appTheme`） |
| [`widgets/`](widgets/) | 自定义 Widget（JS Frontend，`#widget`） |
| [`scripts/frontend/`](scripts/frontend/) | 前端脚本（JS Frontend） |
| [`scripts/backend/`](scripts/backend/) | 后端脚本（JS Backend） |
| [`docs/`](docs/) | 导出、发布、命名等说明 |
| [`dist/`](dist/) | 可直接 `Import into note` 的导出包（可选） |

## 快速开始

- 做主题：看 [`themes/README.md`](themes/README.md)，从 [`themes/_template/`](themes/_template/) 复制一份。
- 做 Widget：看 [`widgets/README.md`](widgets/README.md)，从 [`widgets/_template/`](widgets/_template/) 复制一份。
- 写脚本：看 [`scripts/README.md`](scripts/README.md)。
- 从 Trilium 导出、发布：看 [`docs/export-and-publish.md`](docs/export-and-publish.md)。

## 约定

- 每个主题 / 插件一个目录，目录名用 kebab-case（小写字母、数字、`-`）。
- 每个目录一个 `README.md`：名称、简介、截图、适用 Trilium 版本、需要的标签、安装步骤、已知限制。
- 新主题请写 `#appThemeBase=next`（跟随系统）、`next-light` 或 `next-dark`；
  Trilium 0.108 起没有这个标签会落到旧的 legacy light 基底。
- 基于 Next 主题时，用 `#trilium-app { ... }` 覆盖 CSS 变量，不要用旧的 `:root`。
- **不要提交** `document.db`、`documentSecret`、含个人笔记的整库导出、`.env` 或任何密钥。

## License

待定 —— 公开前在这里补上所选协议（社区主题常用 MIT）。
