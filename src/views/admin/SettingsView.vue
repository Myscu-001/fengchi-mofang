<template>
  <div>
    <PageHeader title="站点配置" description="维护首页展示文案与机构联系方式，保存后站点立即生效">
      <UiButton variant="primary" :loading="savingAll" @click="saveAll">
        <template #icon><Save class="size-4" /></template>
        保存全部
      </UiButton>
    </PageHeader>

    <div class="fc-container py-7">
      <div v-if="loading" class="fc-card"><UiLoading text="正在加载配置…" /></div>

      <div v-else class="space-y-5">
        <!-- 品牌 -->
        <section class="fc-card p-5">
          <header class="flex items-center justify-between border-b border-ink-200 pb-3.5">
            <h2 class="flex items-center gap-2 text-[15px] font-semibold text-ink-900">
              <Sparkles class="size-4 text-brand-500" />品牌信息
            </h2>
            <UiButton size="sm" variant="outline" :loading="savingKey === 'site.brand'" @click="saveOne('site.brand')">
              保存本节
            </UiButton>
          </header>

          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            <UiField label="机构简称" hint="显示在导航栏与页脚">
              <input v-model="brand.name" class="fc-input" />
            </UiField>
            <UiField label="机构全称">
              <input v-model="brand.full_name" class="fc-input" />
            </UiField>
            <div class="sm:col-span-2">
              <UiField label="品牌标语">
                <input v-model="brand.slogan" class="fc-input" />
              </UiField>
            </div>
            <UiField label="LOGO 图片地址" class="sm:col-span-2" hint="留空则使用内置魔方图标">
              <input v-model="brand.logo_url" class="fc-input" placeholder="https://…" />
            </UiField>
          </div>
        </section>

        <!-- 联系方式 -->
        <section class="fc-card p-5">
          <header class="flex items-center justify-between border-b border-ink-200 pb-3.5">
            <h2 class="flex items-center gap-2 text-[15px] font-semibold text-ink-900">
              <Phone class="size-4 text-brand-500" />联系方式
            </h2>
            <UiButton size="sm" variant="outline" :loading="savingKey === 'site.contact'" @click="saveOne('site.contact')">
              保存本节
            </UiButton>
          </header>

          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            <UiField label="联系电话">
              <input v-model="contact.phone" class="fc-input" placeholder="例：138-0000-0000" />
            </UiField>
            <UiField label="微信号">
              <input v-model="contact.wechat" class="fc-input" />
            </UiField>
            <UiField label="邮箱">
              <input v-model="contact.email" class="fc-input" />
            </UiField>
            <UiField label="营业时间">
              <input v-model="contact.hours" class="fc-input" placeholder="例：周一至周日 09:00 - 21:00" />
            </UiField>
            <div class="sm:col-span-2">
              <UiField label="机构地址">
                <input v-model="contact.address" class="fc-input" />
              </UiField>
            </div>
          </div>
        </section>

        <!-- 首页首屏 -->
        <section class="fc-card p-5">
          <header class="flex items-center justify-between border-b border-ink-200 pb-3.5">
            <h2 class="flex items-center gap-2 text-[15px] font-semibold text-ink-900">
              <House class="size-4 text-brand-500" />首页首屏
            </h2>
            <UiButton size="sm" variant="outline" :loading="savingKey === 'home.hero'" @click="saveOne('home.hero')">
              保存本节
            </UiButton>
          </header>

          <div class="mt-4 space-y-4">
            <UiField label="主标题">
              <input v-model="hero.title" class="fc-input" />
            </UiField>
            <UiField label="副标题 / 简介">
              <textarea v-model="hero.subtitle" class="fc-input" rows="3" />
            </UiField>
            <div class="grid gap-4 sm:grid-cols-2">
              <UiField label="主按钮文案">
                <input v-model="hero.primary_cta" class="fc-input" />
              </UiField>
              <UiField label="次按钮文案">
                <input v-model="hero.secondary_cta" class="fc-input" />
              </UiField>
            </div>
          </div>
        </section>

        <!-- 机构介绍 -->
        <section class="fc-card p-5">
          <header class="flex items-center justify-between border-b border-ink-200 pb-3.5">
            <h2 class="flex items-center gap-2 text-[15px] font-semibold text-ink-900">
              <BookOpen class="size-4 text-brand-500" />机构介绍
            </h2>
            <UiButton size="sm" variant="outline" :loading="savingKey === 'home.about'" @click="saveOne('home.about')">
              保存本节
            </UiButton>
          </header>

          <div class="mt-4 space-y-4">
            <UiField label="标题">
              <input v-model="about.title" class="fc-input" />
            </UiField>
            <UiField label="正文" hint="支持多段，每行一段">
              <textarea v-model="about.content" class="fc-input" rows="6" />
            </UiField>
          </div>
        </section>

        <!-- 特色亮点 -->
        <section class="fc-card p-5">
          <header class="flex items-center justify-between border-b border-ink-200 pb-3.5">
            <h2 class="flex items-center gap-2 text-[15px] font-semibold text-ink-900">
              <Star class="size-4 text-brand-500" />特色亮点
            </h2>
            <div class="flex gap-2">
              <UiButton size="sm" variant="outline" @click="addHighlight">
                <template #icon><Plus class="size-3.5" /></template>
                添加
              </UiButton>
              <UiButton size="sm" variant="outline" :loading="savingKey === 'home.highlights'" @click="saveOne('home.highlights')">
                保存本节
              </UiButton>
            </div>
          </header>

          <div class="mt-4 space-y-3">
            <div
              v-for="(item, i) in highlights"
              :key="i"
              class="flex flex-wrap items-start gap-3 rounded-xl border border-ink-200 p-3.5"
            >
              <input
                v-model="item.color"
                type="color"
                class="h-9 w-11 shrink-0 cursor-pointer rounded-lg border border-ink-200 bg-white p-0.5"
              />
              <input v-model="item.title" class="fc-input w-full sm:w-48" placeholder="亮点标题" />
              <input v-model="item.desc" class="fc-input min-w-[200px] flex-1" placeholder="一句话说明" />
              <UiButton size="sm" variant="ghost" @click="highlights.splice(i, 1)">
                <template #icon><Trash2 class="size-3.5 text-red-500" /></template>
              </UiButton>
            </div>
            <p v-if="!highlights.length" class="py-4 text-center text-[13px] text-ink-400">暂无亮点，点击上方「添加」开始</p>
          </div>
        </section>

        <!-- 对外累计数据 -->
        <section class="fc-card p-5">
          <header class="flex items-center justify-between border-b border-ink-200 pb-3.5">
            <h2 class="flex items-center gap-2 text-[15px] font-semibold text-ink-900">
              <TrendingUp class="size-4 text-brand-500" />对外累计数据
            </h2>
            <UiButton size="sm" variant="outline" :loading="savingKey === 'stats.baseline'" @click="saveOne('stats.baseline')">
              保存本节
            </UiButton>
          </header>
          <p class="mt-3 text-[12.5px] text-ink-500">填 0 表示该指标不在首页展示。</p>
          <div class="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <UiField label="在读学员">
              <input v-model.number="baseline.students" type="number" min="0" class="fc-input" />
            </UiField>
            <UiField label="专业教练">
              <input v-model.number="baseline.coaches" type="number" min="0" class="fc-input" />
            </UiField>
            <UiField label="累计课时">
              <input v-model.number="baseline.lessons" type="number" min="0" class="fc-input" />
            </UiField>
            <UiField label="办学年数">
              <input v-model.number="baseline.years" type="number" min="0" class="fc-input" />
            </UiField>
          </div>
        </section>

        <!-- 魔方段位体系 -->
        <section class="fc-card p-5">
          <header class="flex items-center justify-between border-b border-ink-200 pb-3.5">
            <h2 class="flex items-center gap-2 text-[15px] font-semibold text-ink-900">
              <Award class="size-4 text-brand-500" />魔方段位体系
            </h2>
            <div class="flex gap-2">
              <UiButton size="sm" variant="ghost" @click="resetRanks">恢复默认</UiButton>
              <UiButton size="sm" variant="outline" :loading="savingRanks" @click="saveRanksSection">
                保存本节
              </UiButton>
            </div>
          </header>
          <p class="mt-3 text-[12.5px] text-ink-500">
            段位按各项目「最佳平均成绩 (Ao5)」自动评定：填写达到该段位所需的秒数上限，数值越小代表水平越高。保存后立即在统计分析与学员档案生效。
          </p>

          <div class="mt-4 flex flex-wrap items-center gap-2">
            <UiButton size="sm" variant="secondary" @click="openProjectEditor()">
              <template #icon><Plus class="size-3.5" /></template>新增项目
            </UiButton>
            <span class="text-[12px] text-ink-400">项目改名/改色请直接编辑卡片标题；删除项目与段位均有二次确认。</span>
          </div>

          <div class="mt-4 grid gap-4 lg:grid-cols-2">
            <div
              v-for="proj in localProjects"
              :key="proj._uid || proj.value"
              class="rounded-xl border border-ink-200 p-4"
            >
              <div class="mb-3 flex items-start justify-between gap-2">
                <div class="flex min-w-0 flex-1 items-center gap-2">
                  <input
                    v-model="proj.color"
                    type="color"
                    class="h-9 w-10 shrink-0 cursor-pointer rounded-lg border border-ink-200 bg-white p-0.5"
                    title="项目颜色"
                  />
                  <div class="min-w-0 flex-1">
                    <input v-model="proj.label" class="fc-input w-full" placeholder="项目名称（如 六阶）" />
                    <input v-model="proj.short" class="fc-input mt-1.5 w-full" placeholder="简称（如 6×6）" />
                  </div>
                </div>
                <div class="flex shrink-0 gap-1">
                  <UiButton size="sm" variant="ghost" title="添加段位" @click="addTier(proj.value)">
                    <template #icon><Plus class="size-3.5" /></template>
                  </UiButton>
                  <UiButton size="sm" variant="ghost" title="删除项目" @click="askDelete('project', proj)">
                    <template #icon><Trash2 class="size-3.5 text-red-500" /></template>
                  </UiButton>
                </div>
              </div>

              <div class="space-y-2.5">
                <div
                  v-for="(tier, i) in ranks[proj.value]"
                  :key="tier.key || i"
                  class="flex flex-wrap items-center gap-2 rounded-lg bg-ink-50 p-2.5"
                >
                  <input v-model="tier.label" class="fc-input w-24" placeholder="段位名" />
                  <div class="flex items-center gap-1">
                    <input
                      v-model.number="tier.max"
                      type="number"
                      min="0"
                      step="0.5"
                      class="fc-input w-24"
                      placeholder="秒数"
                    />
                    <span class="text-[12px] text-ink-400">秒</span>
                  </div>
                  <input
                    v-model="tier.color"
                    type="color"
                    class="h-9 w-10 cursor-pointer rounded-lg border border-ink-200 bg-white p-0.5"
                    title="段位颜色"
                  />
                  <UiButton size="sm" variant="ghost" class="ml-auto" title="删除段位" @click="askDelete('tier', proj, i)">
                    <template #icon><Trash2 class="size-3.5 text-red-500" /></template>
                  </UiButton>
                </div>
                <p v-if="!ranks[proj.value]?.length" class="py-2 text-center text-[12.5px] text-ink-400">
                  暂无段位，点击卡片右上角的「＋」添加
                </p>
              </div>
              <p class="mt-2 text-[11px] text-ink-400">标识：<code>{{ proj.value }}</code>（创建后不可改，用于关联已有成绩）</p>
            </div>
          </div>

          <!-- 新增项目弹层 -->
          <UiSheet
            :open="projectEditorOpen"
            title="新增魔方项目"
            subtitle="创建一个新项目，保存后全站下拉、统计与档案都会出现"
            @close="projectEditorOpen = false"
          >
            <div class="mx-auto max-w-md space-y-4 px-5 py-5">
              <div>
                <label class="mb-1.5 block text-[13px] font-medium text-ink-700">项目名称</label>
                <input v-model="newProject.label" class="fc-input w-full" placeholder="如：六阶 / 移棱 / 枫叶" />
              </div>
              <div>
                <label class="mb-1.5 block text-[13px] font-medium text-ink-700">简称</label>
                <input v-model="newProject.short" class="fc-input w-full" placeholder="如：6×6 / MEGA / MAPLE" />
              </div>
              <div class="flex items-center justify-between">
                <span class="text-[13px] font-medium text-ink-700">标识颜色</span>
                <input v-model="newProject.color" type="color" class="h-10 w-14 cursor-pointer rounded-lg border border-ink-200 bg-white p-0.5" />
              </div>
              <p class="rounded-lg bg-ink-50 p-3 text-[12px] text-ink-500">
                项目标识会自动生成，创建后不可修改，避免切断已有成绩记录的关联。
              </p>
              <div class="flex justify-end gap-2 pt-2">
                <UiButton size="sm" variant="ghost" @click="projectEditorOpen = false">取消</UiButton>
                <UiButton size="sm" variant="primary" @click="confirmAddProject">创建项目</UiButton>
              </div>
            </div>
          </UiSheet>

          <!-- 删除二次确认弹层（项目 / 段位共用） -->
          <UiSheet
            :open="confirmOpen"
            :title="confirmTitle"
            :subtitle="confirmDesc"
            @close="closeConfirm"
          >
            <div class="mx-auto max-w-md px-5 py-5">
              <div class="rounded-xl border border-red-200 bg-red-50 p-4 text-[13px] leading-relaxed text-red-700">
                {{ confirmWarning }}
              </div>
              <div class="mt-5 flex justify-end gap-2">
                <UiButton size="sm" variant="outline" @click="closeConfirm">取消</UiButton>
                <UiButton size="sm" variant="danger" @click="doDelete">确认删除</UiButton>
              </div>
            </div>
          </UiSheet>
        </section>

        <!-- 错误监控 -->
        <section class="fc-card p-5">
          <header class="flex items-center justify-between border-b border-ink-200 pb-3.5">
            <h2 class="flex items-center gap-2 text-[15px] font-semibold text-ink-900">
              <Activity class="size-4 text-brand-500" />错误监控
            </h2>
            <UiButton size="sm" variant="outline" :loading="savingKey === 'monitor.config'" @click="saveOne('monitor.config')">
              保存本节
            </UiButton>
          </header>
          <p class="mt-3 text-[12.5px] text-ink-500">
            开启后，页面运行错误（Vue 报错、未捕获异常、未处理的 Promise）会自动记录，并可推送到群机器人。
            本地日志可在「个人中心 → 诊断日志」查看与复制，方便反馈问题。
          </p>

          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            <UiField label="启用错误记录与上报">
              <select v-model="monitor.enabled" class="fc-input">
                <option :value="true">启用</option>
                <option :value="false">关闭</option>
              </select>
            </UiField>
            <UiField label="机器人类型">
              <select v-model="monitor.format" class="fc-input">
                <option value="wecom">企业微信群机器人</option>
                <option value="dingtalk">钉钉群机器人</option>
                <option value="feishu">飞书群机器人</option>
                <option value="generic">通用 JSON 接口</option>
              </select>
            </UiField>
            <div class="sm:col-span-2">
              <UiField label="群机器人 Webhook 地址" hint="留空则只记录到本地、不推送">
                <input
                  v-model="monitor.webhook"
                  class="fc-input"
                  placeholder="https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=…"
                />
              </UiField>
            </div>
          </div>
          <p class="mt-2 text-[11.5px] text-amber-600">
            提示：Webhook 会随前端一起下发，相当于公开地址；仅用于内部告警，请勿填入含敏感权限的接口。
          </p>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import {
  Activity,
  Award,
  BookOpen,
  House,
  Phone,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
} from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import UiButton from '@/components/UiButton.vue'
import UiField from '@/components/UiField.vue'
import UiLoading from '@/components/UiLoading.vue'
import UiSheet from '@/components/UiSheet.vue'
import { listSettings, saveSetting } from '@/api/settings'
import { scoreCountsByProject } from '@/api/scores'
import { CUBE_PROJECTS } from '@/lib/dict'
import {
  ensureProjectsLoaded,
  saveProjects,
  nextProjectValue,
  cloneDefaultProjects,
} from '@/lib/projects'
import { ensureRanksLoaded, saveRanks, DEFAULT_RANKS } from '@/lib/ranks'
import { loadMonitorConfig } from '@/lib/monitor'
import { recordAudit } from '@/lib/audit'
import { useToastStore } from '@/stores/toast'

