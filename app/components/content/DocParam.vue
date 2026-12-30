<script setup lang="ts">
defineProps<{ name: string; type?: string; optional?: boolean }>()
</script>

<template>
  <div class="param">
    <div class="head">
      <code class="name">{{ name }}</code>
      <span v-if="type" class="type">{{ type }}</span>
      <span v-if="optional" class="opt">optionnel</span>
    </div>
    <div class="desc"><slot mdc-unwrap="p" /></div>
  </div>
</template>

<style scoped>
.param {
  padding: 14px 0;
  border-top: 1px solid var(--border);
  font-size: 15px;
  line-height: 26px;
}

.param + :not(.param) {
  margin-top: 8px;
}

:not(.param) + .param {
  margin-top: 4px;
}

.head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}

.prose .head .name {
  font-weight: 600;
}

.type {
  min-width: 0;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-muted);
}

.opt {
  font-size: 12px;
  color: var(--text-faint);
}

.desc :deep(p) {
  margin: 0;
}
</style>
