<script setup lang="ts">
const route = useRoute()
const mobileNav = ref(false)
watch(() => route.path, () => (mobileNav.value = false))
</script>

<template>
  <div class="shell">
    <AppHeader @toggle-nav="mobileNav = !mobileNav" :nav-open="mobileNav" />
    <AppSidebar :class="{ open: mobileNav }" />
    <div v-if="mobileNav" class="scrim" @click="mobileNav = false" />
    <main class="main">
      <slot />
    </main>
    <SearchModal />
  </div>
</template>

<style scoped>
.main {
  margin-left: var(--sidebar-current);
  transition: margin-left 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  min-height: calc(100vh - var(--header-h));
}

.scrim {
  display: none;
}

@media (max-width: 900px) {
  .main {
    margin-left: 0;
  }

  .scrim {
    display: block;
    position: fixed;
    inset: var(--header-h) 0 0;
    background: var(--backdrop);
    backdrop-filter: blur(2px);
    z-index: 30;
  }
}
</style>
