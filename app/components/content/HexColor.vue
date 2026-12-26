<script setup lang="ts">
const id = useId()
const hex = ref('#39C5BB')
const copied = ref(false)

const digits = computed(() => {
  const raw = hex.value.trim().replace(/^(#|0x)/i, '')
  if (!/^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(raw)) return null
  return raw.length === 3 ? [...raw].map((c) => c + c).join('') : raw
})

const code = computed(() => {
  if (!digits.value) return ''
  const [r, g, b, a = 1] = digits.value.match(/../g)!.map((pair) => Math.round((parseInt(pair, 16) / 255) * 1000) / 1000)
  const alpha = digits.value.length === 8 ? a : 1
  return [`[NSColor colorWithSRGBRed:${r}`, `${'green'.padStart(25)}:${g}`, `${'blue'.padStart(25)}:${b}`, `${'alpha'.padStart(25)}:${alpha}];`].join('\n')
})

const picker = computed({
  get: () => `#${(digits.value ?? '000000').slice(0, 6).toLowerCase()}`,
  set: (value: string) => (hex.value = value.toUpperCase() + (digits.value?.slice(6).toUpperCase() ?? '')),
})

async function copy() {
  await navigator.clipboard.writeText(code.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div class="hexcolor">
    <div class="fields">
      <label :for="`${id}-hex`">Hex</label>
      <input v-model="picker" type="color" class="picker" aria-label="Choisir une couleur" />
      <input
        :id="`${id}-hex`"
        v-model="hex"
        type="text"
        class="text"
        spellcheck="false"
        autocomplete="off"
        :aria-invalid="!digits"
        :aria-describedby="digits ? undefined : `${id}-error`"
      />
    </div>
    <div v-if="digits" class="result">
      <pre><code>{{ code }}</code></pre>
      <button type="button" class="copy" :aria-label="copied ? 'Copié' : 'Copier le code'" @click="copy">
        <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
      </button>
    </div>
    <p v-else :id="`${id}-error`" class="error">Il faut 3, 6 ou 8 chiffres hexadécimaux, par exemple #39C5BB.</p>
  </div>
</template>

<style scoped>
.hexcolor {
  margin: 0 0 24px;
  border-radius: 12px;
  background: var(--code-bg);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.fields {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 16px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-subtle);
}

label {
  margin-right: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
}

.picker,
.text {
  height: 30px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: var(--bg);
}

.picker {
  width: 40px;
  padding: 3px;
  cursor: pointer;
}

.picker::-webkit-color-swatch-wrapper {
  padding: 0;
}

.picker::-webkit-color-swatch {
  border: 0;
  border-radius: 4px;
}

.text {
  width: 130px;
  padding: 0 10px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-strong);
}

.text[aria-invalid='true'] {
  border-color: var(--warning);
}

.result {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 8px 8px 16px;
}

.hexcolor pre {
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

.hexcolor pre code {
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
