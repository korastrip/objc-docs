type Entry = [score: number, last: number]

const STORAGE_KEY = 'visits'
const HALF_LIFE = 14 * 24 * 60 * 60 * 1000
const SAME_VISIT = 30 * 1000

function decayed([score, last]: Entry, now: number) {
  return score * 0.5 ** (Math.max(0, now - last) / HALF_LIFE)
}

function readEntries(): Map<string, Entry> {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    const valid = Object.entries(stored).filter(
      ([, entry]) => Array.isArray(entry) && entry.length === 2 && entry.every((n) => Number.isFinite(n) && n >= 0),
    )
    return new Map(valid as [string, Entry][])
  } catch {
    return new Map()
  }
}

export function recordVisit(path: string) {
  const entries = readEntries()
  const now = Date.now()
  const previous = entries.get(path)
  if (previous && Math.abs(now - previous[1]) < SAME_VISIT) return
  entries.set(path, [(previous ? decayed(previous, now) : 0) + 1, now])
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)))
  } catch {}
}

export function readVisits() {
  const now = Date.now()
  return new Map([...readEntries()].map(([path, entry]) => [path, decayed(entry, now)]))
}
