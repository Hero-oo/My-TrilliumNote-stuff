# 笔记库结构（2026-12-22 整理）

```
root
├─ 00 Inbox
├─ 10 知识库
│   ├─ 操作系统            133
│   ├─ 网络                204
│   ├─ 编程与算法          97
│   └─ 数据与 AI           77
├─ 20 项目与专题
│   ├─ Projects / 模块设计 / 排障调优 / 部署 / 管理 / TODO
│   ├─ 产品                （原 Obsidian 600-Products）
│   └─ 思考                （原 Obsidian 300-Thoughts）
├─ 30 资源
│   ├─ 原始文档
│   ├─ 文献笔记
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

## 知识库：只有两层

`10 知识库` 下面只有四个领域；每个领域下的全部文档直接挂在该领域下，不再有下级目录（深度达到 2 后结束）。

- 做法：递归把每个领域的所有后代**移到领域下**；原来的目录页不再有子节点，作为普通文档保留（大量内容链接指向这些 noteId，直接删除会断链）。
- 全部文档按标题排序（`Intl.Collator('zh-Hans-CN', {numeric:true})`，比较时去掉标题开头的空白，不改标题本身）。
- 排序只改 `notePosition`（树里的显示顺序）；noteId、正文、附件和内部链接都不受影响。
- 因为原目录层级不同，排序后有 7 组同名文档：`体系结构`、`DHCP 协议`、`GRE`、`IKEv2`、`IPsec`、`SSLVPN`、`LLM`。内容不同，未合并。

`技术基础` 已拆分删除：操作系统（程序与进线程管理 / 体系结构 / 磁盘管理 / 系统模块）、编程与算法（leetcode / CDP）、数据与 AI（Redis / 分布式 / 量化投资 / 做多与做空）、排障调优（可用性 / 吞吐量 / 延迟 / 性能指标 / 错误率 / 饱和度）、思考（包豪斯 / 我的语言的界限即是我的世界的界限 / 日本的集体性）、管理（SLA 服务等级协议）、产品（产品的网络效应）、90 Archive（空的 Drawing canvas）。

## Calendar 回顾

- `Calendar` 上 `#enableWeekNote` 已开启；关系 `~weekTemplate` → 周回顾模板，`~monthTemplate` → 月回顾模板，`~yearTemplate` → 年回顾模板。
- Trilium 会拒绝带 `/` 的标签名，模板标签是 `#review_weekly`、`#review_monthly`、`#review_yearly`。
- 已存在的 `2026` 年笔记和 `2026-07` 月笔记也补挂了对应对的 `~template`。

## 知识库领域标签

每个领域有一枚可继承的 `topic` 标签（所有其下文档自动继承）：

| 领域 | 标签 | 值 |
|---|---|---|
| 操作系统 | `#topic` | `os` |
| 网络 | `#topic` | `network` |
| 编程与算法 | `#topic` | `programming` |
| 数据与 AI | `#topic` | `data-ai` |

## Obsidian 导入（2026-12-22）

- 来源：`~/Library/Mobile Documents/com~apple~CloudDocs/Note`；已拆入上面的结构，原 `Obsidian` 容器已删除。
- 298 篇 Markdown、14 个目录节点、85 个图片附件、9 个 image note、6 个 file note。
- 3 个 Excalidraw + 2 个 `.canvas` 转为 Trilium Canvas（共 5 个）；两处 Excalidraw 嵌入修成 Include Note。
- 原 Obsidian Excalidraw 插件文件夹（`Auto Layout` / `Mindmap Builder` 两个脚本、图标、`local-library.excalidrawlib`）在 Trilium 里不可用，已从 `30 资源` 删除；原文件仍在 vault。
- 3 篇与现有内容重复的笔记未导入：`Prompt 提示词`（并入现有 `提示词 Prompt` 的链接）、`提示词注入`、`veth-pair`。
- 5 个 `.base` 按用户要求不迁移。
- `HUAWEI USG6000 USG9500N.chm`（180 MB）无法经同步服务（会 502），已从 Trilium 移出；`30 资源/原始文档` 里保留一条同名提示笔记，指向原 iCloud 文件。
- 100-Box 的 252 个子项按主题分了 247 篇进领域、5 篇进 `20 项目与专题/管理`、`Case study` 进 `排障调优`、`Attachments` 进 `30 资源/原始文档`。
- `000-Summary` 的 Home/TODO → `00 Inbox`，VPN.canvas → 网络；`200-Posts` 文字归操作系统、PDF 归原始文档；`500-Resources` 的笔记归文献笔记、原文归原始文档；2 篇职业相关归 `40 私有/经验`。

## 还没做

- `30 资源` 里仍有 `IPsec` / `网络` / `防火墙产品` 三篇旧 text 笔记在顶层。
- `经验` 下新移入的 2 篇职业笔记还是明文，需在 UI 里选中后 Protect subtree。
- 资源正文 OCR 未开（`textRepresentation` 为空），AI 搜不到 PDF 正文。
