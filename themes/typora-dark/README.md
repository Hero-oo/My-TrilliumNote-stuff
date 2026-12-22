# Typora Dark — for TriliumNext 0.108.1

基于 mermehr 的 [trilium-typora-theme](https://github.com/mermehr/trilium-typora-theme)
改写的 Typora 风格深色主题：GitHub Dark 配色（`#0d1117` / `#161b22` / `#58a6ff`）、
Typora 式阅读留白、蓝色强调、统一暗色滚动条。

- 上游：<https://github.com/mermehr/trilium-typora-theme>（MIT，© 2025 mermehr）
- 适配版本：**TriliumNext 0.108.1**（2026-12-22 适配）
- 基底：**next-dark**（`#appThemeBase=next-dark`）

![preview](screenshots/preview.png)

## 安装

### 方式一：导入 zip（推荐）

把仓库里的 `dist/typora-dark/typora-dark-v0.1.0.zip` 拖进 / 用 **Import into note**
导入。归档里的笔记已经带好两个标签：

- `#appTheme=typora-dark`
- `#appThemeBase=next-dark`

导入后按 `Cmd+Shift+R` 刷新，再到 **选项 → 外观 → 应用主题** 选 **Typora Dark**。

### 方式二：手动新建

1. 新建 **Code** 笔记，语言选 **CSS**，把 [`typora-dark.css`](typora-dark.css) 全文贴进去。
2. 给这条笔记加 Owned Attributes：
   - `#appTheme=typora-dark`
   - `#appThemeBase=next-dark`
3. `Cmd+Shift+R` 刷新 → **选项 → 外观 → 应用主题** → Typora Dark。

## 与上游的差异（适配摘要）

- 补上 `#appThemeBase=next-dark`：0.108 不加这个标签会落到 legacy light 基底。
- 变量块从 `:root` 改到 `#trilium-app`（Next 基底推荐写法）。
- 把已废弃的 `--button-*` / `--primary-button-*` / `--detail-*` 变量映射到 0.108 的
  `--cmd-button-*`、tab、scrollbar、bgfx 等新变量。
- 代码笔记选择器从旧 `.CodeMirror*` 改为 CodeMirror 6 的 `.cm-*`；
  移除了不存在的 `#main-panel`、`.ribbon-*`、`.launcher-pane-body` 等旧选择器。
- **不覆盖字体族和字号**：字体继续由 **选项 → 外观 → Fonts** 控制
  （当前设置：系统字体 / 界面 100% / 正文 110%）。行高、标题层级仍由本主题控制。

完整变更见 [`CHANGELOG.md`](CHANGELOG.md)。

## 已知限制

- 只提供深色配色；切到浅色系统外观时仍是深色（`next-dark` 基底）。
- 仅适配 TriliumNext 0.108.1；升级后需要复测。
- 原始主题是针对 0.99.3 写的，部分非关键旧选择器已删或替换，视觉可能与上游截图略有差异。
