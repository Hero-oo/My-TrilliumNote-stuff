/**
 * 随机一篇 — 可配置的随机笔记脚本
 * 适配 TriliumNext 0.108.1（frontend script）
 *
 * 触发：Script Launcher 的 ~script 关系，或本笔记上的 #run=frontendStartup。
 *
 * 配置（都加在「本脚本笔记」的 Owned Attributes 里，全部可选）：
 *
 *   ~randomScope
 *       关系，可多个。抽取范围：这些笔记本身 + 它们的子树。不配 = 全库。
 *   ~randomExclude
 *       关系，可多个。排除范围：这些笔记本身 + 它们的子树。
 *   #randomTypes = text,code
 *       允许的 note.type，逗号分隔。默认 text,code；写 all 表示不限类型。
 *   #randomExcludeLabel = excludeFromRandom
 *       带这个标签的笔记不参与；标签可以加在某个子树根上（会被继承）。
 *   #randomRequireLabel = xxx
 *       只抽带这个标签的笔记（可写多个，逗号分隔，需要同时具备）。
 *   #randomAvoidRecent = 5
 *       最近抽过的 N 篇先不抽（默认 5，0 = 关闭；存在 localStorage）。
 *   #randomSkipProtected = false
 *       设为 true 时跳过受保护笔记。
 *
 * 不用配任何东西：默认从全库（自动排除系统/隐藏笔记、已归档笔记）的
 * text / code 笔记里随机抽一篇。
 */

const scriptNote = api.currentNote;

function splitList(value) {
    return (value || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
}

function attrValues(type, name) {
    return scriptNote
        .getAttributes(type, name)
        .map((attribute) => attribute.value)
        .filter(Boolean);
}

const scopeIds = [...new Set(attrValues("relation", "randomScope"))];
const excludeIds = [...new Set(attrValues("relation", "randomExclude"))];

let allowedTypes = null;
{
    const raw = scriptNote.getAttributeValue("label", "randomTypes");
    const list = splitList(raw === null ? "text,code" : raw);
    if (list.length === 0) {
        allowedTypes = new Set(["text", "code"]);
    } else if (!list.includes("all")) {
        allowedTypes = new Set(list);
    }
}

let excludeLabels = ["excludeFromRandom"];
{
    const raw = scriptNote.getAttributeValue("label", "randomExcludeLabel");
    if (raw !== null) excludeLabels = splitList(raw);
}

const requireLabels = splitList(scriptNote.getAttributeValue("label", "randomRequireLabel"));

let avoidRecent = 5;
{
    const raw = scriptNote.getAttributeValue("label", "randomAvoidRecent");
    if (raw !== null && raw.trim() !== "") {
        const parsed = Number.parseInt(raw, 10);
        if (Number.isFinite(parsed)) avoidRecent = Math.max(0, parsed);
    }
}

const skipProtected = (scriptNote.getAttributeValue("label", "randomSkipProtected") || "false").toLowerCase() === "true";

/** 系统笔记（_hidden / _options / 启动栏 / 帮助等）不参与随机。 */
function isSystemNote(note) {
    if (note.noteId === "root" || note.noteId.startsWith("_")) return true;
    if (note.isMetadataReadOnly) return true;
    return note.getAllNotePaths().some((path) => path.some((id) => id.startsWith("_")));
}

async function collectSubtreeIds(ids) {
    const result = new Map();
    for (const id of ids) {
        const note = await api.getNote(id);
        if (!note) continue;
        result.set(note.noteId, note);
        for (const descendant of await note.getSubtreeNotes()) {
            result.set(descendant.noteId, descendant);
        }
    }
    return result;
}

// --- 1. 组装范围 ---
let scopeNotes;
if (scopeIds.length > 0) {
    scopeNotes = [...(await collectSubtreeIds(scopeIds)).values()];
} else {
    const root = await api.getNote("root");
    scopeNotes = [root, ...(await root.getSubtreeNotes())];
}

// --- 2. 组装排除集合 ---
const excludedIds = new Set();
for (const id of excludeIds) {
    const note = await api.getNote(id);
    if (!note) continue;
    excludedIds.add(note.noteId);
    for (const descendant of await note.getSubtreeNotes()) {
        excludedIds.add(descendant.noteId);
    }
}

// --- 3. 过滤 ---
const candidatesById = new Map();
for (const note of scopeNotes) {
    if (!note || candidatesById.has(note.noteId)) continue;
    if (excludedIds.has(note.noteId)) continue;
    if (isSystemNote(note)) continue;
    if (note.isArchived) continue;
    if (allowedTypes && !allowedTypes.has(note.type)) continue;
    if (skipProtected && note.isProtected) continue;
    if (excludeLabels.some((label) => note.hasAttribute("label", label))) continue;
    if (requireLabels.some((label) => !note.hasAttribute("label", label))) continue;
    candidatesById.set(note.noteId, note);
}

const candidates = [...candidatesById.values()];

if (candidates.length === 0) {
    api.showMessage("随机一篇：没有符合条件的笔记。请检查 randomScope / randomExclude / randomTypes 设置。", 5000);
} else {
    // --- 4. 避开最近抽过的，避免连续重复 ---
    const historyKey = `random-note-history:${scriptNote.noteId}`;
    let history = [];
    try {
        const parsed = JSON.parse(localStorage.getItem(historyKey) || "[]");
        if (Array.isArray(parsed)) history = parsed;
    } catch {
        // localStorage 不可用时忽略
    }

    let pool = candidates;
    if (avoidRecent > 0 && candidates.length > avoidRecent) {
        const recent = new Set(history.slice(0, avoidRecent));
        const fresh = candidates.filter((note) => !recent.has(note.noteId));
        if (fresh.length > 0) pool = fresh;
    }

    // --- 5. 随机 + 激活 ---
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    try {
        localStorage.setItem(historyKey, JSON.stringify([chosen.noteId, ...history.filter((id) => id !== chosen.noteId)].slice(0, Math.max(avoidRecent, 20))));
    } catch {
        // 忽略
    }

    api.showMessage(`🎲 从 ${pool.length} 篇中抽到：${chosen.title}`, 3500);
    await api.activateNote(chosen.noteId);
}
