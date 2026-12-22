# Changelog — Typora Dark

## 0.1.0 — 2026-12-22

基于上游 [mermehr/trilium-typora-theme](https://github.com/mermehr/trilium-typora-theme)
（2025-10-30 的初始提交，Typora-themed for TriliumNext 0.99.3）适配到 TriliumNext 0.108.1。

### 适配

- 安装标签：`#appTheme=typora-dark` + `#appThemeBase=next-dark`
- 变量作用域由 `:root` 迁到 `#trilium-app`
- 废弃变量映射：
  - `--button-*` → `--cmd-button-*`、`--button-group-*`
  - 去掉 `--detail-background-color` / `--detail-text-color`（0.108 无此变量）
  - 补 `--active-tab-hover-background-color`、`--scrollbar-thumb-*` 等 Next 变量
  - 给 `backgroundEffects` 补上 bgfx 颜色，保持平铺的 GitHub Dark 观感
- 选择器：
  - `.CodeMirror*` → `.cm-editor` / `.cm-gutters` / `.cm-cursor`
  - 移除 `#main-panel`、`.main-content`、`.ribbon-*`、`.cke_editable`、
    `.launcher-pane-body` 等 0.108.1 中不存在的旧选择器
  - 增加 `.tab-row-container` 与 `.cm-scroller` 的对应样式
- 字体：不再覆盖 `--main-font-family` / `--detail-font-family` /
  `--monospace-font-family`，也去掉了 `.ck-content` 的 `font-size:16px !important`；
  字号与字体统一交给 Options → Appearance → Fonts
- 允许代码块 / 行内代码使用配置里的等宽字体变量
- 启动栏（左侧竖排图标）缩小：图标 24px → 20px、宽度 58px → 50px、边距 6→4、间距 3→2
  （水平布局对应值也一起设置）

### 已知差异

- 上游硬编码的标题尺寸（h1 2.4rem 等）保留为 Typora 风格。
- 上游的 `#note-tree`、`.tree-actions` 等旧选择器保留（无害），但主要由 Next 变量生效。
