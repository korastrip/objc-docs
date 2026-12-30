<script setup lang="ts">
const options = reactive({
  kind: 'filled' as IosButton['kind'],
  title: 'Réserver',
  subtitle: '',
  icon: '',
  placement: 'Leading' as IosButton['placement'],
  corner: 'Dynamic' as IosButton['corner'],
  size: 'Medium' as IosButton['size'],
  customColor: false,
  color: '#2e7d32',
  loading: false,
  enabled: true,
})
const log = ref('')
watch(options, () => (log.value = ''))

const settings = computed<IosButton>(() => ({
  ...options,
  title: options.title.trim(),
  subtitle: options.subtitle.trim(),
  color: options.customColor ? options.color : null,
}))
const error = computed(() => (settings.value.title || settings.value.icon ? undefined : 'Il faut un titre ou une icône.'))
const blocks = computed(() => (error.value ? [] : iosButtonCode(settings.value)))
const isGlass = computed(() => options.kind === 'glass' || options.kind === 'prominentGlass')
const isFilled = computed(() => options.kind === 'filled' || options.kind === 'prominentGlass')
const note = computed(
  () => `Aperçu approché : iOS dessine le vrai bouton, qui change un peu selon la version. ${isGlass.value ? 'Le verre demande iOS 26.' : 'Ce code demande iOS 15.'}`,
)

const look = computed(() => {
  const o = settings.value
  const [pad, side, font] = { Mini: [5, 10, 15], Small: [5, 10, 15], Medium: [7, 12, 17], Large: [15, 20, 17] }[o.size]!
  return {
    '--tint': o.color ?? '#007aff',
    padding: `${pad}px ${side}px`,
    fontSize: `${font}px`,
    borderRadius: `${{ Dynamic: 22, Capsule: 999, Small: 5, Medium: 8, Large: 14 }[o.corner]}px`,
    flexDirection: ({ Leading: 'row', Trailing: 'row-reverse', Top: 'column', Bottom: 'column-reverse' } as const)[o.placement],
  }
})
</script>

<template>
  <ToolPanel :blocks="blocks" :error="error" :note="note">
    <template #fields>
      <label class="panel-field">
        Style
        <select v-model="options.kind">
          <option value="filled">Fond plein</option>
          <option value="tinted">Fond teinté</option>
          <option value="gray">Fond gris</option>
          <option value="plain">Texte seul</option>
          <option value="glass">Verre (iOS 26)</option>
          <option value="prominentGlass">Verre coloré (iOS 26)</option>
        </select>
      </label>
      <label class="panel-field">Titre<input v-model="options.title" type="text" autocomplete="off" /></label>
      <label class="panel-field">Sous-titre<input v-model="options.subtitle" type="text" autocomplete="off" /></label>
      <label class="panel-field">
        Icône
        <select v-model="options.icon">
          <option value="">Aucune</option>
          <option v-for="i in TOOL_ICONS" :key="i.symbol" :value="i.symbol">{{ i.label }}</option>
        </select>
      </label>
      <label v-if="options.icon" class="panel-field">
        Place de l'icône
        <select v-model="options.placement">
          <option value="Leading">Avant le titre</option>
          <option value="Trailing">Après le titre</option>
          <option value="Top">Au-dessus</option>
          <option value="Bottom">En dessous</option>
        </select>
      </label>
      <label class="panel-field">
        Taille
        <select v-model="options.size">
          <option value="Mini">Mini</option>
          <option value="Small">Petite</option>
          <option value="Medium">Normale</option>
          <option value="Large">Grande</option>
        </select>
      </label>
      <label class="panel-field">
        Coins
        <select v-model="options.corner">
          <option value="Dynamic">Automatiques</option>
          <option value="Small">Petits</option>
          <option value="Medium">Moyens</option>
          <option value="Large">Grands</option>
          <option value="Capsule">Capsule</option>
        </select>
      </label>
      <label v-if="options.customColor" class="panel-field">Couleur<input v-model="options.color" type="color" /></label>
      <div class="panel-checks">
        <label class="panel-check"><input v-model="options.customColor" type="checkbox" />Changer la couleur</label>
        <label class="panel-check"><input v-model="options.loading" type="checkbox" />Roue de chargement</label>
        <label class="panel-check"><input v-model="options.enabled" type="checkbox" />Actif</label>
      </div>
    </template>

    <div class="stage">
      <button
        type="button"
        class="ios"
        :class="[options.kind, { filled: isFilled }]"
        :style="look"
        :disabled="!options.enabled"
        :aria-label="settings.title ? undefined : TOOL_ICONS.find((i) => i.symbol === options.icon)?.label"
        @click="log = 'Touché'"
      >
        <span v-if="options.loading" class="spinner" />
        <AppIcon v-else-if="options.icon" :name="options.icon" :size="18" />
        <span v-if="settings.title || settings.subtitle" class="texts">
          <span v-if="settings.title">{{ settings.title }}</span>
          <span v-if="settings.subtitle" class="subtitle">{{ settings.subtitle }}</span>
        </span>
      </button>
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
  min-height: 160px;
  padding: 24px 16px 16px;
}

.ios {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 100%;
  border: 0;
  background: transparent;
  color: var(--tint);
  line-height: 22px;
}

.ios.gray {
  background: rgba(120, 120, 128, 0.16);
}

.ios.tinted {
  background: color-mix(in srgb, var(--tint) 18%, transparent);
}

.ios.filled {
  background: var(--tint);
  color: #fff;
}

.ios.glass,
.ios.prominentGlass {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-strong) 12%, transparent), 0 2px 10px rgba(0, 0, 0, 0.12);
}

.ios.glass {
  background: color-mix(in srgb, var(--text-strong) 4%, transparent);
}

.ios:active:not(:disabled) {
  opacity: 0.7;
}

.ios:disabled {
  background: rgba(120, 120, 128, 0.12);
  color: var(--text-faint);
}

.ios.plain:disabled {
  background: transparent;
}

.texts {
  display: grid;
  min-width: 0;
}

.subtitle {
  font-size: 12px;
  line-height: 16px;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid color-mix(in srgb, currentColor 30%, transparent);
  border-top-color: currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    rotate: 360deg;
  }
}

.prose .log {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--text-muted);
}
</style>
