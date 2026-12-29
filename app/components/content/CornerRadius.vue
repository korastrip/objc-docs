<script setup lang="ts">
const id = useId()
const width = ref<number | string>(120)
const height = ref<number | string>(32)
const selected = ref('medium')
const copied = ref(false)

const size = computed(() => {
  const w = Number(width.value)
  const h = Number(height.value)
  return w > 0 && h > 0 && Number.isFinite(w) && Number.isFinite(h) ? { w, h } : null
})

const options = computed(() => {
  if (!size.value) return []
  const { w, h } = size.value
  const max = Math.min(w, h) / 2
  const scale = Math.min(1, 112 / w, 72 / h)
  const at = (ratio: number) => Math.min(max, Math.round(max * 2 * ratio))
  return [
    { key: 'none', label: 'Aucun', radius: 0 },
    { key: 'light', label: 'Léger', radius: at(0.15) },
    { key: 'medium', label: 'Moyen', radius: at(0.25) },
    { key: 'strong', label: 'Marqué', radius: at(0.35) },
    { key: 'full', label: w === h ? 'Cercle' : 'Capsule', radius: max },
  ].map((o) => ({
    ...o,
    style: { width: `${w * scale}px`, height: `${h * scale}px`, borderRadius: `${o.radius * scale}px` },
  }))
})

const code = computed(() => {
  const option = options.value.find((o) => o.key === selected.value)
  return option ? `view.wantsLayer = YES;\nview.layer.cornerRadius = ${option.radius};` : ''
})

async function copy() {
  await navigator.clipboard.writeText(code.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div class="radius">
    <div class="fields">
      <label :for="`${id}-w`">Largeur</label>
      <input :id="`${id}-w`" v-model="width" type="number" min="1" class="number" :aria-invalid="!size" :aria-describedby="size ? undefined : `${id}-error`" />
      <label :for="`${id}-h`">Hauteur</label>
      <input :id="`${id}-h`" v-model="height" type="number" min="1" class="number" :aria-invalid="!size" :aria-describedby="size ? undefined : `${id}-error`" />
    </div>
    <template v-if="size">
      <fieldset class="options">
        <legend class="sr-only">Type d'arrondi</legend>
        <label v-for="o in options" :key="o.key" class="option">
          <input v-model="selected" type="radio" :name="`${id}-radius`" :value="o.key" class="sr-only" />
          <span class="preview" aria-hidden="true"><span class="shape" :style="o.style" /></span>
          <span class="name">{{ o.label }}</span>
          <span class="value">{{ o.radius }}</span>
        </label>
      </fieldset>
      <div class="result">
        <pre><code>{{ code }}</code></pre>
        <button type="button" class="copy" :aria-label="copied ? 'Copié' : 'Copier le code'" @click="copy">
          <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
        </button>
      </div>
    </template>
    <p v-else :id="`${id}-error`" class="error">Il faut une largeur et une hauteur supérieures à 0.</p>
  </div>
</template>

<style scoped>
.radius {
  margin: 0 0 24px;
  border-radius: 12px;
  background: var(--code-bg);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.fields {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-subtle);
}

.fields label {
  font-size: 13px;
  color: var(--text-muted);
}

.number {
  width: 80px;
  height: 30px;
  margin-right: 12px;
  padding: 0 10px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: var(--bg);
  font: inherit;
  font-size: 13px;
  color: var(--text-strong);
}

.number[aria-invalid='true'] {
  border-color: var(--warning);
}

.options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
  gap: 8px;
  min-width: 0;
  margin: 0;
  padding: 8px;
  border: 0;
  border-bottom: 1px solid var(--border);
}

.option {
  position: relative;
  display: grid;
  justify-items: center;
  padding: 8px;
  border-radius: 8px;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
}

.option:hover {
  background: var(--bg-hover);
}

.option:has(:checked) {
  background: var(--bg-active);
}

.option:has(:focus-visible) {
  outline: 2px solid var(--accent);
}

.preview {
  display: grid;
  place-items: center;
  height: 80px;
}

.shape {
  background: var(--text-muted);
}

.option:has(:checked) .shape {
  background: var(--accent);
}

.name {
  font-weight: 500;
  color: var(--text-strong);
}

.value {
  color: var(--text-muted);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.result {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 8px 8px 16px;
}

.radius pre {
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: 4px 0;
  overflow-x: auto;
  background: none;
  box-shadow: none;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 22px;
  color: var(--text-strong);
}

.radius pre code {
  padding: 0;
  background: none;
  box-shadow: none;
  font: inherit;
}

.copy {
  display: inline-grid;
  flex-shrink: 0;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--text-faint);
  cursor: pointer;
}

.copy:hover {
  background: var(--bg-hover);
  color: var(--text-strong);
}

.error {
  margin: 0;
  padding: 12px 16px;
  font-size: 14px;
  color: var(--text-muted);
}
</style>
