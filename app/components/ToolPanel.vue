<script setup lang="ts">
defineProps<{ blocks: CodeBlock[]; error?: string; note?: string }>()
</script>

<template>
  <div class="panel">
    <div class="panel-fields"><slot name="fields" /></div>
    <p v-if="error" class="panel-text" role="status">{{ error }}</p>
    <template v-else>
      <div class="panel-preview"><slot /></div>
      <p v-if="note" class="panel-text">{{ note }}</p>
      <ToolCode v-for="(b, i) in blocks" :key="i" :label="b.label" :code="b.code" />
    </template>
  </div>
</template>

<style>
.panel {
  margin: 0 0 24px;
  border-radius: 12px;
  background: var(--code-bg);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.panel-fields {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px;
  padding: 12px 16px 16px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-subtle);
}

.panel-field {
  display: grid;
  align-content: start;
  gap: 4px;
  min-width: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--text-muted);
}

.panel-field.wide {
  grid-column: 1 / -1;
}

.panel-field :is(input, select) {
  width: 100%;
  min-width: 0;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: var(--bg);
  font: inherit;
  color: var(--text-strong);
}

.panel-field input[type='color'] {
  padding: 3px;
  cursor: pointer;
}

.panel-field input[type='color']::-webkit-color-swatch-wrapper {
  padding: 0;
}

.panel-field input[type='color']::-webkit-color-swatch {
  border: 0;
  border-radius: 4px;
}

.panel-checks {
  display: flex;
  flex-wrap: wrap;
  grid-column: 1 / -1;
  gap: 4px 20px;
}

.panel-check {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  line-height: 24px;
  color: var(--text);
  cursor: pointer;
}

.panel-check input {
  width: 14px;
  height: 14px;
  margin: 0;
  accent-color: var(--accent);
}

.panel-preview {
  border-bottom: 1px solid var(--border);
}

.prose .panel-text {
  margin: 0;
  padding: 10px 16px;
  font-size: 13px;
  line-height: 20px;
  color: var(--text-muted);
}

.panel-text:not(:last-child) {
  border-bottom: 1px solid var(--border);
}
</style>
