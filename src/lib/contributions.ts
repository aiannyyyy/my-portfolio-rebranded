// My GitHub contribution graph (the green squares), read from the public profile fragment
// GitHub serves for it. It shows only a count per day: private work repos are included as
// numbers, never as names or code. Returns null (section hidden) if the format changes.

const URL = "https://github.com/users/aiannyyyy/contributions"

export type ContributionDay = { date: string; level: number; count: number }
export type Contributions = { total: number; weeks: (ContributionDay | null)[][] }

export function parseContributions(html: string): Contributions | null {
  const totalMatch = html.replace(/\s+/g, " ").match(/([\d,]+) contributions? in the last year/)
  if (!totalMatch) return null
  const total = Number(totalMatch[1].replace(/,/g, ""))

  // Tooltip text per cell id: "3 contributions on February 8th." / "No contributions on ..."
  const counts = new Map<string, number>()
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="(contribution-day-component-\d+-\d+)"[^>]*>\s*(No|\d+) contributions?/g)) {
    counts.set(m[1], m[2] === "No" ? 0 : Number(m[2]))
  }

  const weeks: (ContributionDay | null)[][] = []
  for (const m of html.matchAll(/<td\b[^>]*>/g)) {
    const tag = m[0]
    const id = tag.match(/\bid="contribution-day-component-(\d+)-(\d+)"/)
    const date = tag.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)
    const level = tag.match(/\bdata-level="([0-4])"/)
    if (!id || !date || !level) continue
    const row = Number(id[1]), col = Number(id[2])
    if (row > 6 || col > 53) continue
    weeks[col] ??= Array(7).fill(null)
    weeks[col][row] = { date: date[1], level: Number(level[1]), count: counts.get(`contribution-day-component-${row}-${col}`) ?? 0 }
  }
  const filled = weeks.filter(Boolean)
  if (filled.length < 20) return null
  return { total, weeks: filled }
}

export async function getContributions(): Promise<Contributions | null> {
  try {
    const res = await fetch(URL, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) })
    if (!res.ok) return null
    return parseContributions(await res.text())
  } catch {
    return null
  }
}
