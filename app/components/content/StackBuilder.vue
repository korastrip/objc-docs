<script setup lang="ts">
const options = reactive<StackSettings>({
  vertical: false,
  alignment: 'center',
  distribution: 'GravityAreas',
  spacing: 8,
  margin: 10,
})

const views = computed(() => stackLayout(options))
const blocks = computed(() => stackCode(options))
const alignments = computed(() =>
  options.vertical
    ? { start: 'Début (Leading)', center: 'Centre (CenterX)', end: 'Fin (Trailing)' }
    : { start: 'Haut (Top)', center: 'Centre (CenterY)', end: 'Bas (Bottom)' },
)
const percent = (value: number, total: number) => `${(value / total) * 100}%`
const note = computed(() =>
  options.alignment === 'end' && options.margin
    ? `Aligné sur ${options.vertical ? 'la fin' : 'le bas'}, NSStackView n'applique pas la marge de ce côté (mesuré sur macOS 26).`
    : 'first, second et third sont tes vues. Les positions sont celles mesurées sur macOS 26, à 360 × 240 points.',
)
</script>

<template>
  <ToolPanel :blocks="blocks" :note="note">
    <template #fields>
      <label class="panel-field">
        Sens
        <select v-model="options.vertical">
          <option :value="false">En ligne</option>
          <option :value="true">En colonne</option>
        </select>
      </label>
      <label class="panel-field">
        Alignement
        <select v-model="options.alignment">
          <option v-for="(label, key) in alignments" :key="key" :value="key">{{ label }}</option>
        </select>
      </label>
      <label class="panel-field">
        Distribution
        <select v-model="options.distribution">
          <option value="GravityAreas">Groupées</option>
          <option value="Fill">Une s'étire</option>
          <option value="FillEqually">Toutes égales</option>
          <option value="EqualSpacing">Espaces égaux</option>
        </select>
      </label>
      <label class="panel-field">
        Espacement : {{ options.spacing }}
        <input v-model.number="options.spacing" type="range" min="0" max="30" class="range" />
      </label>
      <label class="panel-field">
        Marge : {{ options.margin }}
        <input v-model.number="options.margin" type="range" min="0" max="20" class="range" />
      </label>
    </template>

    <div class="stage">
      <div class="parent" :style="{ aspectRatio: `${STACK_PARENT.width} / ${STACK_PARENT.height}` }" aria-hidden="true">
        <span
          v-for="v in views"
          :key="v.name"
          class="view"
          :style="{
            left: percent(v.x, STACK_PARENT.width),
            top: percent(v.y, STACK_PARENT.height),
            width: percent(v.width, STACK_PARENT.width),
            height: percent(v.height, STACK_PARENT.height),
          }"
          >{{ v.name }}</span
        >
      </div>
    </div>
  </ToolPanel>
</template>

<style scoped>
.panel-field .range {
  padding: 0;
  border: 0;
  background: none;
  accent-color: var(--accent);
}

.stage {
  padding: 16px;
}

.parent {
  position: relative;
  width: 100%;
  max-width: 360px;
  margin: 0 auto;
  border-radius: 6px;
  outline: 1px dashed var(--text-faint);
  overflow: hidden;
}

.view {
  position: absolute;
  display: grid;
  place-items: center;
  border-radius: 4px;
  background: var(--bg-muted);
  box-shadow: inset 0 0 0 1px var(--text-faint);
  font-size: 12px;
  line-height: 16px;
  color: var(--text-strong);
}

@media (prefers-reduced-motion: no-preference) {
  .view {
    transition: left 0.2s, top 0.2s, width 0.2s, height 0.2s;
  }
}
</style>
