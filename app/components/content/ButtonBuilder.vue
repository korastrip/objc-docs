<script setup lang="ts">
const id = useId()
const options = reactive<MacButton>({
  kind: 'standard',
  title: 'Réserver',
  secondTitle: 'Aller-retour',
  icon: '',
  size: 'Regular',
  shape: 'Automatic',
  isDefault: false,
  enabled: true,
  checked: true,
  background: '#2e7d32',
  textColor: '#ffffff',
  radius: 8,
  width: 120,
  height: 32,
})

const titles = { standard: 'Réserver', glass: 'Réserver', layer: 'Réserver', checkbox: 'Place côté fenêtre', radio: 'Aller simple' }
const log = ref('')

watch(
  () => options.kind,
  (kind, previous) => {
    if (options.title === titles[previous]) options.title = titles[kind]
  },
)
watch(options, () => (log.value = ''))

const isPush = computed(() => ['standard', 'glass', 'layer'].includes(options.kind))
const isRound = computed(() => options.icon && !options.title.trim())
const isNumber = (n: unknown, min: number) => typeof n === 'number' && Number.isFinite(n) && n >= min
const settings = computed<MacButton>(() => ({
  ...options,
  title: options.title.trim(),
  secondTitle: options.secondTitle.trim(),
  shape: options.shape === 'Circle' && !isRound.value ? 'Automatic' : options.shape,
}))

const error = computed(() => {
  const o = settings.value
  if (isPush.value && !o.title && !o.icon) return 'Il faut un titre ou une icône.'
  if (!isPush.value && !o.title) return 'Il faut un titre.'
  if (o.kind === 'radio' && !o.secondTitle) return 'Il faut un titre pour chaque choix.'
  if (o.kind === 'layer' && !(isNumber(o.width, 1) && isNumber(o.height, 1))) return 'Il faut une largeur et une hauteur supérieures à 0.'
  if (o.kind === 'layer' && !isNumber(o.radius, 0)) return "Il faut un rayon de 0 ou plus."
  return undefined
})

const blocks = computed(() => (error.value ? [] : macButtonCode(settings.value)))
const note = computed(() => {
  const parts = ["Aperçu approché : macOS dessine le vrai bouton, qui change un peu selon la version."]
  if (options.kind === 'glass') parts.push('Le verre demande macOS 26.')
  else if (isPush.value && options.kind !== 'layer' && options.size === 'ExtraLarge') parts.push('Cette taille demande macOS 26.')
  return parts.join(' ')
})

const HEIGHTS = { Mini: 16, Small: 20, Regular: 24, Large: 28, ExtraLarge: 36 }
const RADII = { Mini: 4, Small: 5, Regular: 6, Large: 14, ExtraLarge: 18 }
const look = computed(() => {
  const o = settings.value
  if (o.kind === 'layer') {
    return { width: `${o.width}px`, height: `${o.height}px`, padding: 0, borderRadius: `${o.radius}px`, background: o.background, color: o.textColor }
  }
  const height = HEIGHTS[o.size]
  const radius = { Automatic: RADII[o.size], RoundedRectangle: RADII[o.size], Capsule: height / 2, Circle: height / 2 }[o.kind === 'glass' ? o.shape : 'Automatic']
  return {
    height: `${height}px`,
    width: o.shape === 'Circle' && o.kind === 'glass' ? `${height}px` : undefined,
    padding: o.shape === 'Circle' && o.kind === 'glass' ? 0 : `0 ${height / 2}px`,
    borderRadius: `${radius}px`,
    fontSize: `${{ Mini: 9, Small: 11, Regular: 13, Large: 13, ExtraLarge: 13 }[o.size]}px`,
  }
})
</script>

