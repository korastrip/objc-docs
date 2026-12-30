<script setup lang="ts">
const id = useId()
const hex = ref('#2E7D32')

const digits = computed(() => hexDigits(hex.value))

const code = computed(() => {
  if (!digits.value) return ''
  const { red, green, blue, alpha } = colorComponents(digits.value)
  return objcMessage('[NSColor color', [
    ['WithSRGBRed', `${red}`],
    ['green', `${green}`],
    ['blue', `${blue}`],
    ['alpha', `${alpha}`],
  ])
})

const picker = computed({
  get: () => `#${(digits.value ?? '000000').slice(0, 6).toLowerCase()}`,
  set: (value: string) => (hex.value = value.toUpperCase() + (digits.value?.slice(6).toUpperCase() ?? '')),
})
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
    <ToolCode v-if="digits" :code="code" />
    <p v-else :id="`${id}-error`" class="error">Il faut 3, 6 ou 8 chiffres hexadécimaux, par exemple #2E7D32.</p>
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

.error {
  margin: 0;
  padding: 12px 16px;
  font-size: 14px;
  color: var(--text-muted);
}
</style>
