<script setup lang="ts">
const props = defineProps<{
  code?: string
  language?: string | null
  filename?: string | null
  highlights?: number[]
  meta?: string | null
  class?: string | null
  style?: string | Record<string, string> | null
}>()

const names: Record<string, string> = {
  objc: 'Objective-C',
  'objective-c': 'Objective-C',
  c: 'C',
  bash: 'Terminal',
  sh: 'Terminal',
  sql: 'SQL',
  xml: 'XML',
  json: 'JSON',
  yaml: 'YAML',
}

const label = computed(() => props.filename || (props.language ? names[props.language] ?? props.language : ''))
const copied = ref(false)
const wrapped = ref(false)
const overflows = ref(false)
const preEl = ref<HTMLElement>()

onMounted(() => {
  const pre = preEl.value
  if (!pre) return
  const measure = () => {
    if (!wrapped.value) overflows.value = pre.scrollWidth > pre.clientWidth + 1
  }
  const observer = new ResizeObserver(measure)
  observer.observe(pre)
  measure()
  onBeforeUnmount(() => observer.disconnect())
})

async function copy() {
  await navigator.clipboard.writeText(props.code ?? '')
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div class="codeblock" :class="{ 'has-file': !!filename }">
    <div class="bar">
      <span class="file">
        <AppIcon v-if="filename" name="file" :size="13" />
        {{ label }}
      </span>
      <span class="tools">
        <button
          v-if="overflows || wrapped"
          class="tool"
          :aria-pressed="wrapped"
          :aria-label="wrapped ? 'Ne plus couper les lignes' : 'Couper les lignes longues'"
          :title="wrapped ? 'Ne plus couper les lignes' : 'Couper les lignes longues'"
          @click="wrapped = !wrapped"
        >
          <AppIcon name="wrap" :size="14" />
        </button>
        <button class="tool" :aria-label="copied ? 'Copié' : 'Copier le code'" :title="copied ? 'Copié' : 'Copier le code'" @click="copy">
          <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
        </button>
      </span>
    </div>
    <pre ref="preEl" :class="[props.class, { wrapped }]" :style="props.style"><slot /></pre>
  </div>
</template>

<style scoped>
.codeblock {
  position: relative;
  margin: 0 0 24px;
  border-radius: 12px;
  background: var(--code-bg);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 38px;
  padding: 0 8px 0 16px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-subtle);
}

.file {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
}

.tools {
  display: inline-flex;
  gap: 2px;
}

.tool {
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--text-faint);
  cursor: pointer;
  transition: background 0.12s, color 0.12s;
}

.tool:hover {
  background: var(--bg-hover);
  color: var(--text-strong);
}

.tool[aria-pressed='true'] {
  background: var(--bg-active);
  color: var(--text-strong);
}

pre.wrapped {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

pre.wrapped :deep(code) {
  min-width: 0;
}
</style>
