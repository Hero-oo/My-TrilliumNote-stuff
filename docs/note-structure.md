# 笔记库结构（2026-12-22 整理）

```
root
├─ 00 Inbox
├─ 10 知识库
│   ├─ 操作系统        → Linux / Linux 使用 / Linux 驱动 / 系统 / 内存 / 存储 / 体系结构
│   ├─ 网络            → 常见技术及协议 / 内核网络 / 高性能网络 / 虚拟化 / 云网络 / 网络安全
│   ├─ 编程与算法      → 编码 / 算法
│   ├─ 数据与 AI       → 中间件 / 大数据处理 / AI 与大数据
│   └─ 技术基础        → 程序与进线程管理 / 体系结构 / 磁盘管理 / 系统模块 / Redis / leetcode / 分布式
├─ 20 项目与专题
│   ├─ Projects
│   ├─ 模块设计
│   ├─ 排障调优
│   ├─ 部署
│   ├─ 管理
│   └─ TODO
├─ 30 资源
│   ├─ 原始文档        （27 个 file note）
│   ├─ 文献笔记        （新，待填）
│   ├─ IPsec / 网络 / 防火墙产品 等旧 text 笔记
│   ├─ （几个 webView 笔记）
│   ├─ Typora Dark
│   └─ 回顾模板
│       ├─ 周回顾模板
│       ├─ 月回顾模板
│       └─ 年回顾模板
├─ 40 私有
│   ├─ （原有的受保护笔记树）
│   └─ 经验   ← 仍是明文，需 UI 里右键 → Protect subtree
├─ 90 Archive
├─ Calendar
└─ _hidden
```

## Calendar 回顾

- `Calendar` 上加 `#enableWeekNote`（value `true`）；周/季度笔记由 Calendar 自动创建。
- 关系：`~weekTemplate` → 周回顾模板，`~monthTemplate` → 月回顾模板，`~yearTemplate` → 年回顾模板。
- Trilium 会拒绝带 `/` 的标签名，所以模板标签最终是：
  `#review_weekly`、`#review_monthly`、`#review_yearly`（不是 `review/weekly`）。
- 已存在的 `2026` 年笔记和 `2026-07` 月笔记也补挂了对应对的 `~template`。

## 知识库领域标签

每个大领域有一枚可继承的 `topic` 标签（Trilium 不接受标签名里的 `/`）：

| 领域 | 标签 | 值 |
|---|---|---|
| 操作系统 | `#topic` | `os` |
| 网络 | `#topic` | `network` |
| 编程与算法 | `#topic` | `programming` |
| 数据与 AI | `#topic` | `data-ai` |
| 技术基础 | `#topic` | `fundamentals` |

这些领域笔记本身也改成了 Hub：正文有子目录链接，方便从顶部进入。

## 还没做（下一步）

- `操作系统` 内部的 7 个子目录还可以进一步合并（Linux 三份、系统/内存/存储/体系结构 等）。
- `经验`（10 篇）还挂在 `40 私有` 下但未加密，需要手动 Protect subtree。
- `30 资源` 里还有 `IPsec`、`网络`、`防火墙产品` 三篇旧 text 笔记在资源顶层，可再归到知识库对应领域。
- 资源正文 OCR 还没开（`textRepresentation` 全为空），AI 目前搜不到 PDF 正文。
