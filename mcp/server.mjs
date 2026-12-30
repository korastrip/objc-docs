#!/usr/bin/env node
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { parseDoc, createSearch, runSearch, normalize, SECTIONS } from '../shared/search-core.mjs'

const CONTENT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'content')
const BASE_URL = (process.env.OBJC_DOCS_URL || 'http://localhost:3000').replace(/\/$/, '')

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) return walk(full)
    return name.endsWith('.md') ? [full] : []
  })
}

let cache = null
let cacheStamp = 0

function load() {
  const files = walk(CONTENT_DIR)
  const stamp = files.reduce((max, f) => Math.max(max, statSync(f).mtimeMs), files.length)
  if (cache && stamp === cacheStamp) return cache
  const pages = []
  const sections = []
  for (const file of files) {
    const doc = parseDoc(relative(CONTENT_DIR, file), readFileSync(file, 'utf8'))
    pages.push(doc.page)
    sections.push(...doc.sections)
  }
  pages.sort((a, b) => a.file.localeCompare(b.file, 'fr', { numeric: true }))
  cache = { pages, search: createSearch(sections) }
  cacheStamp = stamp
  return cache
}

function findPage(input) {
  const { pages, search } = load()
  let path = input.trim().replace(/^https?:\/\/[^/]+/, '').replace(/#.*$/, '').replace(/\/$/, '')
  if (!path.startsWith('/')) path = '/' + path
  const exact = pages.find((p) => p.path === path)
  if (exact) return exact
  const last = normalize(path.split('/').pop() || '')
  const byName = pages.find((p) => normalize(p.path.split('/').pop() || '') === last || normalize(p.title) === last)
  if (byName) return byName
  const hit = runSearch(search, input.replace(/[/-]/g, ' '), { limit: 1 })[0]
  return hit ? pages.find((p) => p.path === hit.path) : undefined
}

function sectionKey(input) {
  if (!input) return undefined
  const n = normalize(input)
  return Object.keys(SECTIONS).find((k) => k === n || normalize(SECTIONS[k]) === n || normalize(SECTIONS[k]).startsWith(n))
}

function searchText(query, limit = 8, section) {
  const { search } = load()
  const key = sectionKey(section)
  let results = runSearch(search, query, { limit: key ? 60 : limit })
  if (key) results = results.filter((r) => r.path.split('/')[1] === key).slice(0, limit)
  if (!results.length) {
    return `Aucun résultat pour « ${query} ». Essaie un autre mot (nom de classe, de méthode, ou un mot français comme « tableau », « chaîne », « fichier »), ou list_pages pour voir toutes les pages.`
  }
  return results
    .map((r, i) => {
      const where = r.heading ? `${r.pageTitle} › ${r.heading}` : r.pageTitle
      return `${i + 1}. ${where}  [${r.section}]\n   path: ${r.path}${r.anchor ? `#${r.anchor}` : ''}\n   url: ${BASE_URL}${r.url}\n   ${r.snippet}`
    })
    .join('\n\n')
}

const server = new McpServer({ name: 'objc-docs', version: '1.0.0' })

server.registerTool(
  'search_docs',
  {
    title: 'Chercher dans la doc Objective-C',
    description:
      'Recherche floue dans la documentation Objective-C (en français) : langage, Foundation, AppKit, IOBluetooth, UIKit, bibliothèques C (sqlite3), langage C, autres frameworks Apple. Tolère les fautes de frappe, les accents manquants et les synonymes (« tableau » → NSArray, « chaîne » → NSString, « bdd » → sqlite3). Renvoie les sections les plus pertinentes avec leur chemin ; utilise ensuite read_page pour lire la page entière.',
    inputSchema: {
      query: z.string().min(1).describe('Ce qu’on cherche : nom de classe, de méthode, ou question courte. Ex. « stringWithFormat », « supprimer objet tableau », « protocol optionnel ».'),
      limit: z.number().int().min(1).max(30).optional().describe('Nombre de résultats (défaut 8).'),
      section: z.string().optional().describe('Limiter à une section : langage, foundation, appkit, iobluetooth, uikit, c, langage-c, outils, frameworks.'),
    },
  },
  async ({ query, limit, section }) => ({
    content: [{ type: 'text', text: searchText(query, limit ?? 8, section) }],
  }),
)

server.registerTool(
  'read_page',
  {
    title: 'Lire une page de la doc',
    description:
      'Renvoie une page entière de la doc Objective-C en Markdown : signatures exactes (blocs « decl »), formes générales à adapter (« forme »), code à éviter (« faux »), paramètres (::param), valeur de retour (::returns). Les blocs de code sans mot après la langue sont des exemples compilables. Accepte un chemin (« /foundation/nsstring »), un nom (« nsstring », « protocols ») ou une URL de la doc.',
    inputSchema: {
      path: z.string().min(1).describe('Chemin, nom de page ou URL. Ex. « /foundation/nsstring », « nsarray », « /c/sqlite3/fonctions ».'),
    },
  },
  async ({ path }) => {
    const page = findPage(path)
    if (!page) {
      return { isError: true, content: [{ type: 'text', text: `Page introuvable : « ${path} ». Utilise list_pages ou search_docs.` }] }
    }
    const header = `# ${page.title}\n\n${page.description ? `> ${page.description}\n\n` : ''}Section : ${page.section} · ${BASE_URL}${page.path}\n\n`
    return { content: [{ type: 'text', text: header + page.body.trim() }] }
  },
)

server.registerTool(
  'list_pages',
  {
    title: 'Lister les pages de la doc',
    description: 'Liste les pages de la doc Objective-C avec leur chemin et leur description, éventuellement pour une seule section (langage, foundation, appkit, iobluetooth, uikit, c, langage-c, outils, frameworks).',
    inputSchema: {
      section: z.string().optional().describe('langage, foundation, appkit, iobluetooth, uikit, c, langage-c, outils ou frameworks. Vide = tout.'),
    },
  },
  async ({ section }) => {
    const key = sectionKey(section)
    const { pages } = load()
    const groups = new Map()
    for (const p of pages) {
      const k = p.path.split('/')[1]
      if (key && k !== key) continue
      if (!groups.has(k)) groups.set(k, [])
      groups.get(k).push(`- ${p.path} : ${p.title}${p.description ? ` (${p.description})` : ''}`)
    }
    const text = [...groups].map(([k, lines]) => `## ${SECTIONS[k] ?? k}\n${lines.join('\n')}`).join('\n\n')
    return { content: [{ type: 'text', text: text || 'Aucune page.' }] }
  },
)

const searchFlag = process.argv.indexOf('--search')
if (searchFlag !== -1) {
  console.log(searchText(process.argv.slice(searchFlag + 1).join(' ') || '', 8))
} else {
  await server.connect(new StdioServerTransport())
}
