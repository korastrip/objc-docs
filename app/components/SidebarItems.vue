<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const props = defineProps<{ items: ContentNavigationItem[]; sectionPath: string; nested?: boolean }>()
const route = useRoute()
const closed = useState<Record<string, boolean>>('nav-closed', () => ({}))

function isGroup(item: ContentNavigationItem) {
  return !!item.children?.length
}

function isClosed(item: ContentNavigationItem) {
  return closed.value[item.path] ?? !!item.collapsed
}

function containsActive(item: ContentNavigationItem): boolean {
  return route.path === item.path || !!item.children?.some(containsActive)
}

watch(
  () => route.path,
  () => {
    for (const item of props.items) if (isGroup(item) && containsActive(item)) closed.value[item.path] = false
  },
  { immediate: true },
)

const listEl = ref<HTMLElement>()
const bar = reactive({ top: 0, height: 0, show: false, animate: false })

function placeBar() {
  if (!props.nested || !listEl.value) return
  const link = listEl.value.querySelector<HTMLElement>(':scope > li > a.link.active')
  if (!link || link.offsetParent === null) {
    bar.show = false
    bar.animate = false
    return
  }
  bar.animate = bar.show
  bar.top = link.offsetTop
  bar.height = link.offsetHeight
  bar.show = true
}

onMounted(placeBar)
watch(() => route.path, () => nextTick(placeBar))
watch(closed, () => nextTick(placeBar), { deep: true })

function label(item: ContentNavigationItem) {
  return item.path === props.sectionPath && !props.nested ? "Vue d'ensemble" : item.title
}
</script>

<template>
  <ul ref="listEl" class="list" :class="{ nested }">
    <li v-for="item in items" :key="item.path + (isGroup(item) ? '-g' : '')">
      <template v-if="isGroup(item)">
        <button class="group" :aria-expanded="!isClosed(item)" @click="closed[item.path] = !isClosed(item)">
          <span>{{ item.title }}</span>
          <AppIcon name="chevron-down" :size="14" class="chevron" />
        </button>
        <div class="collapse" :class="{ closed: isClosed(item) }" :inert="isClosed(item) || undefined">
          <div class="collapse-inner">
            <SidebarItems :items="item.children!" :section-path="sectionPath" nested />
          </div>
        </div>
      </template>
      <NuxtLink
        v-else
        :to="item.path"
        class="link"
        :class="{ active: route.path === item.path}"
        :aria-current="route.path === item.path ? 'page' : undefined"
      >
        {{ label(item) }}
      </NuxtLink>
    </li>
    <li
      v-if="nested"
      class="bar"
      :class="{ show: bar.show, animate: bar.animate }"
      :style="{ transform: `translateY(${bar.top}px)`, height: `${bar.height}px` }"
      aria-hidden="true"
    />
  </ul>
</template>

<style scoped>
.list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.list > li + li {
  margin-top: 2px;
}

.list.nested {
  position: relative;
  margin: 2px 0 8px 12px;
  padding-left: 8px;
  border-left: 1px solid var(--border);
}

.group,
.link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 34px;
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--text-muted);
  font-size: 14px;
  line-height: 20px;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.12s, color 0.12s;
}

.group {
  color: var(--text-strong);
  font-weight: 500;
}

.group svg {
  color: var(--text-faint);
}

.chevron {
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.group[aria-expanded='false'] .chevron {
  transform: rotate(-90deg);
}

.collapse {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.collapse.closed {
  grid-template-rows: 0fr;
}

.collapse-inner {
  min-height: 0;
  overflow: hidden;
}

.link:hover,
.group:hover {
  background: var(--bg-hover);
  color: var(--text-strong);
}

.nested .link {
  position: relative;
  border-radius: 8px;
  font-size: 14px;
  min-height: 32px;
  color: var(--text-muted);
}

.link.active {
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 500;
}

.bar {
  position: absolute;
  top: 0;
  left: -2px;
  width: 3px;
  margin: 0 !important;
  border-radius: 2px;
  background: var(--accent);
  opacity: 0;
  pointer-events: none;
}

.bar.show {
  opacity: 1;
}

.bar.animate {
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    height 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}
</style>
