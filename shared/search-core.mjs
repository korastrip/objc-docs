import GithubSlugger from 'github-slugger'
import MiniSearch from 'minisearch'

export const SECTIONS = {
  langage: 'Langage',
  foundation: 'Foundation',
  appkit: 'AppKit',
  iobluetooth: 'IOBluetooth',
  uikit: 'UIKit',
  c: 'Bibliothèques C',
  'langage-c': 'Langage C',
  outils: 'Outils',
  frameworks: 'Autres frameworks',
}

const STOP_WORDS = new Set([
  'le', 'la', 'les', 'l', 'un', 'une', 'des', 'de', 'du', 'd', 'et', 'ou', 'en', 'a', 'au', 'aux',
  'pour', 'par', 'sur', 'dans', 'avec', 'sans', 'que', 'qui', 'quoi', 'est', 'sont', 'on', 'ce',
  'cette', 'ces', 'c', 'se', 's', 'n', 'ne', 'pas', 'il', 'elle', 'je', 'tu', 'mon', 'ma', 'mes',
  'comment', 'faire', 'fait', 'the', 'an', 'of', 'to', 'in', 'is', 'how', 'and', 'or', 'y',
])

const SYNONYMS = {
  tableau: ['nsarray', 'array', 'tableaux'],
  tableaux: ['nsarray', 'array'],
  liste: ['nsarray', 'uitableview'],
  dictionnaire: ['nsdictionary', 'dictionary'],
  dico: ['nsdictionary', 'dictionary'],
  chaine: ['nsstring', 'string', 'chaines'],
  chaines: ['nsstring', 'string'],
  texte: ['nsstring', 'string'],
  nombre: ['nsnumber', 'number', 'types'],
  entier: ['nsnumber', 'nsinteger', 'int'],
  afficher: ['nslog'],
  print: ['nslog'],
  printf: ['nslog'],
  log: ['nslog'],
  console: ['nslog'],
  fichier: ['fichiers', 'nsfilemanager', 'file'],
  file: ['fichiers', 'nsfilemanager'],
  bdd: ['sqlite3', 'sqlite'],
  sql: ['sqlite3', 'sqlite'],
  database: ['sqlite3', 'sqlite'],
  donnees: ['sqlite3', 'nsdata'],
  fenetre: ['nswindow', 'window'],
  bouton: ['nsbutton', 'uibutton', 'button'],
  vue: ['nsview', 'uiview', 'view'],
  label: ['uilabel', 'nstextfield'],
  champ: ['nstextfield'],
  alerte: ['nsalert'],
  popup: ['nsalert'],
  constructeur: ['initializers', 'init'],
  initialiser: ['initializers', 'init'],
  interface: ['protocols', 'creer'],
  protocole: ['protocols', 'protocol'],
  closure: ['blocks', 'block'],
  lambda: ['blocks', 'block'],
  callback: ['blocks', 'block', 'fonctions'],
  heritage: ['classe', 'nsobject', 'super'],
  observer: ['kvo'],
  observateur: ['kvo'],
  memoire: ['arc', 'memoire', 'retain', 'malloc'],
  boucle: ['boucles', 'for'],
  filtre: ['nspredicate', 'filter'],
  filtrer: ['nspredicate', 'filteredarrayusingpredicate'],
  preferences: ['nsuserdefaults', 'reglages'],
  reglages: ['settings', 'nsuserdefaults'],
  parametres: ['reglages'],
  settings: ['reglages'],
  onglet: ['nstabviewcontroller', 'nstabview', 'uitabbarcontroller'],
  onglets: ['nstabviewcontroller', 'nstabview', 'uitabbarcontroller'],
  laterale: ['nssplitviewcontroller', 'nssplitviewitem'],
  sidebar: ['nssplitviewcontroller'],
  panneaux: ['nssplitviewcontroller', 'nssplitview'],
  formulaire: ['nsgridview'],
  optionnel: ['nullable', 'nullabilite'],
  null: ['nil', 'nullable'],
  privee: ['extensions'],
  prive: ['extensions'],
  ensemble: ['nsset', 'set'],
  doublon: ['nsset', 'nsorderedset'],
  doublons: ['nsset', 'nsorderedset'],
  date: ['nsdate', 'nsdateformatter'],
  dates: ['nsdate', 'nsdateformatter'],
  deposer: ['nsdraggingsession', 'uidraginteraction'],
  glisser: ['nsdraggingsession', 'uidraginteraction'],
  imprimer: ['nsprintoperation'],
  mock: ['nsurlprotocol'],
  stub: ['nsurlprotocol'],
  simuler: ['nsurlprotocol'],
  icloud: ['nsubiquitouskeyvaluestore', 'nsfilecoordinator'],
  orthographe: ['nsspellchecker'],
  correcteur: ['nsspellchecker'],
  voix: ['avspeechsynthesizer'],
  parler: ['avspeechsynthesizer'],
  puces: ['nstextlist'],
  imprimante: ['nsprintpanel', 'uiprintinteractioncontroller'],
  partager: ['nssharingservicepicker', 'uiactivityviewcontroller'],
  arbre: ['nsoutlineview'],
  souris: ['nsevent', 'nstrackingarea', 'nscursor'],
  clavier: ['nsevent', 'nsresponder', 'uitextfield'],
  geste: ['nsgesturerecognizer', 'uigesturerecognizer'],
  annuler: ['nsundomanager'],
  accessibilite: ['nsaccessibility', 'uiaccessibility', 'voiceover'],
  sauvegarder: ['nsuserdefaults', 'fichiers', 'coredata'],
  heure: ['nsdate', 'nsdateformatter'],
  fuseau: ['nslocale', 'nstimezone'],
  langue: ['nslocale', 'nslocalizedstring'],
  traduction: ['nsbundle', 'nslocalizedstring'],
  regex: ['nsregularexpression'],
  regexp: ['nsregularexpression'],
  erreur: ['nserror', 'error'],
  verrou: ['nslock', 'lock'],
  mutex: ['nslock', 'lock'],
  commande: ['nstask'],
  terminal: ['nstask'],
  lien: ['nsurl', 'nsworkspace'],
  image: ['nsimage', 'nsimageview'],
  icone: ['nsimage', 'nsstatusitem'],
  couleur: ['nscolor', 'color'],
  police: ['nsfont', 'font'],
  menu: ['nsmenu', 'nsmenuitem'],
  ecran: ['nsscreen', 'screen'],
  clipboard: ['nspasteboard'],
  copier: ['nspasteboard'],
  coller: ['nspasteboard'],
  flou: ['nsvisualeffectview'],
  verre: ['nsglasseffectview'],
  sombre: ['nsappearance', 'nscolor'],
  defiler: ['nsscrollview', 'scroll'],
  contrainte: ['nslayoutconstraint'],
  contraintes: ['nslayoutconstraint'],
  curseur: ['nsslider', 'uislider', 'nscursor'],
  interrupteur: ['nsswitch', 'uiswitch'],
  progression: ['nsprogressindicator'],
  chargement: ['nsprogressindicator'],
  navigation: ['uinavigationcontroller'],
  dispatch: ['gcd'],
  bluetooth: ['iobluetooth', 'corebluetooth'],
  ble: ['corebluetooth'],
  rappel: ['usernotifications'],
  trousseau: ['keychain'],
  navigateur: ['wkwebview', 'webkit'],
  animer: ['caanimation'],
  animation: ['caanimation'],
  ombre: ['calayer'],
  son: ['avfoundation'],
  video: ['avfoundation'],
}

