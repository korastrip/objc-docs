<script setup lang="ts">
useSeoMeta({ title: 'Accueil', description: 'Documentation Objective-C en français : langage, Foundation, AppKit, UIKit, sqlite3.' })

const popular = [
  { title: 'NSString', to: '/foundation/nsstring', desc: 'Toutes les méthodes, avec leur retour' },
  { title: 'NSLog', to: '/foundation/nslog', desc: 'Afficher et formater (%@, %d, %ld…)' },
  { title: 'Créer une classe', to: '/langage/classes/creer-une-classe', desc: '@interface, @implementation, instancier' },
  { title: 'Méthodes de classe', to: '/langage/classes/methodes-de-classe', desc: '+ ou - : la différence et quand' },
  { title: 'Protocols', to: '/langage/classes/protocols', desc: '@required, @optional, delegate' },
  { title: 'sqlite3', to: '/c/sqlite3', desc: 'Une base SQLite en C depuis l’ObjC' },
]
</script>

<template>
  <div class="home">
    <section class="hero">
      <MollyLogo class="hero-logo" />
      <h1>Documentation Objective-C</h1>
      <p>
        Le langage, Foundation, AppKit, UIKit et les bibliothèques C, avec pour chaque méthode sa signature,
        ses paramètres et ce qu'elle renvoie. Branche le <NuxtLink to="/mcp">serveur MCP</NuxtLink> pour que
        ton IA cherche dedans.
      </p>
      <CommandPill command="claude mcp add objc-docs -- node ~/IdeaProjects/objc-docs/mcp/server.mjs" />
    </section>

    <section class="grid">
      <NuxtLink v-for="s in DOC_SECTIONS" :key="s.key" :to="s.path" class="tile">
        <span class="tile-text">
          <span class="tile-title">{{ s.title }}</span>
          <span class="tile-desc">{{ s.description }}</span>
        </span>
        <AppIcon name="arrow-right" :size="16" class="tile-arrow" />
      </NuxtLink>
    </section>

    <section class="popular">
      <h2>Pages fréquentes</h2>
      <div class="list">
        <NuxtLink v-for="p in popular" :key="p.to" :to="p.to" class="row">
          <span class="row-title">{{ p.title }}</span>
          <span class="row-desc">{{ p.desc }}</span>
          <AppIcon name="arrow-right" :size="14" class="row-arrow" />
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  max-width: 1000px;
  margin: 0 auto;
  padding: 72px 32px 96px;
}

.hero {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 64px;
}

.hero-logo {
  display: block;
  width: 96px;
  height: auto;
  margin: 0 auto 32px;
  color: var(--text-strong);
}

h1 {
  margin: 0 0 16px;
  font-size: 36px;
  line-height: 44px;
  font-weight: 650;
  letter-spacing: -0.025em;
  color: var(--text-strong);
}

.hero p {
  margin: 0 0 28px;
  font-size: 17px;
  line-height: 28px;
}

.hero a {
  color: var(--text-strong);
  text-decoration: underline;
  text-decoration-color: var(--border-strong);
  text-underline-offset: 4px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.tile:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.tile {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border-radius: 14px;
  background: var(--bg);
  box-shadow: var(--shadow-card);
  text-decoration: none;
  transition: background 0.15s, transform 0.15s;
}

.tile:hover {
  background: var(--bg-subtle);
}

.tile-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.tile-arrow {
  flex-shrink: 0;
  color: var(--text-faint);
  transition: color 0.15s, transform 0.15s;
}

.tile:hover .tile-arrow {
  color: var(--text-strong);
  transform: translateX(2px);
}

.tile-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-strong);
}

.tile-desc {
  font-size: 14px;
  line-height: 21px;
  color: var(--text-muted);
}

.popular {
  margin-top: 64px;
}

h2 {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-strong);
  margin: 0 0 12px;
}

.list {
  border-radius: 14px;
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  text-decoration: none;
  border-top: 1px solid var(--border);
  transition: background 0.12s;
}

.row:first-child {
  border-top: 0;
}

.row:hover {
  background: var(--bg-subtle);
}

.row-title {
  width: 190px;
  flex-shrink: 0;
  font-weight: 500;
  color: var(--text-strong);
}

.row-desc {
  flex: 1;
  color: var(--text-muted);
  font-size: 14px;
}

.row-arrow {
  color: var(--text-faint);
}

@media (max-width: 700px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .home {
    padding: 48px 20px 80px;
  }

  h1 {
    font-size: 28px;
    line-height: 34px;
  }

  .row {
    flex-wrap: wrap;
    gap: 2px 16px;
  }

  .row-title {
    width: auto;
  }

  .row-desc {
    flex-basis: 100%;
    order: 3;
  }
}
</style>
