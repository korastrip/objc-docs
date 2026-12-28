<script setup lang="ts">
useSeoMeta({ title: 'Serveur MCP', description: 'Brancher la doc Objective-C sur une IA (Claude Code, Zed, Claude Desktop).' })

const tools = [
  { name: 'search_docs', args: 'query, limit?, section?', desc: 'Recherche floue dans toute la doc (tolère les fautes, les accents oubliés, les synonymes français). Renvoie les sections les plus proches avec leur chemin.' },
  { name: 'read_page', args: 'path', desc: 'Renvoie une page entière en Markdown (signatures, paramètres, retours, exemples). Accepte « /foundation/nsstring », « nsstring » ou une URL.' },
  { name: 'list_pages', args: 'section?', desc: 'Liste les pages, par section : langage, foundation, appkit, iobluetooth, uikit, c.' },
]

const claudeCode = 'claude mcp add objc-docs -- node ~/IdeaProjects/objc-docs/mcp/server.mjs'
const zed = `{
  "context_servers": {
    "objc-docs": {
      "command": "node",
      "args": ["/Users/<toi>/IdeaProjects/objc-docs/mcp/server.mjs"]
    }
  }
}`
const desktop = `{
  "mcpServers": {
    "objc-docs": {
      "command": "node",
      "args": ["/Users/<toi>/IdeaProjects/objc-docs/mcp/server.mjs"]
    }
  }
}`
</script>

<template>
  <div class="doc">
    <article class="content prose">
      <nav class="crumbs">Outils</nav>
      <h1 class="title">Serveur MCP</h1>
      <p class="lead">
        Le serveur MCP permet à une IA de chercher dans cette doc et de lire ses pages, sans réseau. Il lit
        directement les fichiers Markdown de <code>content/</code> : une page ajoutée est trouvable tout de suite.
      </p>

      <h2 id="installer">Installer</h2>
      <h3 id="claude-code">Claude Code</h3>
      <p><CommandPill :command="claudeCode" /></p>
      <p>Ajoute <code>-s user</code> pour l'avoir dans tous tes projets.</p>

      <h3 id="zed">Zed</h3>
      <p>Dans <code>~/.config/zed/settings.json</code> :</p>
      <ProsePre :code="zed" language="json" filename="settings.json"><code>{{ zed }}</code></ProsePre>

      <h3 id="claude-desktop">Claude Desktop</h3>
      <p>Dans <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> :</p>
      <ProsePre :code="desktop" language="json" filename="claude_desktop_config.json"><code>{{ desktop }}</code></ProsePre>

      <h2 id="outils">Outils</h2>
      <DocParam v-for="t in tools" :key="t.name" :name="t.name" :type="`(${t.args})`">{{ t.desc }}</DocParam>

      <h2 id="tester">Tester</h2>
      <p>La recherche se teste sans IA, depuis le dossier du projet :</p>
      <ProsePre code="pnpm mcp --search &quot;nsstrng lenght&quot;" language="bash"><code>pnpm mcp --search "nsstrng lenght"</code></ProsePre>
      <p>
        Les liens renvoyés pointent vers <code>http://localhost:3000</code>. Pour une autre adresse, lance le serveur
        avec la variable <code>OBJC_DOCS_URL</code>.
      </p>
    </article>
  </div>
</template>

<style scoped>
.doc {
  display: flex;
  justify-content: center;
  padding: 48px 40px 96px;
}

.content {
  flex: 1;
  min-width: 0;
  max-width: 720px;
}

.crumbs {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 20px;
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
  margin: 12px 0 36px;
  font-size: 17px;
  line-height: 28px;
  color: var(--text-muted);
}

pre code {
  white-space: pre;
}

@media (max-width: 640px) {
  .doc {
    padding: 32px 20px 80px;
  }
}
</style>