const toast = useToastStore()

const loading = ref(true)
const savingAll = ref(false)
const savingKey = ref('')

const brand = reactive({ name: '', full_name: '', slogan: '', logo_url: '' })
const contact = reactive({ phone: '', wechat: '', email: '', address: '', hours: '' })
const hero = reactive({ title: '', subtitle: '', primary_cta: '', secondary_cta: '' })
const about = reactive({ title: '', content: '' })
const highlights = ref([])
const baseline = reactive({ students: 0, coaches: 0, lessons: 0, years: 0 })
const ranks = reactive({})
const monitor = reactive({ enabled: true, webhook: '', format: 'wecom' })

/* ---------- 魔方项目 / 段位编辑状态 ---------- */
const localProjects = ref([]) // 本地编辑副本，点「保存本节」才真正落盘
const savingRanks = ref(false)
const projectEditorOpen = ref(false)
const newProject = reactive({ label: '', short: '', color: '#93BC37' })
const confirmOpen = ref(false)
const confirmState = ref({ kind: '', project: null, tierIndex: -1, tierName: '' })
const scoreCounts = ref({}) // 各项目已有成绩条数，删除确认时提示影响面

const confirmTitle = computed(() =>
  confirmState.value.kind === 'project'
    ? `删除项目「${confirmState.value.project?.label || ''}」？`
    : `删除段位「${confirmState.value.tierName || '未命名'}」？`,
)
const confirmDesc = computed(() =>
  confirmState.value.kind === 'project'
    ? '项目将从全站下拉、统计与学员档案中移除（已有成绩记录不会被删除）'
    : '该段位将从该项目的段位体系中移除，学员段位评定会随之调整',
)
const confirmWarning = computed(() => {
  if (confirmState.value.kind !== 'project') {
    return '段位删除后，已达成的学员将按剩余段位重新评定。请确认不再需要这个段位。'
  }
  const pv = confirmState.value.project?.value
  const scoreCount = scoreCounts.value[pv] || 0
  const tierCount = ranks[pv]?.length || 0
  const scoreHint = scoreCount
    ? `⚠️ 该项目下已有 ${scoreCount} 条成绩记录 —— 这些记录不会被删除，但删除项目后将无法在界面上查看/录入，只能在数据库里看到。`
    : '该项目下暂无成绩记录。'
  return `删除「${confirmState.value.project?.label || ''}」后，该项目下的 ${tierCount} 个段位配置会一并移除。${scoreHint} 此操作不可撤销，请在点击「保存本节」前确认。`
})

