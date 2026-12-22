# 笔记库结构（2026-12-22 整理）

```
root
├─ 00 Inbox                旧 Obsidian 的 Home / TODO
├─ 10 知识库
│   ├─ 操作系统            46（7 个原目录 + 39 篇 Obsidian）
│   ├─ 网络                108（6 个原目录 + 101 篇 + VPN.canvas）
│   ├─ 编程与算法          39（2 个原目录 + 37 篇）
│   ├─ 数据与 AI           57（3 个原目录 + 54 篇）
│   └─ 技术基础            22（7 个原目录 + 15 篇）
├─ 20 项目与专题
│   ├─ Projects / 模块设计 / 排障调优 / 部署 / 管理 / TODO
│   ├─ 产品                （原 Obsidian 600-Products）
│   └─ 思考                （原 Obsidian 300-Thoughts）
├─ 30 资源
│   ├─ 原始文档            （含 Obsidian 原始附件）
│   ├─ 文献笔记            （含 Obsidian 3 篇长文）
│   ├─ Excalidraw 工具     （原 Obsidian Excalidraw 文件夹）
│   ├─ IPsec / 网络 / 防火墙产品 等旧 text 笔记
│   ├─ 几个 webView 笔记 / Typora Dark
│   └─ 回顾模板
│       ├─ 周回顾模板
│       ├─ 月回顾模板
│       └─ 年回顾模板
├─ 40 私有                 已整体受保护（19 个受保护节点）
│   └─ 经验                （新移入 2 篇职业笔记尚未加密）
├─ 90 Archive
├─ Calendar
└─ _hidden
```

## Calendar 回顾

- `Calendar` 上 `#enableWeekNote` 已开启；关系 `~weekTemplate` → 周回顾模板，`~monthTemplate` → 月回顾模板，`~yearTemplate` → 年回顾模板。
- Trilium 会拒绝带 `/` 的标签名，模板标签是 `#review_weekly`、`#review_monthly`、`#review_yearly`。
- 已存在的 `2026` 年笔记和 `2026-07` 月笔记也补挂了对应对的 `~template`。

## 知识库领域标签

每个大领域有一枚可继承的 `topic` 标签（新移入的笔记自动继承）：

| 领域 | 标签 | 值 |
|---|---|---|
| 操作系统 | `#topic` | `os` |
| 网络 | `#topic` | `network` |
| 编程与算法 | `#topic` | `programming` |
| 数据与 AI | `#topic` | `data-ai` |
| 技术基础 | `#topic` | `fundamentals` |

## Obsidian 导入（2026-12-22）

- 来源：`~/Library/Mobile Documents/com~apple~CloudDocs/Note`；导入后合并进上面的结构，原 `Obsidian` 容器已删除。
- 298 篇 Markdown、14 个目录节点、85 个图片附件、9 个 image note、6 个 file note。
- 3 个 Excalidraw + 2 个 `.canvas` 转为 Trilium Canvas（共 5 个）；两处 Excalidraw 嵌入修成 Include Note。
- 3 篇与现有内容重复的笔记未导入：`Prompt 提示词`（并入 `提示词 Prompt` 的链接）、`提示词注入`、`veth-pair`。
- 5 个 `.base` 按用户要求不迁移。
- 180 MB 的 `HUAWEI USG6000 USG9500N.chm` 保留在本地 `30 资源/原始文档`，但它的 notes/blobs/branches entity_change 设为 `isSynced=0`，不参与同步。
- 100-Box 的 252 个子项按主题分了 247 篇进 5 个领域、5 篇进 `20 项目与专题/管理`、`Case study` 进 `排障调优`、`Attachments` 进 `30 资源/原始文档`。
- `000-Summary` 的 Home/TODO → `00 Inbox`，VPN.canvas → 网络；`200-Posts` 文字归操作系统、PDF 归原始文档；`500-Resources` 的笔记归文献笔记、原文归原始文档；2 篇职业相关归 `40 私有/经验`。

## 还没做

- `操作系统` 内部的 7 个原目录可以继续合并。
- `30 资源` 里仍有 `IPsec` / `网络` / `防火墙产品` 三篇旧 text 笔记在顶层。
- `经验` 下新移入的 2 篇职业笔记还是明文，需在 UI 里选中后 Protect subtree。
- 资源正文 OCR 未开（`textRepresentation` 为空），AI 搜不到 PDF 正文。
