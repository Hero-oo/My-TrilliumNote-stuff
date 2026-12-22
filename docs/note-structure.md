# 笔记库结构（2026-12-22 整理）

```
root
├─ 00 Inbox
├─ 10 知识库
│   ├─ 技术基础
│   ├─ 网络
│   ├─ Linux / Linux 使用 / Linux 驱动
│   ├─ 系统 / 内存 / 存储 / 体系结构
│   ├─ 编码 / 算法
│   └─ 中间件 / 大数据处理 / AI 与大数据
├─ 20 项目与专题
│   ├─ Projects
│   ├─ 模块设计
│   ├─ 排障调优
│   ├─ 部署
│   ├─ 管理
│   └─ TODO
├─ 30 资源
│   ├─ （原 Resources 的全部内容）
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

## 还没做（下一步）

- 10 知识库下的 14 个主题子目录还没有进一步合并（Linux*、系统/内存/存储/体系结构、编码+算法 等）。
- 还没有建领域 Hub 笔记、没有批量打 `#topic/*` 标签。
- 30 资源还没有细分成「原始文档 / 文献笔记」；资源正文 OCR 也还没开。
- `经验`（10 篇）还挂在 `40 私有` 下但未加密，需要手动 Protect subtree。