function buildLocalRanks(src) {
  // 先清掉旧键，避免删除项目后残留幽灵段位
  for (const k of Object.keys(ranks)) delete ranks[k]
  for (const p of localProjects.value) {
    ranks[p.value] = (src[p.value] || []).map((t) => ({ ...t, key: t.key || `r${Math.random().toString(36).slice(2, 8)}` }))
  }
}

function buildLocalProjects() {
  localProjects.value = CUBE_PROJECTS.map((p) => ({ ...p }))
}

async function load() {
  loading.value = true
  try {
    const { map } = await listSettings()
    Object.assign(brand, map['site.brand'] || {})
    Object.assign(contact, map['site.contact'] || {})
    Object.assign(hero, map['home.hero'] || {})
    Object.assign(about, map['home.about'] || {})
    highlights.value = map['home.highlights']?.items || []
    Object.assign(baseline, map['stats.baseline'] || {})
    Object.assign(monitor, map['monitor.config'] || {})
    await ensureProjectsLoaded()
    buildLocalProjects()
    buildLocalRanks(await ensureRanksLoaded())
    // 成绩条数仅用于删除确认提示，加载失败不影响配置页正常使用
    scoreCountsByProject().then((c) => (scoreCounts.value = c)).catch(() => {})
  } catch (err) {
    toast.error(err.message)
  } finally {
    loading.value = false
  }
}

