<script setup lang="ts">
const props = defineProps<{ code: string; label?: string }>()
const copied = ref(false)

async function copy() {
  await navigator.clipboard.writeText(props.code)
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div class="tool-code">
    <div class="content">
      <p v-if="label" class="label">{{ label }}</p>
      <pre tabindex="0"><code>{{ code }}</code></pre>
    </div>
    <button type="button" class="copy" :aria-label="copied ? 'Copié' : label ? `Copier : ${label}` : 'Copier le code'" @click="copy">
      <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
    </button>
  </div>
</template>

<style scoped>
.tool-code {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 8px 8px 16px;
}

.tool-code + .tool-code {
  border-top: 1px solid var(--border);
}

.content {
  flex: 1;
  min-width: 0;
}

.prose .label {
  margin: 0;
  padding-top: 4px;
  font-size: 13px;
  font-weight: 500;
  line-height: 22px;
  color: var(--text-strong);
}

.prose .tool-code pre {
  margin: 0;
  padding: 4px 0;
  overflow-x: auto;
  color: var(--text-strong);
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
</style>
