<script setup lang="ts">
defineProps<{ title: string; to?: string }>()
</script>

<template>
  <NuxtLink :to="to" class="card">
    <span class="card-title">{{ title }}</span>
    <span class="card-desc"><slot mdc-unwrap="p" /></span>
    <AppIcon name="arrow-right" :size="14" class="card-arrow" />
  </NuxtLink>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 18px 20px;
  border-radius: 12px;
  background: var(--bg);
  box-shadow: var(--shadow-card);
  text-decoration: none;
  transition: background 0.15s, box-shadow 0.15s;
}

.card:hover {
  background: var(--bg-subtle);
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-strong);
  line-height: 22px;
  padding-right: 20px;
}

.card-desc {
  font-size: 14px;
  line-height: 21px;
  color: var(--text-muted);
}

.card-arrow {
  position: absolute;
  top: 21px;
  right: 16px;
  color: var(--text-faint);
  transition: transform 0.15s, color 0.15s;
}

.card:hover .card-arrow {
  transform: translateX(2px);
  color: var(--text-strong);
}
</style>
