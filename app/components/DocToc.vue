<script setup lang="ts">
interface TocLink {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

const props = defineProps<{ links: TocLink[]; title: string }>()

const root = ref<HTMLElement>()
const menu = ref<HTMLElement>()
const pill = ref<HTMLButtonElement>()
const label = ref<HTMLElement>()
const visible = ref(false)
const open = ref(false)
const active = ref('')
const progress = ref(0)

const flat = computed(() => props.links.flatMap((l) => [l, ...(l.children ?? [])]))
const circumference = 2 * Math.PI * 6

let current = ''

function setLabel(text: string) {
  const el = label.value
  if (!el || text === current) return
  current = text

  const word = document.createElement('span')
  word.className = 'word'
  ;[...text].forEach((char, i) => {
    const letter = document.createElement('span')
    letter.className = 'letter'
    letter.style.setProperty('--i', String(i))
    letter.textContent = char
    word.append(letter)
  })

  const previous = el.querySelector<HTMLElement>('.word:not([data-state="leave"])')
  const animate = previous !== null && !matchMedia('(prefers-reduced-motion: reduce)').matches

  if (previous) {
    if (animate) {
      previous.dataset.state = 'leave'
      previous.addEventListener('animationend', () => previous.remove(), { once: true })
      setTimeout(() => previous.remove(), 600)
    } else {
      previous.remove()
    }
  }

  if (animate) word.dataset.state = 'enter'
  el.append(word)
  el.style.width = `${word.offsetWidth}px`
}

function setOpen(value: boolean) {
  open.value = value
  if (!value) return
  nextTick(() => {
    const link = menu.value?.querySelector<HTMLElement>('[aria-current="true"]')
    if (link && menu.value) menu.value.scrollTop = link.offsetTop - menu.value.clientHeight / 2 + link.offsetHeight / 2
  })
}

onMounted(() => {
  const headings = flat.value.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => !!el)
  const titleEl = document.querySelector('.doc .title')

  const update = () => {
    const scrollable = document.documentElement.scrollHeight - innerHeight
    progress.value = scrollable > 0 ? Math.min(Math.max(scrollY / scrollable, 0), 1) : 1

    const line = innerHeight / 3
    const atBottom = progress.value >= 0.999
    const heading = headings.filter((h) => h.getBoundingClientRect().top <= (atBottom ? innerHeight : line)).at(-1)
    active.value = heading?.id ?? ''
    setLabel(heading?.textContent?.trim() || props.title)
  }

  let frame = 0
  const schedule = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(update)
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible.value = !entry.isIntersecting && entry.boundingClientRect.top < 0
    if (!visible.value) setOpen(false)
  })
  if (titleEl) observer.observe(titleEl)
  else visible.value = true

  const onClick = (event: MouseEvent) => {
    if (!root.value?.contains(event.target as Node)) setOpen(false)
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open.value) {
      setOpen(false)
      pill.value?.focus()
    }
  }

  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  document.addEventListener('click', onClick)
  document.addEventListener('keydown', onKey)
  update()

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    removeEventListener('scroll', schedule)
    removeEventListener('resize', schedule)
    document.removeEventListener('click', onClick)
    document.removeEventListener('keydown', onKey)
  })
})
</script>

<template>
  <div ref="root" class="reading" :data-visible="visible || undefined" :data-open="open || undefined">
    <nav aria-label="Sur cette page">
      <ol id="toc-menu" ref="menu" class="chapters" @click="($event.target as Element).closest('a') && setOpen(false)">
        <li v-for="l in flat" :key="l.id" :class="'d' + l.depth">
          <a :href="`#${l.id}`" :aria-current="active === l.id ? 'true' : undefined">{{ l.text }}</a>
        </li>
      </ol>
      <button
        ref="pill"
        type="button"
        class="pill"
        aria-label="Sur cette page"
        :aria-expanded="open"
        aria-controls="toc-menu"
        @click="setOpen(!open)"
      >
        <svg class="ring" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <circle cx="8" cy="8" r="6" class="ring-track" />
          <circle
            cx="8"
            cy="8"
            r="6"
            class="ring-value"
            :style="{ strokeDasharray: circumference, strokeDashoffset: circumference * (1 - progress) }"
          />
        </svg>
        <span ref="label" class="label" aria-hidden="true" />
      </button>
    </nav>
  </div>
