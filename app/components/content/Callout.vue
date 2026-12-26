<script setup lang="ts">
const props = withDefaults(defineProps<{ type?: 'info' | 'warning' | 'tip'; title?: string }>(), { type: 'info' })
const labels = { info: 'Info', warning: 'Attention', tip: 'Astuce' }
</script>

<template>
  <div class="callout" :class="props.type" role="note">
    <AppIcon class="icon" :name="props.type" :size="16" />
    <div class="body">
      <p class="title">{{ props.title || labels[props.type] }}</p>
      <div class="desc"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.callout {
  --c: var(--info);
  display: flex;
  gap: 12px;
  margin: 0 0 24px;
  padding: 14px 16px;
  border-radius: var(--radius);
  background: color-mix(in srgb, var(--c) 7%, var(--bg));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 22%, transparent);
}

.callout.warning {
  --c: var(--warning);
}

.callout.tip {
  --c: var(--tip);
}

.icon {
  flex-shrink: 0;
  margin-top: 4px;
  color: var(--c);
}

.body {
  min-width: 0;
}

.title {
  margin: 0 0 2px;
  color: var(--text-strong);
  font-size: 15px;
  font-weight: 600;
  line-height: 24px;
}

.desc {
  font-size: 15px;
  line-height: 26px;
}

.desc :deep(> :last-child) {
  margin-bottom: 0;
}

.desc :deep(code) {
  background: color-mix(in srgb, var(--c) 6%, var(--bg));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--c) 20%, transparent);
}
</style>
