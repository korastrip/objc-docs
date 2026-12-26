<script setup lang="ts">
const props = defineProps<{ command: string }>()
const copied = ref(false)
async function copy() {
  await navigator.clipboard.writeText(props.command)
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div class="pill">
    <span class="prompt">$</span>
    <code>{{ command }}</code>
    <button class="icon-btn" :aria-label="copied ? 'Copié' : 'Copier la commande'" @click="copy">
      <AppIcon :name="copied ? 'check' : 'copy'" :size="15" />
    </button>
  </div>
</template>

<style scoped>
.pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  max-width: 100%;
  padding: 6px 6px 6px 16px;
  border-radius: 999px;
  background: var(--bg-subtle);
  box-shadow: inset 0 0 0 1px var(--border);
}

.prompt {
  font-family: var(--font-mono);
  color: var(--text-faint);
  font-size: 13px;
}

code {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-strong);
  white-space: nowrap;
  overflow-x: auto;
  scrollbar-width: none;
}
</style>
