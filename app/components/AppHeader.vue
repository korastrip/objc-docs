<script setup lang="ts">
defineProps<{ navOpen: boolean }>()
defineEmits<{ toggleNav: [] }>()
const { show } = useSearchState()
const { isDark, toggle } = useTheme()
const sidebar = useSidebar()
const isMac = ref(true)
onMounted(() => (isMac.value = /Mac|iPhone|iPad/.test(navigator.platform)))
</script>

<template>
  <header class="header">
    <div class="brand">
      <button class="icon-btn menu" :aria-expanded="navOpen" aria-label="Menu" @click="$emit('toggleNav')">
        <AppIcon :name="navOpen ? 'x' : 'menu'" :size="18" />
      </button>
      <NuxtLink to="/" class="logo" aria-label="Accueil">
        <MollyLogo class="logo-mark" />
      </NuxtLink>
      <button
        class="icon-btn collapse"
        :aria-label="sidebar.closed.value ? 'Afficher la barre latérale' : 'Masquer la barre latérale'"
        :aria-pressed="!sidebar.closed.value"
        @click="sidebar.toggle"
      >
        <AppIcon name="sidebar" :size="17" />
      </button>
    </div>

    <div class="center">
      <button class="search" @click="show">
        <AppIcon name="search" />
        <span class="search-label">Rechercher dans la doc</span>
        <span class="kbd">{{ isMac ? '⌘' : 'Ctrl ' }}K</span>
      </button>
    </div>

    <div class="right">
      <button class="icon-btn" :aria-label="isDark ? 'Passer en thème clair' : 'Passer en thème sombre'" @click="toggle">
        <AppIcon :name="isDark ? 'sun' : 'moon'" :size="17" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--header-h);
  display: flex;
  align-items: center;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: saturate(1.6) blur(12px);
  border-bottom: 1px solid var(--border);
}

.brand {
  width: var(--sidebar-w);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 24px;
  height: 100%;
  border-right: 1px solid var(--border);
}

.collapse {
  margin-left: auto;
  margin-right: -8px;
}

:global(html.sidebar-closed .brand) {
  width: auto;
  gap: 16px;
}

:global(html.sidebar-closed .collapse) {
  margin-left: 0;
}

.menu {
  display: none;
  margin-left: -8px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--text-strong);
}

.logo-mark {
  display: block;
  width: 24px;
  height: auto;
  color: var(--text-strong);
}

.center {
  position: absolute;
  top: 50%;
  left: calc(var(--sidebar-current) + (100% - var(--sidebar-current)) / 2);
  width: min(760px, 100% - var(--sidebar-current) - 80px);
  transform: translate(-50%, -50%);
  transition:
    left 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.search {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 36px;
  padding: 0 8px 0 12px;
  border: 0;
  border-radius: 8px;
  background: var(--bg);
  box-shadow: var(--shadow-card);
  color: var(--text-faint);
  font-size: 14px;
  cursor: pointer;
  transition: box-shadow 0.15s;
}

.search:hover {
  box-shadow: var(--shadow-card), 0 0 0 1px var(--border-strong);
}

.search-label {
  flex: 1;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.right {
  margin-left: auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 4px;
}

@media (max-width: 900px) {
  .brand {
    width: auto;
    border-right: 0;
    padding: 0 8px 0 16px;
  }

  .menu {
    display: inline-grid;
  }

  .collapse {
    display: none;
  }

  .center {
    position: static;
    flex: 1;
    display: flex;
    justify-content: flex-end;
    width: auto;
    min-width: 0;
    padding: 0 16px 0 8px;
    transform: none;
  }

  .search {
    min-width: 0;
    max-width: none;
  }

  .right {
    display: none;
  }
}

@media (max-width: 520px) {
  .search .kbd {
    display: none;
  }
}
</style>