function addTier(project) {
  if (!ranks[project]) ranks[project] = []
  const used = new Set(ranks[project].map((t) => t.key))
  let n = 1
  while (used.has(`r${n}`)) n++
  ranks[project].push({ key: `r${n}`, label: '', max: 0, color: '#93BC37' })
}

function resetRanks() {
  localProjects.value = cloneDefaultProjects()
  buildLocalRanks(DEFAULT_RANKS)
  toast.success('已恢复系统默认项目与段位，点击「保存本节」生效')
}

/* ---------- 项目新增 / 删除 ---------- */
function openProjectEditor() {
  Object.assign(newProject, { label: '', short: '', color: '#93BC37' })
  projectEditorOpen.value = true
}

function confirmAddProject() {
  const label = String(newProject.label || '').trim()
  if (!label) {
    toast.error('请填写项目名称')
    return
  }
  const value = nextProjectValue(localProjects.value)
  localProjects.value.push({ value, label, short: String(newProject.short || '').trim() || label.slice(0, 6), color: newProject.color })
  ranks[value] = []
  projectEditorOpen.value = false
  toast.success(`已添加「${label}」，点击「保存本节」生效`)
}

function askDelete(kind, project, tierIndex = -1) {
  const tierName = kind === 'tier' ? ranks[project.value]?.[tierIndex]?.label || '' : ''
  confirmState.value = { kind, project, tierIndex, tierName }
  confirmOpen.value = true
}