</template>

<style scoped>
.reading {
  --glass: rgba(255, 255, 255, 0.82);
  --glass-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04), 0 6px 14px -4px rgba(0, 0, 0, 0.08);
  position: fixed;
  bottom: 24px;
  left: calc(var(--sidebar-current) + (100vw - var(--sidebar-current)) / 2);
  z-index: 25;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-strong);
  transform: translate(-50%, calc(100% + 32px));
  visibility: hidden;
  transition:
    transform 0.52s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0.52s;
}

:global(html.dark .reading) {
  --glass: rgba(28, 28, 31, 0.82);
  --glass-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.3), 0 8px 20px -4px rgba(0, 0, 0, 0.5);
}

.reading[data-visible] {
  transform: translate(-50%, 0);
  visibility: visible;
}

.pill,
.chapters {
  background: var(--glass);
  box-shadow: var(--glass-shadow);
  backdrop-filter: blur(12px) saturate(1.8);
}

@media (prefers-reduced-transparency: reduce) {
  .pill,
  .chapters {
    background: var(--bg);
    backdrop-filter: none;
  }
}

.pill {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 14px 0 8px;
  border: 0;
  border-radius: 999px;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.pill:focus-visible {
  outline: 2px solid var(--text-strong);
  outline-offset: 2px;
}

.chapters {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  min-width: 14rem;
  max-width: min(22rem, 90vw);
  max-height: calc(8 * 26px + 12px);
  margin: 0;
  padding: 6px;
  list-style: none;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
  border-radius: 14px;
  transform: translate(-50%, 8px) scale(0.96);
  transform-origin: bottom center;
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.2s ease-out,
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0.3s;
}

.reading[data-open] .chapters {
  transform: translate(-50%, 0) scale(1);
  opacity: 1;
  visibility: visible;
}

.chapters a {
  position: relative;
  display: block;
  padding: 4px 10px 4px 30px;
  border-radius: 8px;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.13s ease-out;
}

.d3 a {
  padding-left: 44px;
}

.chapters a:hover {
  color: var(--text-strong);
  background: var(--bg-hover);
}

.chapters a:focus-visible {
  outline: 2px solid var(--text-strong);
  outline-offset: -2px;
}

.chapters a[aria-current='true'] {
  color: var(--accent);
}

.chapters a[aria-current='true']::before {
  content: '';
  position: absolute;
  left: 12px;
  top: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  transform: translateY(-50%);
}

.d3 a[aria-current='true']::before {
  left: 26px;
}

.ring {
  flex: none;
  transform: rotate(-90deg);
}

.ring circle {
  fill: none;
  stroke-width: 2;
}

.ring-track {
  stroke: var(--border-strong);
}

.ring-value {
  stroke: var(--accent);
  stroke-linecap: round;
}

.label {
  position: relative;
  display: block;
  max-width: 60vw;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  white-space: pre;
  text-align: start;
  transition: width 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.label :deep(.word) {
  position: absolute;
  top: 0;
  left: 0;
}

.label :deep(.letter) {
  display: inline-block;
}

@media (prefers-reduced-motion: no-preference) {
  .label :deep(.word[data-state='enter'] .letter) {
    animation: letter-in 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: calc(var(--i) * 14ms);
  }

  .label :deep(.word[data-state='leave'] .letter) {
    animation: letter-out 0.3s cubic-bezier(0.4, 0, 1, 1) both;
    animation-delay: calc(var(--i) * 10ms);
  }
}

@media (prefers-reduced-motion: reduce) {
  .chapters,
  .reading[data-open] .chapters {
    transform: translate(-50%, 0);
  }
}

@keyframes letter-in {
  from {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(0.4em);
  }
}

@keyframes letter-out {
  to {
    opacity: 0;
    filter: blur(4px);
    transform: translateY(-0.4em);
  }
}

</style>
