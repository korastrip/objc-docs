<script setup lang="ts">
import { createSearch, runSearch, normalize } from '#shared/search-core.mjs'

type Result = ReturnType<typeof runSearch>[number]

const { open, show, hide } = useSearchState()
const query = ref('')
const results = ref<Result[]>([])
const selected = ref(0)
const input = ref<HTMLInputElement>()
const list = ref<HTMLElement>()
const loading = ref(false)
let engine: ReturnType<typeof createSearch> | null = null
let visits = new Map<string, number>()

const suggestions = [
  { label: 'NSString', to: '/foundation/nsstring' },
  { label: 'NSLog', to: '/foundation/nslog' },
  { label: 'Créer une classe', to: '/langage/classes/creer-une-classe' },
  { label: 'Protocols', to: '/langage/classes/protocols' },
  { label: 'sqlite3', to: '/c/sqlite3' },
]

async function ensureEngine() {
  if (engine) return
  loading.value = true
  try {
    const sections = await $fetch<any[]>('/search.json')
    engine = createSearch(sections)
  } finally {
    loading.value = false
  }
}

watch(open, async (isOpen) => {
  if (isOpen) {
    visits = readVisits()
    document.documentElement.style.overflow = 'hidden'
    await nextTick()
    input.value?.focus()
    input.value?.select()
    await ensureEngine()
    update()
  } else {
    document.documentElement.style.overflow = ''
  }
})

function update() {
  selected.value = 0
  results.value = engine ? runSearch(engine, query.value, { limit: 14, visits }) : []
}

watch(query, update)

function go(url: string) {
  hide()
  navigateTo(url)
}

function onKeydown(e: KeyboardEvent) {
  const count = results.value.length
  if (e.key === 'ArrowDown' && count) {
    e.preventDefault()
    selected.value = (selected.value + 1) % count
    scrollToSelected()
  } else if (e.key === 'ArrowUp' && count) {
    e.preventDefault()
    selected.value = (selected.value - 1 + count) % count
    scrollToSelected()
  } else if (e.key === 'Enter' && count) {
    e.preventDefault()
    go(results.value[selected.value]!.url)
  } else if (e.key === 'Escape') {
    hide()
  }
}

function scrollToSelected() {
  nextTick(() => list.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }))
}

function highlight(text: string, terms: string[]) {
  const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
  if (!text || !terms.length) return escape(text)
  const folded = normalize(text)
  const marks: [number, number][] = []
  for (const term of terms.filter((t) => t.length > 1)) {
    let i = folded.indexOf(term)
    while (i !== -1) {
      marks.push([i, i + term.length])
      i = folded.indexOf(term, i + term.length)
    }
  }
  marks.sort((a, b) => a[0] - b[0])
  let out = ''
  let pos = 0
  for (const [s, e] of marks) {
    if (s < pos) continue
    out += escape(text.slice(pos, s)) + '<mark>' + escape(text.slice(s, e)) + '</mark>'
    pos = e
  }
  return out + escape(text.slice(pos))
}

onMounted(() => {
  const onGlobalKey = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement
    const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      open.value ? hide() : show()
    } else if (e.key === '/' && !typing && !open.value) {
      e.preventDefault()
      show()
    }
  }
  window.addEventListener('keydown', onGlobalKey)
  onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKey))
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="overlay" @mousedown.self="hide">
        <div class="dialog" role="dialog" aria-modal="true" aria-label="Rechercher dans la documentation" @keydown="onKeydown">
          <div class="field">
            <AppIcon name="search" :size="17" />
            <input
              ref="input"
              v-model="query"
              type="search"
              placeholder="Rechercher une classe, une méthode, une fonction…"
              autocomplete="off"
              spellcheck="false"
              role="combobox"
              aria-expanded="true"
              aria-controls="search-results"
              :aria-activedescendant="results.length ? `search-r-${selected}` : undefined"
            />
            <button class="icon-btn close" aria-label="Fermer" @click="hide">
              <AppIcon name="x" :size="16" />
            </button>
          </div>

          <div class="body">
            <ul v-if="results.length" id="search-results" ref="list" class="results" role="listbox">
              <li
                v-for="(r, i) in results"
                :id="`search-r-${i}`"
                :key="r.id"
                role="option"
                :aria-selected="i === selected"
                class="result"
                @mousemove="selected = i"
                @click="go(r.url)"
              >
                <AppIcon :name="r.heading ? 'hash' : 'file'" :size="15" class="r-icon" />
                <div class="r-main">
                  <div class="r-title">
                    <span v-if="r.heading" class="r-page">{{ r.pageTitle }}</span>
                    <AppIcon v-if="r.heading" name="chevron-right" :size="12" class="r-sep" />
                    <span class="r-heading" v-html="highlight(r.heading || r.pageTitle, r.terms)" />
                  </div>
                  <div v-if="r.snippet" class="r-snippet" v-html="highlight(r.snippet, r.terms)" />
                </div>
                <span class="r-section">{{ r.section }}</span>
              </li>
            </ul>

            <div v-else-if="query.trim() && !loading" class="empty">
              Aucun résultat pour « {{ query }} ».
            </div>

            <div v-else class="suggest">
              <div class="suggest-label">Pages fréquentes</div>
              <div class="chips">
                <button v-for="s in suggestions" :key="s.to" class="chip" @click="go(s.to)">{{ s.label }}</button>
              </div>
            </div>
          </div>

          <div class="footer">
            <div class="hints">
              <span class="hint"><span class="keys"><kbd class="key">↑</kbd><kbd class="key">↓</kbd></span>naviguer</span>
              <span class="status" aria-live="polite">
                <template v-if="query.trim() && !loading">
                  {{ results.length }} résultat{{ results.length > 1 ? 's' : '' }}
                </template>
              </span>
            </div>
            <div class="hints">
              <span class="hint"><kbd class="key">↵</kbd>ouvrir</span>
              <span class="hint"><kbd class="key">esc</kbd>fermer</span>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 12vh 16px 16px;
  background: var(--backdrop);
  backdrop-filter: blur(6px);
}

