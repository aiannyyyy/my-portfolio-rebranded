import { unstable_cache } from "next/cache"
import { projects } from "@/data"

// Live data for the "Live activity" section: whether each demo answers right now,
// and the latest merged pull requests from my public repos. Both refresh hourly.

const SITE_HOST = "johnadrian.dev"
const TIMEOUT_MS = 8000

// Only these public repos are listed. Work repos must never appear here,
// even if one is public by mistake.
export const SHIPPED_REPOS = ["my-portfolio-rebranded", "task-management-app"]
const GITHUB_USER = "aiannyyyy"

export type DemoStatus = { title: string; url: string; online: boolean }
export type DemoReport = { demos: DemoStatus[]; checkedAt: string }
export type ShippedItem = { title: string; repo: string; url: string; mergedAt: string }

export const demoTargets = projects
  .filter((p) => p.liveUrl && !p.liveUrl.includes(SITE_HOST))
  .map((p) => ({ title: p.title, url: p.liveUrl }))

async function pingOne(target: { title: string; url: string }): Promise<DemoStatus> {
  try {
    const res = await fetch(target.url, { cache: "no-store", redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS) })
    await res.body?.cancel()
    return { ...target, online: res.ok }
  } catch {
    return { ...target, online: false }
  }
}

// Cached as a whole, so each hourly check really opens every demo.
export const getDemoReport = unstable_cache(
  async (): Promise<DemoReport> => ({
    demos: await Promise.all(demoTargets.map(pingOne)),
    checkedAt: new Date().toISOString(),
  }),
  ["demo-report-v2"],
  { revalidate: 3600 },
)

// "feat: add x" -> "Add x", "Feat/book a call" -> "Book a call".
export function cleanPrTitle(title: string): string {
  const stripped = title
    .replace(/^(feat|fix|chore|docs|perf|ci|refactor|test|style|build)(\([^)]*\))?!?:\s*/i, "")
    .replace(/^(feat|fix|chore|docs)\//i, "")
    .trim()
  return stripped.charAt(0).toUpperCase() + stripped.slice(1)
}

export function parseShipped(body: unknown, limit = 5): ShippedItem[] {
  if (typeof body !== "object" || body === null) return []
  const items = (body as { items?: unknown }).items
  if (!Array.isArray(items)) return []
  const out: ShippedItem[] = []
  for (const raw of items) {
    const item = raw as { title?: unknown; html_url?: unknown; repository_url?: unknown; pull_request?: { merged_at?: unknown } }
    const repo = typeof item.repository_url === "string" ? item.repository_url.split("/").pop() ?? "" : ""
    const mergedAt = item.pull_request?.merged_at
    if (!SHIPPED_REPOS.includes(repo)) continue
    if (typeof item.title !== "string" || typeof item.html_url !== "string" || typeof mergedAt !== "string") continue
    if (!item.html_url.startsWith(`https://github.com/${GITHUB_USER}/`)) continue
    out.push({ title: cleanPrTitle(item.title), repo, url: item.html_url, mergedAt })
  }
  return out.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt)).slice(0, limit)
}

const SEARCH_URL =
  "https://api.github.com/search/issues?per_page=20&sort=updated&order=desc&q=" +
  encodeURIComponent(`is:pr is:merged author:${GITHUB_USER} ${SHIPPED_REPOS.map((r) => `repo:${GITHUB_USER}/${r}`).join(" ")}`)

export async function getRecentlyShipped(): Promise<ShippedItem[]> {
  try {
    const res = await fetch(SEARCH_URL, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return []
    return parseShipped(await res.json())
  } catch {
    return []
  }
}

export const repoLabel: Record<string, string> = {
  "my-portfolio-rebranded": "Portfolio",
  "task-management-app": "Task Management App",
}

// Server-side, in Philippine time, e.g. "Dec 5".
export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "Asia/Manila" }).format(new Date(iso))
}

export function formatCheckedTime(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" }).format(new Date(iso))
}
