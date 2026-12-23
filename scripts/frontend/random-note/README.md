# 随机一篇（random-note）

TriliumNext 0.108.1 的前端脚本。挂到 **Script Launcher**（`~script` 关系），
**只在点击侧边栏按钮时运行**；每次从符合条件的笔记里随机抽一篇并跳转过去。
不要在脚本笔记上加 `#run=frontendStartup`，否则每次打开 Trilium 都会自动抽一次。

仓库里的脚本文件：[`random-note.js`](random-note.js)。

## 配置（全部可选）

配置加在 **脚本笔记自身** 的 Owned Attributes（右侧 Attributes 面板）里。

| Attribute | 类型 | 默认 | 说明 |
|---|---|---|---|
| `randomScope` | 关系 `~`，可多个 | 未配 = 全库 | 抽取范围：目标笔记本身 + 其子树 |
| `randomExclude` | 关系 `~`，可多个 | 无 | 排除范围：目标笔记本身 + 其子树 |
| `randomTypes` | 标签 `#` | `text,code` | 允许的 note.type，逗号分隔；`all` = 不限 |
| `randomExcludeLabel` | 标签 `#` | `excludeFromRandom` | 带此标签（可继承）的笔记跳过 |
| `randomRequireLabel` | 标签 `#` | 无 | 只抽带此标签的笔记；多个则需同时具备 |
| `randomAvoidRecent` | 标签 `#` | `5` | 最近抽过的 N 篇先不抽；0 = 关闭 |
| `randomSkipProtected` | 标签 `#` | `false` | `true` 时跳过受保护笔记 |

说明：

- **范围**用关系最方便：在 Attributes 面板添加 relation，名字 `randomScope`，
  值里搜索并选择一篇（笔记/仓库）即可；可以加多条。
- **排除**可以直接把关系 `randomExclude` 指向一个子树根；
  也可以给某个子树根加标签 `#excludeFromRandom`（它能被继承）。
- 不配 `randomScope` 时 = 全库，但系统/隐藏/归档笔记总会自动排除。
- 最近抽取记录存在 `localStorage`，只影响本机（不需要同步）。

## 更新到 Trilium

把 [`random-note.js`](random-note.js) 全文粘贴进原来的脚本笔记
（`roaming note`，noteId `WllKACpdOrT7`）即可。原来的 Script Launcher（`~script`
关系）不用动。**脚本笔记的 Owned Attributes 里不要保留 `run=frontendStartup`**。

## 侧边启动栏按钮

Script Launcher 位于 `_lbVisibleLaunchers` 下时就会显示在左侧启动栏。当前本地配置：

- 标题：`随机一篇`
- 标签：`#iconClass=bx bx-dice-5`（Boxicons 骰子图标，表示随机）

要换图标只需改这个 `iconClass` 标签（例如 `bx bx-shuffle`）；不想要这个按钮，
把启动栏里的「随机一篇」移除即可。
