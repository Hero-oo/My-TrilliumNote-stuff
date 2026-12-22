# themes

每个主题占一个目录，例如 `themes/my-theme/`：

```
themes/my-theme/
├── README.md      # 名称、截图、所需标签、安装步骤
└── my-theme.css   # 主题全文
```

## 在 Trilium 中创建主题

1. 新建一条 **Code** 笔记，语言选 **CSS**，把 CSS 全文放进去。
2. 给这条笔记加 Owned Attributes（标签）：
   - `#appTheme=my-theme`（名字会出现在 选项 → 外观 → 应用主题 里）
   - `#appThemeBase=next`（可选 `next-light` / `next-dark`；不写则回退到 legacy light 基底）
3. `Cmd+Shift+R` 刷新，再到 **选项 → 外观 → 应用主题** 选择它。

## 写 CSS 的注意点

- 0.108.1 的 Next 基底变量定义在 `#trilium-app` 上，优先写
  `#trilium-app { --main-background-color: ...; }`，不要照旧教程写 `:root`。
- 尽量只改 CSS 变量，少用 `!important` 和硬编码的 `font-size`；
  字体由 **选项 → 外观 → Fonts** 的 `overrideThemeFonts` 管理，主题里硬编码会和它打架。
- 在 README 里注明基于哪个基底（next / next-light / next-dark）和测试过的 Trilium 版本。

## 模板

复制 [`_template/`](_template/) 改名即可。更多说明见
[官方主题文档](https://docs.triliumnotes.org/user-guide/concepts/themes)。
