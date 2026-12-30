export interface WallTime {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
  millisecond: number
}

const DAY = 24 * 60 * 60 * 1000

const utcDate = (t: WallTime) => new Date(Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second, t.millisecond))

function weekYear(t: WallTime, french: boolean) {
  const date = Date.UTC(t.year, t.month - 1, t.day)
  const firstWeek = (year: number) => {
    const reference = Date.UTC(year, 0, french ? 4 : 1)
    const weekday = new Date(reference).getUTCDay()
    return reference - (french ? (weekday + 6) % 7 : weekday) * DAY
  }
  if (date >= firstWeek(t.year + 1)) return t.year + 1
  return date < firstWeek(t.year) ? t.year - 1 : t.year
}

function field(letters: string, t: WallTime, french: boolean) {
  const letter = letters[0]!
  const n = letters.length
  const pad = (value: number) => String(value).padStart(n, '0')
  const name = (options: Intl.DateTimeFormatOptions, part: Intl.DateTimeFormatPartTypes) =>
    new Intl.DateTimeFormat(french ? 'fr-FR' : 'en-US', { ...options, timeZone: 'UTC' }).formatToParts(utcDate(t)).find((p) => p.type === part)!.value
  const year = (value: number) => (n === 2 ? String(value % 100).padStart(2, '0') : pad(value))

  if (letter === 'y') return year(t.year)
  if (letter === 'Y') return year(weekYear(t, french))
  if (letter === 'M') {
    if (n <= 2) return pad(t.month)
    if (n <= 4) return name({ month: n === 3 ? 'short' : 'long', day: 'numeric' }, 'month')
  }
  if (letter === 'd' && n <= 2) return pad(t.day)
  if (letter === 'D' && n <= 3) return pad(Math.round((Date.UTC(t.year, t.month - 1, t.day) - Date.UTC(t.year, 0, 1)) / DAY) + 1)
  if (letter === 'E' && n <= 4) return name({ weekday: n === 4 ? 'long' : 'short' }, 'weekday')
  if (letter === 'H' && n <= 2) return pad(t.hour)
  if (letter === 'h' && n <= 2) return pad(t.hour % 12 || 12)
  if (letter === 'm' && n <= 2) return pad(t.minute)
  if (letter === 's' && n <= 2) return pad(t.second)
  if (letter === 'S' && n <= 3) return String(t.millisecond).padStart(3, '0').slice(0, n)
  if (letter === 'a' && n <= 3) return t.hour < 12 ? 'AM' : 'PM'
  return null
}

export function formatDate(format: string, time: WallTime, locale: DateLocale) {
  const unknown = new Set<string>()
  let quoted = false
  const text = format.replace(/''|'|([A-Za-z])\1*/g, (match) => {
    if (match === "''") return "'"
    if (match === "'") {
      quoted = !quoted
      return ''
    }
    if (quoted) return match
    const value = field(match, time, locale === 'fr_FR')
    if (value === null) unknown.add(match)
    return value ?? match
  })
  return { text, unknown: [...unknown], unclosed: quoted }
}

export function formatWarnings(format: string) {
  const letters = format.replace(/''|'[^']*'/g, ' ')
  const has = (pattern: RegExp) => pattern.test(letters)
  const warnings: string[] = []
  if (has(/Y/)) warnings.push("YYYY est l'année de la semaine : elle peut se tromper d'un an autour du 1er janvier. Écris yyyy.")
  if (has(/D/)) warnings.push("DD est le jour de l'année, de 1 à 366. Pour le jour du mois, écris dd.")
  if (has(/h/) && !has(/a/)) warnings.push('hh va de 01 à 12 : sans a pour AM/PM, on ne sait pas si c\'est le matin. Écris HH pour 24 heures.')
  if (has(/y+[-/. ]*mm(?!m)/) || has(/d+[-/. ]*mm(?!m)/)) warnings.push('mm est la minute. Pour le mois, écris MM.')
  return warnings
}
