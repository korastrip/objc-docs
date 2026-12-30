<script setup lang="ts">
const format = ref('EEEE d MMMM yyyy')
const moment = ref('2026-12-24T14:30:05')
const locale = ref<DateLocale>('fr_FR')
const utc = ref(false)

const presets = ['yyyy-MM-dd', 'dd/MM/yyyy', "d MMM yyyy 'à' HH:mm", 'HH:mm:ss', 'h:mm a']

const time = computed<WallTime | null>(() => {
  const parts = moment.value.match(/\d+/g)?.map(Number)
  if (!parts || parts.length < 5) return null
  const [year, month, day, hour, minute, second = 0] = parts as [number, number, number, number, number, number?]
  return { year, month, day, hour, minute, second, millisecond: 42 }
})
const result = computed(() => (time.value ? formatDate(format.value, time.value, locale.value) : null))
const error = computed(() => {
  if (!result.value) return 'Il faut une date et une heure.'
  if (!format.value.trim()) return 'Il faut un format.'
  if (result.value.unclosed) return "Il manque une apostrophe : le texte fixe s'écrit entre deux apostrophes."
  if (result.value.unknown.length) return `Cet aperçu ne connaît pas ${result.value.unknown.join(', ')}. Pour écrire du texte fixe, mets-le entre apostrophes.`
  return undefined
})
const warnings = computed(() => formatWarnings(format.value))
const blocks = computed(() => dateFormatCode(format.value, locale.value, utc.value))
</script>

<template>
  <ToolPanel :blocks="blocks" :error="error">
    <template #fields>
      <label class="panel-field wide">
        Format
        <input v-model="format" type="text" class="format" spellcheck="false" autocomplete="off" />
      </label>
      <div class="presets">
        <button v-for="p in presets" :key="p" type="button" :aria-pressed="p === format" @click="format = p">{{ p }}</button>
      </div>
      <label class="panel-field wide">
        Date et heure
        <input v-model="moment" type="datetime-local" step="1" />
      </label>
      <label class="panel-field">
        Langue
        <select v-model="locale">
          <option value="fr_FR">Français (fr_FR)</option>
          <option value="en_US">Anglais (en_US)</option>
          <option value="en_US_POSIX">Machine (en_US_POSIX)</option>
        </select>
      </label>
      <label class="panel-field">
        Fuseau
        <select v-model="utc">
          <option :value="false">Celui de l'utilisateur</option>
          <option :value="true">UTC</option>
        </select>
      </label>
    </template>

    <div class="output">
      <p class="text" role="status">{{ result?.text }}</p>
      <ul v-if="warnings.length" class="warnings">
        <li v-for="w in warnings" :key="w">{{ w }}</li>
      </ul>
    </div>
  </ToolPanel>
</template>

<style scoped>
.format {
  font-family: var(--font-mono);
}

.presets {
  display: flex;
  flex-wrap: wrap;
  grid-column: 1 / -1;
  gap: 6px;
}

.presets button {
  height: 26px;
  padding: 0 10px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: var(--bg);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text);
  cursor: pointer;
}

.presets button:hover {
  background: var(--bg-hover);
}

.presets button[aria-pressed='true'] {
  border-color: var(--accent);
  color: var(--text-strong);
}

.output {
  padding: 16px;
}

.prose .text {
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  text-align: center;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--text-strong);
}

.prose .warnings {
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 20px;
}
</style>
