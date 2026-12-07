/**
 * 魔方项目动态配置（可后台编辑版）。
 *
 * 默认项目写在 dict.js 的 CUBE_PROJECTS 中作为兜底；
 * 管理员在「站点配置 → 魔方段位体系」保存后，以 site_settings 的 `cube.projects` 为准。
 * 全站（统计分析、学员档案、资源库、荣誉墙、时间线）读取的 CUBE_PROJECTS 是同一个响应式数组，
 * 这里原地替换它的内容即可让所有页面立即联动，无需逐页改造。
 */
import { CUBE_PROJECTS } from '@/lib/dict'
import { getSetting, saveSetting } from '@/api/settings'

/** 深拷贝默认项目（供「恢复默认」使用，避免引用被改脏） */
export function cloneDefaultProjects() {
  return CUBE_DEFAULT_SNAPSHOT.map((p) => ({ ...p }))
}

// 模块加载时先拍一份快照 —— 因为 CUBE_PROJECTS 之后会被动态内容覆盖
const CUBE_DEFAULT_SNAPSHOT = CUBE_PROJECTS.map((p) => ({ ...p }))

/** 缓存 Promise 而非布尔标志 —— AppLayout 与设置页会并发调用，
    用布尔标志会让后调用方在请求还没回来时拿到默认项目（竞态）。 */
let loadPromise = null

/** 清洗项目：校验 value 唯一、字段合法；返回 null 表示该条无效 */
export function cleanProject(p, used = new Set()) {
  if (!p || typeof p !== 'object') return null
  const value = String(p.value ?? '').trim()
  if (!value || used.has(value)) return null
  used.add(value)
  return {
    value,
    label: String(p.label ?? '').trim() || value,
    short: String(p.short ?? '').trim() || value.slice(0, 6).toUpperCase(),
    color: /^#[0-9a-fA-F]{6}$/.test(p.color || '') ? p.color : '#93BC37',
  }
}

/** 应用启动时调用一次：从 site_settings 读取 cube.projects，存在则覆盖响应式数组 */
export function ensureProjectsLoaded() {
  if (!loadPromise) {
    loadPromise = getSetting('cube.projects', null)
      .then((db) => {
        const items = Array.isArray(db?.items) ? db.items : Array.isArray(db) ? db : null
        if (items && items.length) {
          const used = new Set()
          const clean = items.map((p) => cleanProject(p, used)).filter(Boolean)
          if (clean.length) replaceProjects(clean)
        }
        return CUBE_PROJECTS
      })
      .catch(() => CUBE_PROJECTS)
  }
  return loadPromise
}

/** 原地替换响应式数组内容（保持引用不变，全站 import 处自动联动） */
export function replaceProjects(items) {
  CUBE_PROJECTS.splice(0, CUBE_PROJECTS.length, ...items.map((p) => ({ ...p })))
}

/** 生成一个新的项目 value（内部标识，创建后不可改，避免切断历史成绩关联） */
export function nextProjectValue(existing = CUBE_PROJECTS) {
  const used = new Set(existing.map((p) => p.value))
  let n = 1
  while (used.has(`p${n}`)) n++
  return `p${n}`
}

/** 保存项目到 site_settings，并同步全局响应式数组 */
export async function saveProjects(items) {
  const used = new Set()
  const clean = (items || []).map((p) => cleanProject(p, used)).filter(Boolean)
  if (!clean.length) throw new Error('至少保留一个魔方项目')
  await saveSetting('cube.projects', { items: clean }, '魔方项目列表（名称/简称/颜色/标识）')
  replaceProjects(clean)
  return clean
}
