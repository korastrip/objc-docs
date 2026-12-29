<script setup lang="ts">
const { data: navigation } = await useDocsNavigation()
const route = useRoute()
const root = ref<HTMLElement>()
const theme = useTheme()
const closed = useState<Record<string, boolean>>('nav-closed', () => ({}))

const topLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/mcp', label: 'MCP' },
]

const sections = [...DOC_SECTIONS].sort((a, b) => Number(b.key === 'outils') - Number(a.key === 'outils'))

const chapters = computed(() =>
  sections.map((section) => ({
    section,
    items: navigation.value?.find((n) => n.path === section.path)?.children ?? [],
  })),
)

function revealActive() {
  const el = root.value?.querySelector<HTMLElement>('.link.active')
  if (!el || !root.value) return
  const box = root.value.getBoundingClientRect()
  const r = el.getBoundingClientRect()
  if (r.top < box.top + 40 || r.bottom > box.bottom - 40) el.scrollIntoView({ block: 'center' })
}

watch(
  () => route.path,
  (path) => {
    const section = sectionFromPath(path)
    if (section) closed.value[`chapter:${section.path}`] = false
  },
  { immediate: true },
)

onMounted(() => nextTick(revealActive))
watch(() => route.path, () => nextTick(revealActive))
</script>

<template>
  <aside ref="root" class="sidebar">
    <nav aria-label="Documentation">
      <ul class="top">
        <li v-for="l in topLinks" :key="l.to">
          <NuxtLink
            :to="l.to"
            class="top-link"
            :class="{ active: route.path === l.to }"
            :aria-current="route.path === l.to ? 'page' : undefined"
          >
            {{ l.label }}
          </NuxtLink>
        </li>
        <li class="theme-row">
          <button class="top-link theme" role="switch" :aria-checked="theme.isDark.value" @click="theme.toggle">
            Thème sombre
            <span class="switch" aria-hidden="true" />
          </button>
        </li>
      </ul>
      <section v-for="{ section, items } in chapters" :key="section.key" class="chapter">
        <h2 class="chapter-heading">
          <button
            class="chapter-title"
            :aria-expanded="!closed[`chapter:${section.path}`]"
            :aria-controls="`chapter-${section.key}`"
            @click="closed[`chapter:${section.path}`] = !closed[`chapter:${section.path}`]"
          >
            {{ section.title }}
            <AppIcon name="chevron-down" :size="14" class="chevron" />
          </button>
        </h2>
        <div
          :id="`chapter-${section.key}`"
          class="chapter-body"
          :class="{ closed: closed[`chapter:${section.path}`] }"
          :inert="closed[`chapter:${section.path}`] || undefined"
        >
          <div class="chapter-inner">
            <SidebarItems :items="items" :section-path="section.path" />
          </div>
        </div>
      </section>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: var(--header-h);
  bottom: 0;
  left: 0;
  width: var(--sidebar-w);
  overflow-y: auto;
  padding: 20px 12px 40px;
  border-right: 1px solid var(--border);
  background: var(--bg);
  z-index: 35;
  scrollbar-width: thin;
}

.top {
  list-style: none;
  margin: 0 0 24px;
  padding: 0;
}

.top > li + li {
  margin-top: 2px;
}

.top-link {
  display: flex;
  align-items: center;
  min-height: 34px;
  padding: 6px 12px;
  border-radius: 8px;
  color: var(--text-muted);
  font-size: 14px;
  line-height: 20px;
  text-decoration: none;
  transition: background 0.12s, color 0.12s;
}

.top-link:hover {
  background: var(--bg-hover);
  color: var(--text-strong);
}

.top-link.active {
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 500;
}

.theme-row {
  display: none;
}

.theme {
  justify-content: space-between;
  width: 100%;
  border: 0;
  background: transparent;
  font: inherit;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}

.switch {
  position: relative;
  flex-shrink: 0;
  width: 32px;
  height: 20px;
  border-radius: 999px;
  background: var(--border-strong);
  transition: background 0.2s;
}

.switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.theme[aria-checked='true'] .switch {
  background: var(--text-strong);
}

.theme[aria-checked='true'] .switch::after {
  transform: translateX(12px);
  background: var(--bg);
}

.chapter + .chapter {
  margin-top: 16px;
}

.chapter-heading {
  margin: 0 0 4px;
  font: inherit;
}

.chapter-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 32px;
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--text-strong);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  text-align: left;
  cursor: pointer;
  transition: background 0.12s;
}

.chapter-title:hover {
  background: var(--bg-hover);
}

.chevron {
  color: var(--text-faint);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.chapter-title[aria-expanded='false'] .chevron {
  transform: rotate(-90deg);
}

.chapter-body {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.chapter-body.closed {
  grid-template-rows: 0fr;
}

.chapter-inner {
  min-height: 0;
  overflow: hidden;
}

@media (min-width: 901px) {
  .sidebar {
    transition:
      transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0.25s;
  }

  :global(html.sidebar-closed .sidebar) {
    transform: translateX(-100%);
    visibility: hidden;
  }
}

@media (max-width: 900px) {
  .theme-row {
    display: block;
  }

  .sidebar {
    width: min(var(--sidebar-w), 85vw);
    transform: translateX(-100%);
    transition: transform 0.2s ease;
  }

  .sidebar.open {
    transform: none;
    box-shadow: var(--shadow-pop);
  }
}
</style>
