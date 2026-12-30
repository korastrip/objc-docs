<script setup lang="ts">
import { flattenNavigation } from '#shared/nav-groups.mjs'

const route = useRoute()
const path = computed(() => route.path.replace(/\/$/, '') || '/')

const { data: page } = await useAsyncData(`page-${path.value}`, () => queryCollection('docs').path(path.value).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })
}

onMounted(() => recordVisit(path.value))

const { data: navigation } = await useDocsNavigation()
const surround = computed(() => {
  const pages = flattenNavigation(navigation.value ?? [])
  const i = pages.findIndex((p) => p.path === path.value)
  return i < 0 ? [] : [pages[i - 1], pages[i + 1]]
})
const section = computed(() => sectionFromPath(path.value))

const crumbs = computed(() => {
  const out: { title: string; path: string; page?: boolean }[] = []
  const walk = (items: any[] | undefined, trail: any[]): boolean => {
    for (const item of items ?? []) {
      if (item.path === path.value && !item.children) {
        out.push(...trail)
        return true
      }
      if (item.children && walk(item.children, [...trail, item])) return true
    }
    return false
  }
  walk(navigation.value, [])
  return out
    .filter((c, i, arr) => arr.findIndex((x) => x.path === c.path) === i)
    .map((c) => (c.path === section.value?.path ? { ...c, title: section.value.title } : c))
})

const copied = ref(false)
async function copyMarkdown() {
  if (!page.value) return
  const body = page.value.rawbody.replace(/^---[\s\S]*?---\n?/, '')
  const text = `# ${page.value.title}\n\n${page.value.description ? page.value.description + '\n\n' : ''}${body}`
  await navigator.clipboard.writeText(text)
  copied.value = true
  setTimeout(() => (copied.value = false), 1600)
}

useSeoMeta({
  title: () => page.value?.title,
  description: () => page.value?.description,
})
</script>

<template>
  <div v-if="page" class="doc">
    <article class="content">
      <nav class="crumbs" aria-label="Fil d'Ariane">
        <template v-for="(c, i) in crumbs" :key="c.path">
          <NuxtLink v-if="c.page !== false" :to="c.path">{{ c.title }}</NuxtLink>
          <span v-else>{{ c.title }}</span>
          <span v-if="i < crumbs.length - 1" class="slash">/</span>
        </template>
      </nav>

      <h1 class="title">{{ page.title }}</h1>
      <p v-if="page.description" class="lead">{{ page.description }}</p>

      <div class="actions">
        <button class="btn" @click="copyMarkdown">
          <AppIcon :name="copied ? 'check' : 'markdown'" :size="15" />
          {{ copied ? 'Copié' : 'Copier en Markdown' }}
        </button>
      </div>

      <ContentRenderer :value="page" class="prose" />

      <nav v-if="surround" class="pager" aria-label="Pages précédente et suivante">
        <NuxtLink v-if="surround[0]" :to="surround[0].path" class="pager-link prev">
          <span class="pager-dir"><AppIcon name="arrow-left" :size="13" /> Précédent</span>
          <span class="pager-title">{{ surround[0].title }}</span>
        </NuxtLink>
        <span v-else />
        <NuxtLink v-if="surround[1]" :to="surround[1].path" class="pager-link next">
          <span class="pager-dir">Suivant <AppIcon name="arrow-right" :size="13" /></span>
          <span class="pager-title">{{ surround[1].title }}</span>
        </NuxtLink>
      </nav>
    </article>

    <DocToc v-if="page.body?.toc?.links?.length" :key="path" :links="page.body.toc.links" :title="page.title" />
  </div>
</template>

<style scoped>
.doc {
  padding: 48px 40px 120px;
}

.content {
  min-width: 0;
  max-width: 760px;
  margin: 0 auto;
  overflow-wrap: break-word;
}

.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 20px;
  min-height: 20px;
}

.crumbs a {
  text-decoration: none;
}

.crumbs a:hover {
  color: var(--text-strong);
}

.slash {
  color: var(--text-faint);
}

.title {
  margin: 0;
  font-size: 34px;
  line-height: 40px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--text-strong);
}

.lead {
  margin: 12px 0 0;
  font-size: 17px;
  line-height: 28px;
  color: var(--text-muted);
}

.actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0 36px;
}

.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 64px;
  padding-top: 32px;
  border-top: 1px solid var(--border);
}

.pager-link {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  text-decoration: none;
  transition: background 0.15s;
}

.pager-link:hover {
  background: var(--bg-subtle);
}

.pager-link.next {
  text-align: right;
  align-items: flex-end;
}

.pager-dir {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-muted);
}

.pager-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-strong);
}

@media (max-width: 640px) {
  .doc {
    padding: 32px 20px 80px;
  }

  .title {
    font-size: 28px;
    line-height: 34px;
  }

  .pager {
    grid-template-columns: 1fr;
  }
}
</style>