.dialog {
  width: 100%;
  max-width: 640px;
  max-height: 72vh;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: var(--bg);
  box-shadow: var(--shadow-pop);
  overflow: hidden;
}

.field {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 10px 0 16px;
  height: 52px;
  flex-shrink: 0;
  border-bottom: 1px solid var(--border);
  color: var(--text-muted);
}

.field input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--text-strong);
  font: inherit;
  font-size: 15px;
}

.field input::placeholder {
  color: var(--text-faint);
}

.field input::-webkit-search-cancel-button {
  display: none;
}

.body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.results {
  list-style: none;
  margin: 0;
  padding: 6px;
}

.result {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 9px;
  cursor: pointer;
}

.result[aria-selected='true'] {
  background: var(--bg-hover);
}

.r-icon {
  margin-top: 3px;
  color: var(--text-faint);
  flex-shrink: 0;
}

.r-main {
  flex: 1;
  min-width: 0;
}

.r-title {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  line-height: 22px;
  color: var(--text-strong);
  font-weight: 500;
  min-width: 0;
}

.r-page {
  color: var(--text-muted);
  font-weight: 400;
  white-space: nowrap;
}

.r-sep {
  color: var(--text-faint);
  flex-shrink: 0;
}

.r-heading {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.r-snippet {
  font-size: 13px;
  line-height: 20px;
  color: var(--text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.r-section {
  flex-shrink: 0;
  font-size: 11px;
  color: var(--text-muted);
  padding: 1px 7px;
  border-radius: 999px;
  box-shadow: 0 0 0 1px var(--border-strong);
  margin-top: 2px;
}

:deep(mark) {
  background: var(--mark);
  color: inherit;
  border-radius: 3px;
  padding: 0 1px;
}

.empty {
  padding: 36px 16px;
  text-align: center;
  color: var(--text-muted);
  font-size: 14px;
}

.suggest {
  padding: 16px;
}

.suggest-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 10px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  border: 0;
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--bg);
  box-shadow: var(--shadow-card);
  font-size: 13px;
  color: var(--text-strong);
  cursor: pointer;
}

.chip:hover {
  background: var(--bg-subtle);
}

.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 44px;
  flex-shrink: 0;
  padding: 0 16px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  line-height: 16px;
  color: var(--text-muted);
  background: var(--bg-subtle);
}

.hints {
  display: flex;
  align-items: center;
  gap: 20px;
}

.hint {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.keys {
  display: inline-flex;
  gap: 4px;
}

.key {
  display: inline-grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 6px;
  background: var(--bg);
  box-shadow: 0 0 0 1px var(--border-strong), 0 1px 0 var(--border-strong);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
}

.status {
  color: var(--text-faint);
  white-space: nowrap;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-active .dialog,
.fade-leave-active .dialog {
  transition: transform 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-from .dialog,
.fade-leave-to .dialog {
  transform: scale(0.98) translateY(-4px);
}

@media (max-width: 600px) {
  .overlay {
    padding: 0;
  }

  .dialog {
    max-width: none;
    max-height: 100vh;
    height: 100%;
    border-radius: 0;
  }

  .r-section,
  .footer {
    display: none;
  }
}
</style>
