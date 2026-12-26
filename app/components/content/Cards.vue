<script setup lang="ts">
defineProps<{ single?: boolean }>()
</script>

<template>
  <div class="cards" :class="{ single }"><slot /></div>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 16px;
  margin: 8px 0 32px;
}

.cards.single {
  grid-template-columns: 1fr;
}
</style>
