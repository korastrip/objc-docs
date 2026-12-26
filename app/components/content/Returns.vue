<script setup lang="ts">
defineProps<{ type?: string }>()
</script>

<template>
  <div class="returns">
    <div class="head">
      <span class="label">Retourne</span>
      <code v-if="type" class="type">{{ type }}</code>
    </div>
    <div class="desc"><slot mdc-unwrap="p" /></div>
  </div>
</template>

<style scoped>
.returns {
  margin: 4px 0 20px;
  padding: 12px 16px;
  border-radius: var(--radius);
  background: var(--bg-subtle);
  box-shadow: inset 0 0 0 1px var(--border);
  font-size: 15px;
  line-height: 26px;
}

.head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}

.label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.desc :deep(p) {
  margin: 0;
}
</style>