const PHONETIC_SYNONYMS = {}

export function normalize(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function splitCamel(token) {
  return token
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .split(/[\s_]+/)
}

export function phonetic(word) {
  if (word.length < 4) return word
  return word
    .replace(/eau|au/g, 'o')
    .replace(/ph/g, 'f')
    .replace(/qu/g, 'k')
    .replace(/c([aou])/g, 'k$1')
    .replace(/([a-z])\1+/g, '$1')
    .replace(/(e|es|s|x|t|ts)$/, '')
}

export function processTerm(term) {
  const whole = normalize(term)
  if (!whole || STOP_WORDS.has(whole)) return null
  const parts = splitCamel(term).map(normalize).filter((p) => p.length > 1 && !STOP_WORDS.has(p))
  const variants = [whole, ...parts]
  for (const v of [whole, ...parts]) {
    const ph = phonetic(v)
    if (ph !== v && ph.length > 2) variants.push('~' + ph)
  }
  return [...new Set(variants)]
}

export function tokenize(text) {
  return text.split(/[^\p{L}\p{N}_]+/u).filter(Boolean)
}

export function fileToPath(relativeFile) {
  const segments = relativeFile
    .replace(/\\/g, '/')
    .replace(/\.md$/, '')
    .split('/')
    .filter(Boolean)
    .map((s) => s.replace(/^\d+\./, ''))
  if (segments.at(-1) === 'index') segments.pop()
  return '/' + segments.join('/')
}

export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { data: {}, body: raw }
  const data = {}
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/)
    if (!kv) continue
    let value = kv[2].trim()
    if (/^["[]/.test(value)) {
      try {
        data[kv[1]] = JSON.parse(value)
        continue
      } catch {}
    }
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map((v) => unquote(v.trim())).filter(Boolean)
    } else {
      value = unquote(value)
    }
    data[kv[1]] = value
  }
  return { data, body: raw.slice(match[0].length) }
}

