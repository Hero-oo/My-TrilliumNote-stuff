# 导出与发布

## 从 Trilium 导出

1. 在 Trilium 里把主题 / Widget 做成一条笔记（含需要的标签与子笔记）。
2. 右键该笔记 → **Export** → 选择 **Trilium Notes** 归档（zip / tar）。
3. 把归档放进 `dist/<name>/`，与源码一起提交。

不要导出整个数据库：里面会有 `document.db`、`documentSecret` 和全部私人笔记。

## 别人如何导入

1. 右键任意笔记 → **Import into note**，选择归档。
2. 默认的 **safe import** 会把 `#widget` 等活跃标签改成 `#disabled:widget`；
   需要手动改回来，或导入时明确取消 safe import（只对信任来源这样做）。
3. 主题：刷新后到 选项 → 外观 → 应用主题 选择。
   Widget：刷新后生效。

## 提交前检查

- [ ] 测试过 TriliumNext 0.108.1（升级后重新测试并更新 README）
- [ ] README 写明：用途、截图、需要的标签、安装步骤、已知限制
- [ ] 没有包含 `document.db`、`documentSecret`、`.env` 或私人笔记
- [ ] 主题注明 `#appTheme` 与 `#appThemeBase`
- [ ] 后端脚本注明需要打开 backend scripting
- [ ] 添加了 LICENSE（或决定暂不公开许可）

## 版本与发布

- 用 Git tag / GitHub Releases 标记版本（如 `v0.1.0`）。
- 每个 Release 附上可导入的 zip/tar 与简短变更说明。
- GitHub topic 用 `trilium`；想被收录可以提给
  <https://github.com/Nriver/awesome-trilium>，或在 Trilium 的 Show and tell 发帖。
