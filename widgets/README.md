# widgets

自定义 Widget 是一条 **JS Frontend** 的 Code 笔记，加上 `#widget` 标签。

## 结构约定

```
widgets/my-widget/
├── README.md
└── widget.js
```

## 最小示例

```js
class MyWidget extends api.BasicWidget {
    get position() { return 1; }
    get parentWidget() { return "left-pane"; }

    doRender() {
        this.$widget = $("<div id='my-widget'>hello</div>");
        return this.$widget;
    }
}

module.exports = new MyWidget();
```

## 启用

1. 新建 Code 笔记，语言选 **JavaScript (Trilium frontend)**，贴入代码。
2. 加 Owned Attribute：`#widget`。
3. 刷新（`Cmd+Shift+R`）。

注意：

- Preact 写法用内置的 `defineWidget`，参考官方 *Custom Widgets* 文档。
- 从第三方导入时 **safe import** 会把 `#widget` 改成 `#disabled:widget`，需要手动启用。
- Widget 是元代码的可执行内容：只运行你信任的来源，不要在代码里硬编码 token。

官方文档：<https://github.com/TriliumNext/Trilium/blob/v0.108.1/docs/User%20Guide/User%20Guide/Scripting/Frontend%20Basics/Custom%20Widgets.md>

模板在 [`_template/`](_template/)。
