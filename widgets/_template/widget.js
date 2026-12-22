/**
 * my-widget — TriliumNext 0.108.1
 *
 * 用法：新建 Code 笔记（JavaScript (Trilium frontend)），粘贴本文件，
 * 添加 Owned Attribute #widget，刷新。
 */

class MyWidget extends api.BasicWidget {
    get position() {
        return 1;
    }

    get parentWidget() {
        return "left-pane";
    }

    doRender() {
        this.$widget = $("<div id='my-widget'></div>");

        const button = $("<button>Hello</button>");
        button.on("click", () => api.showMessage("Hello from my-widget!"));
        this.$widget.append(button);

        return this.$widget;
    }
}

module.exports = new MyWidget();