function closeConfirm() {
  confirmOpen.value = false
  confirmState.value = { kind: '', project: null, tierIndex: -1, tierName: '' }
}

function doDelete() {
  const { kind, project, tierIndex } = confirmState.value
  if (!project) return closeConfirm()
  if (kind === 'project') {
    localProjects.value = localProjects.value.filter((p) => p.value !== project.value)
    delete ranks[project.value]
    toast.success(`已删除「${project.label}」，点击「保存本节」生效`)
  } else if (kind === 'tier' && ranks[project.value]) {
    ranks[project.value].splice(tierIndex, 1)
    toast.success('段位已删除，点击「保存本节」生效')
  }
  closeConfirm()
}

async function saveRanksSection() {
  savingRanks.value = true
  try {
    await saveProjects(localProjects.value.map(({ value, label, short, color }) => ({ value, label, short, color })))
    await saveRanks(JSON.parse(JSON.stringify(ranks)))
    recordAudit({ action: 'settings', targetType: 'settings', targetId: 'cube.ranks', summary: '保存魔方项目与段位体系' })
    toast.success('项目与段位体系已保存，全站已生效')
  } catch (err) {
    toast.error(err.message)
  } finally {
    savingRanks.value = false
  }
}

function addHighlight() {
  highlights.value.push({ title: '', desc: '', color: '#3366ff' })
}

