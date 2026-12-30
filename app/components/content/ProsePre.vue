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
  bash: 'Terminal',
  sh: 'Terminal',
  sql: 'SQL',
  xml: 'XML',
  json: 'JSON',
  yaml: 'YAML',
  makefile: 'Makefile',
}

const kinds: Record<string, string> = {
  decl: 'Déclaration',
  forme: 'Forme générale',
  faux: 'À ne pas faire',
}

const kind = computed(() => (props.meta ?? '').split(/\s+/).find((word) => word in kinds) ?? 'exemple')
const readOnly = computed(() => kind.value === 'decl' || kind.value === 'forme')
const label = computed(() => {
  if (kind.value !== 'exemple') return kinds[kind.value]
  if (props.language === 'text') return 'Résultat'
  if (props.language === 'objc' || props.language === 'c') return 'Exemple'
  return props.language ? names[props.language] ?? props.language : ''
})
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
  <div v-if="readOnly" class="reading">
    <p class="reading-label">
      {{ label }}
      <span v-if="filename" class="file">{{ filename }}</span>
    </p>
    <pre ref="preEl" class="wrapped" :class="props.class" :style="props.style"><slot /></pre>
  </div>
  <div v-else class="codeblock">
    <div class="bar">
      <span class="label">
        {{ label }}
        <span v-if="filename" class="file"><AppIcon name="file" :size="13" />{{ filename }}</span>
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
        <button v-if="kind !== 'faux'" class="tool" :aria-label="copied ? 'Copié' : 'Copier le code'" :title="copied ? 'Copié' : 'Copier le code'" @click="copy">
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

.label,
.reading-label {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-strong);
}

.file {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 400;
  color: var(--text-muted);
}

.prose .reading {
  margin: 0 0 24px;
  padding-left: 16px;
  border-left: 2px solid var(--border-strong);
}

.prose .reading .reading-label {
  margin: 0;
  font-weight: 400;
  line-height: 22px;
  color: var(--text-muted);
}

.prose .reading pre {
  padding: 4px 0 0;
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