<template>
  <ToolPanel :blocks="blocks" :error="error" :note="note">
    <template #fields>
      <label class="panel-field">
        Style
        <select v-model="options.kind">
          <option value="standard">Standard</option>
          <option value="glass">Verre (macOS 26)</option>
          <option value="layer">Fond personnalisé</option>
          <option value="checkbox">Case à cocher</option>
          <option value="radio">Boutons radio</option>
        </select>
      </label>
      <label class="panel-field">
        {{ options.kind === 'radio' ? 'Premier choix' : 'Titre' }}
        <input v-model="options.title" type="text" autocomplete="off" />
      </label>
      <label v-if="options.kind === 'radio'" class="panel-field">
        Second choix
        <input v-model="options.secondTitle" type="text" autocomplete="off" />
      </label>
      <label v-if="isPush" class="panel-field">
        Icône
        <select v-model="options.icon">
          <option value="">Aucune</option>
          <option v-for="i in TOOL_ICONS" :key="i.symbol" :value="i.symbol">{{ i.label }}</option>
        </select>
      </label>
      <label v-if="options.kind === 'standard' || options.kind === 'glass'" class="panel-field">
        Taille
        <select v-model="options.size">
          <option value="Mini">Mini</option>
          <option value="Small">Petite</option>
          <option value="Regular">Normale</option>
          <option value="Large">Grande</option>
          <option value="ExtraLarge">Très grande</option>
        </select>
      </label>
      <label v-if="options.kind === 'glass'" class="panel-field">
        Forme
        <select v-model="options.shape">
          <option value="Automatic">Automatique</option>
          <option value="Capsule">Capsule</option>
          <option value="RoundedRectangle">Rectangle arrondi</option>
          <option value="Circle" :disabled="!isRound">Cercle (icône seule)</option>
        </select>
      </label>
      <template v-if="options.kind === 'layer'">
        <label class="panel-field">Fond<input v-model="options.background" type="color" /></label>
        <label class="panel-field">Texte<input v-model="options.textColor" type="color" /></label>
        <label class="panel-field">Rayon<input v-model.number="options.radius" type="number" min="0" /></label>
        <label class="panel-field">Largeur<input v-model.number="options.width" type="number" min="1" /></label>
        <label class="panel-field">Hauteur<input v-model.number="options.height" type="number" min="1" /></label>
      </template>
      <div class="panel-checks">
        <label v-if="options.kind === 'checkbox'" class="panel-check"><input v-model="options.checked" type="checkbox" />Cochée au départ</label>
        <label v-if="isPush" class="panel-check"><input v-model="options.isDefault" type="checkbox" />Répond à la touche Entrée</label>
        <label class="panel-check"><input v-model="options.enabled" type="checkbox" />Actif</label>
      </div>
    </template>

    <div class="stage">
      <button
        v-if="isPush"
        type="button"
        class="mac"
        :class="{ glass: options.kind === 'glass', layer: options.kind === 'layer', default: options.isDefault && options.kind !== 'layer' }"
        :style="look"
        :disabled="!options.enabled"
        :aria-label="settings.title ? undefined : TOOL_ICONS.find((i) => i.symbol === options.icon)?.label"
        @click="log = 'Clic'"
      >
        <AppIcon v-if="options.icon" :name="options.icon" :size="13" />
        {{ settings.title }}
      </button>
      <label v-else-if="options.kind === 'checkbox'" class="choice">
        <input v-model="options.checked" type="checkbox" :disabled="!options.enabled" @change="nextTick(() => (log = options.checked ? 'coché' : 'décoché'))" />
        {{ settings.title }}
      </label>
      <div v-else class="choices">
        <label v-for="(t, i) in [settings.title, settings.secondTitle]" :key="i" class="choice">
          <input type="radio" :name="`${id}-choice`" :checked="i === 0" :disabled="!options.enabled" @change="log = `Choix : ${t}`" />
          {{ t }}
        </label>
      </div>
      <p class="log" role="status">{{ log ? `Console : ${log}` : 'Clique dessus pour voir ce que la console affiche.' }}</p>
    </div>
  </ToolPanel>
</template>

<style scoped>
.stage {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 16px;
  min-height: 140px;
  padding: 24px 16px 16px;
  overflow-x: auto;
}

.mac {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border: 0;
  background: #ebebeb;
  color: #242424;
  font: 13px/1 var(--font-sans);
  white-space: nowrap;
}

html.dark .mac {
  background: #3a3a3d;
  color: #ececec;
}

.mac.default,
html.dark .mac.default {
  background: #0a6cff;
  color: #fff;
}

.mac.glass:not(.default) {
  background: color-mix(in srgb, var(--text-strong) 5%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-strong) 12%, transparent), 0 2px 8px rgba(0, 0, 0, 0.1);
}

.mac:active:not(:disabled) {
  filter: brightness(0.88);
}

.mac:disabled {
  opacity: 0.4;
}

.choices {
  display: grid;
  gap: 8px;
}

.choice {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  line-height: 16px;
  color: var(--text-strong);
}

.choice:has(:disabled) {
  opacity: 0.5;
}

.choice input {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: #0a6cff;
}

.prose .log {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--text-muted);
}
</style>