function unquote(v) {
  return v.replace(/^(['"])(.*)\1$/, '$2')
}

function inlineToText(md) {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .split(/(`[^`]*`)/)
    .map((part) =>
      part.startsWith('`')
        ? part.slice(1, -1)
        : part
            .replace(/\*\*(.*?)\*\*/g, '$1')
            .replace(/(^|\W)__(.+?)__(?=\W|$)/g, '$1$2')
            .replace(/\*(.*?)\*/g, '$1')
            .replace(/(^|\W)_(.+?)_(?=\W|$)/g, '$1$2')
            .replace(/<[^>]+>/g, ''),
    )
    .join('')
    .trim()
}

function attrs(str = '') {
  const out = {}
  for (const m of str.matchAll(/([\w-]+)="([^"]*)"/g)) out[m[1]] = m[2]
  return out
}

function slugFor(slugger, text) {
  return String(slugger.slug(text))
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .replace(/^(\d)/, '_$1')
}

export function parseDoc(relativeFile, raw) {
  const path = fileToPath(relativeFile)
  const { data, body } = parseFrontmatter(raw)
  const sectionKey = path.split('/')[1] || ''
  const page = {
    path,
    file: relativeFile,
    title: data.title || path,
    description: data.description || '',
    keywords: Array.isArray(data.keywords) ? data.keywords : [],
    section: SECTIONS[sectionKey] || sectionKey,
    body,
  }

  const slugger = new GithubSlugger()
  const sections = []
  let current = { heading: '', anchor: '', level: 0, text: [], code: [] }
  let fence = null

  const flush = () => {
    sections.push({
      id: `${path}#${current.anchor}`,
      path,
      anchor: current.anchor,
      level: current.level,
      heading: current.heading,
      pageTitle: page.title,
      section: page.section,
      description: page.description,
      title: current.level === 0 ? page.title : '',
      keywords: current.level === 0 ? page.keywords.join(' ') : '',
      context: `${page.title} ${page.keywords.join(' ')}`,
      text: current.text.join(' ').replace(/\s+/g, ' ').trim(),
      code: current.code.join('\n'),
    })
  }

  for (const line of body.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/)
    if (fence) {
      if (fenceMatch && fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length) fence = null
      else current.code.push(line)
      continue
    }
    if (fenceMatch) {
      fence = fenceMatch[1]
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/)
    if (heading) {
      const text = inlineToText(heading[2])
      const anchor = slugFor(slugger, text)
      const level = heading[1].length
      if (level === 2 || level === 3) {
        flush()
        current = { heading: text, anchor, level, text: [], code: [] }
      } else {
        current.text.push(text)
      }
      continue
    }

    const block = line.match(/^\s*:{2,}\s*([\w-]+)?\s*(\{.*\})?\s*$/)
    if (block) {
      const a = attrs(block[2])
      if (block[1] === 'param') current.text.push(`${a.name ?? ''} (${a.type ?? ''})`)
      else if (block[1] === 'returns') current.text.push(`Retourne ${a.type ?? ''}`)
      else if (a.title) current.text.push(a.title)
      continue
    }

    const cleaned = inlineToText(line.replace(/^\s*([-*+]|\d+\.|>|\|)\s*/, '').replace(/\|/g, ' '))
    if (cleaned && !/^[-:\s]+$/.test(cleaned)) current.text.push(cleaned)
  }
  flush()

  return { page, sections: sections.filter((s) => s.level === 0 || s.text || s.code || s.heading) }
}

export function createSearch(sections) {
  const search = new MiniSearch({
    idField: 'id',
    fields: ['title', 'heading', 'keywords', 'context', 'text', 'code'],
    storeFields: ['path', 'anchor', 'level', 'heading', 'pageTitle', 'section', 'description', 'text'],
    tokenize,
    processTerm,
    searchOptions: {
      boost: { title: 6, heading: 4, keywords: 3, context: 1.2, text: 1, code: 0.4 },
      prefix: (term) => term.length > 1,
      fuzzy: (term) => (term.length > 3 ? 0.25 : false),
      maxFuzzy: 3,
      combineWith: 'OR',
    },
  })
  search.addAll(sections)
  return search
}

for (const key of Object.keys(SYNONYMS)) PHONETIC_SYNONYMS[phonetic(key)] ??= key

function synonymQuery(query) {
  const extra = []
  for (const token of tokenize(query)) {
    const key = normalize(token)
    const syn = SYNONYMS[key] ?? SYNONYMS[PHONETIC_SYNONYMS[phonetic(key)]]
    if (syn) extra.push(...syn)
  }
  return extra.join(' ')
}

// « tableau en c » vise le langage C, « tableau » seul vise NSArray
function asksForC(query) {
  const words = query.toLowerCase().split(/\s+/)
  return words.length > 1 && words.some((w, i) => w === 'c' && words[i - 1] !== 'objective')
}

const C_BONUS = 1.6
const EXACT_TITLE_BONUS = 1.5

const MAX_VISIT_BONUS = 0.2

function visitBoost(count) {
  return count > 0 ? 1 + Math.min(MAX_VISIT_BONUS, 0.05 * Math.log2(1 + count)) : 1
}

function rankByVisits(results, query, visits) {
  const name = normalize(query)
  const isNamed = (r, rank) =>
    rank === 0 && r.level === 0 && tokenize(r.pageTitle).some((t) => normalize(t) === name)
  return results
    .map((r, rank) => ({ ...r, score: r.score * visitBoost(visits.get(r.path)), named: isNamed(r, rank) }))
    .sort((a, b) => b.named - a.named || b.score - a.score)
}

export function runSearch(search, query, { limit = 12, visits } = {}) {
  const q = query.trim()
  if (!q) return []
  const scores = new Map()
  const add = (results, weight) => {
    for (const r of results) {
      const prev = scores.get(r.id)
      const score = r.score * weight
      if (!prev) scores.set(r.id, { ...r, score })
      else {
        prev.score += score
        prev.terms = [...new Set([...prev.terms, ...r.terms])]
      }
    }
  }
  add(search.search(q), 1)
  const syn = asksForC(q) ? '' : synonymQuery(q)
  if (syn) add(search.search(syn, { fuzzy: false, prefix: false }), 0.7)

  const name = normalize(q)
  for (const r of scores.values()) {
    if (r.level === 0 && normalize(r.pageTitle) === name) r.score *= EXACT_TITLE_BONUS
  }
  if (asksForC(q)) {
    for (const r of scores.values()) if (/^\/langage-c(\/|$)/.test(r.path)) r.score *= C_BONUS
  }

  const ranked = [...scores.values()].sort((a, b) => b.score - a.score)

  return (visits?.size ? rankByVisits(ranked, q, visits) : ranked)
    .slice(0, limit)
    .map((r) => ({
      id: r.id,
      path: r.path,
      anchor: r.anchor,
      url: r.anchor ? `${r.path}#${r.anchor}` : r.path,
      pageTitle: r.pageTitle,
      heading: r.heading,
      section: r.section,
      score: Math.round(r.score * 100) / 100,
      terms: r.terms,
      snippet: makeSnippet(r.level === 0 && r.description ? `${r.description} ${r.text}` : r.text, r.terms),
    }))
}

export function makeSnippet(text, terms = [], size = 160) {
  if (!text) return ''
  const folded = normalize(text)
  let pos = -1
  for (const t of terms) {
    const i = folded.indexOf(t)
    if (i !== -1 && (pos === -1 || i < pos)) pos = i
  }
  const start = Math.max(0, pos === -1 ? 0 : pos - 40)
  let snippet = text.slice(start, start + size)
  if (start > 0) snippet = '…' + snippet.replace(/^\S*\s/, '')
  if (start + size < text.length) snippet = snippet.replace(/\s\S*$/, '') + '…'
  return snippet
}
