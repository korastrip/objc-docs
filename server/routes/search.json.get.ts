import { parseDoc } from '#shared/search-core.mjs'

export default defineEventHandler(async () => {
  const storage = useStorage('assets:docs')
  const keys = (await storage.getKeys()).filter((k) => k.endsWith('.md'))
  const sections = []
  for (const key of keys) {
    const raw = await storage.getItem<string>(key)
    if (typeof raw !== 'string') continue
    sections.push(...parseDoc(key.replace(/:/g, '/'), raw).sections)
  }
  return sections
})