async function saveOne(key) {
  savingKey.value = key
  try {
    await saveSetting(key, buildValue(key))
    if (key === 'monitor.config') await loadMonitorConfig()
    recordAudit({ action: 'settings', targetType: 'settings', targetId: key, summary: `保存站点配置「${key}」` })
    toast.success('已保存')
  } catch (err) {
    toast.error(err.message)
  } finally {
    savingKey.value = ''
  }
}

async function saveAll() {
  savingAll.value = true
  const keys = ['site.brand', 'site.contact', 'home.hero', 'home.about', 'home.highlights', 'stats.baseline', 'cube.ranks', 'monitor.config']
  try {
    await Promise.all(keys.map((key) => saveSetting(key, buildValue(key))))
    await Promise.all([ensureRanksLoaded(), loadMonitorConfig()])
    recordAudit({ action: 'settings', targetType: 'settings', summary: '保存全部站点配置' })
    toast.success('站点配置已全部保存')
  } catch (err) {
    toast.error(err.message)
  } finally {
    savingAll.value = false
  }
}

function buildValue(key) {
  switch (key) {
    case 'site.brand':
      return { ...brand }
    case 'site.contact':
      return { ...contact }
    case 'home.hero':
      return { ...hero }
    case 'home.about':
      return { ...about }
    case 'home.highlights':
      return { items: highlights.value.filter((i) => i.title.trim()) }
    case 'stats.baseline':
      return {
        students: Number(baseline.students) || 0,
        coaches: Number(baseline.coaches) || 0,
        lessons: Number(baseline.lessons) || 0,
        years: Number(baseline.years) || 0,
      }
    case 'cube.ranks':
      return JSON.parse(JSON.stringify(ranks))
    case 'monitor.config':
      return {
        enabled: monitor.enabled !== false,
        webhook: monitor.webhook?.trim() || '',
        format: monitor.format || 'wecom',
      }
    default:
      return {}
  }
}

onMounted(load)
</script>
