// Fetches the real GitHub numbers for the profile and the portfolio:  GH_TOKEN=... node scripts/github-data.mjs
// Writes data/github.json. Nothing in it is estimated: every figure comes from GitHub's GraphQL API,
// and the streaks are counted from the per-day calendar it returns.
import { writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const login = process.env.GH_USERNAME || 'Richajha23'
const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN
if (!token) { console.error('Set GH_TOKEN to a GitHub token.'); process.exit(1) }

async function gql(query, variables = {}) {
  const r = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'profile-data' }, body: JSON.stringify({ query, variables }) })
  const j = await r.json()
  if (!r.ok || j.errors) throw new Error(JSON.stringify(j.errors || j))
  return j.data
}

const head = await gql(`query($login:String!){ user(login:$login){ name login createdAt followers{totalCount}
  contributionsCollection{ contributionYears }
  repositories(first:100, ownerAffiliations:OWNER, privacy:PUBLIC, orderBy:{field:PUSHED_AT,direction:DESC}){ totalCount nodes{
    name description url homepageUrl isFork stargazerCount forkCount pushedAt createdAt
    languages(first:10, orderBy:{field:SIZE,direction:DESC}){ edges{ size node{ name color } } } } } } }`, { login })
const U = head.user
const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 }
const cal = `contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount contributionLevel weekday } } }`

const years = {}
for (const y of [...U.contributionsCollection.contributionYears].sort()) {
  const d = await gql(`query($login:String!,$from:DateTime!,$to:DateTime!){ user(login:$login){ contributionsCollection(from:$from,to:$to){ ${cal} } } }`, { login, from: `${y}-01-01T00:00:00Z`, to: `${y}-12-31T23:59:59Z` })
  const c = d.user.contributionsCollection.contributionCalendar
  years[y] = { total: c.totalContributions, days: c.weeks.flatMap((w) => w.contributionDays).filter((x) => x.date.startsWith(String(y))).map((x) => [x.date, x.contributionCount, LEVEL[x.contributionLevel]]) }
}
const recent = (await gql(`query($login:String!){ user(login:$login){ contributionsCollection{ ${cal} } } }`, { login })).user.contributionsCollection.contributionCalendar
const last12 = { total: recent.totalContributions, days: recent.weeks.flatMap((w) => w.contributionDays).map((x) => [x.date, x.contributionCount, LEVEL[x.contributionLevel]]) }

// ---- streaks and milestones, counted from the days themselves ----
const today = last12.days[last12.days.length - 1][0]
const all = Object.values(years).flatMap((y) => y.days).filter((d) => d[0] <= today).sort((a, b) => (a[0] < b[0] ? -1 : 1))
let longest = { days: 0, from: null, to: null }, run = 0, runFrom = null, sum = 0, best = { date: null, count: 0 }, active = 0, first = null
const milestones = [], marks = [1, 50, 100, 200, 300, 400, 500, 750, 1000]
for (const [date, n] of all) {
  if (n > 0) {
    if (!run) runFrom = date
    run++
    active++
    first ||= date
    if (run > longest.days) longest = { days: run, from: runFrom, to: date }
    if (n > best.count) best = { date, count: n }
    for (const m of marks) if (sum < m && sum + n >= m) milestones.push({ kind: 'total', value: m, date, label: m === 1 ? 'First contribution' : `${m} contributions` })
    sum += n
  } else run = 0
}
// the current streak runs up to today, or up to yesterday when today has nothing yet
let current = { days: 0, from: null, to: null }
for (let i = all.length - 1; i >= 0; i--) {
  const [date, n] = all[i]
  if (n > 0) { current.days++; current.from = date; current.to ||= date }
  else if (date === today && !current.days) continue
  else break
}
if (longest.days > 1) milestones.push({ kind: 'streak', value: longest.days, date: longest.to, label: `Longest streak: ${longest.days} days` })
if (best.count) milestones.push({ kind: 'best', value: best.count, date: best.date, label: `Busiest day: ${best.count} contributions` })

const langs = {}
for (const r of U.repositories.nodes) if (!r.isFork) for (const e of r.languages.edges) { const l = (langs[e.node.name] ||= { name: e.node.name, color: e.node.color, bytes: 0, repos: 0 }); l.bytes += e.size; l.repos++ }
const langList = Object.values(langs).sort((a, b) => b.bytes - a.bytes)
const bytes = langList.reduce((s, l) => s + l.bytes, 0)
for (const l of langList) l.pct = Math.round((l.bytes / bytes) * 1000) / 10

const out = {
  fetchedAt: new Date().toISOString(), today,
  user: { login: U.login, name: U.name, createdAt: U.createdAt, followers: U.followers.totalCount, publicRepos: U.repositories.totalCount },
  stats: { total: sum, last12Months: last12.total, activeDays: active, firstContribution: first, currentStreak: current, longestStreak: longest, bestDay: best, perYear: Object.fromEntries(Object.entries(years).map(([y, v]) => [y, v.total])) },
  milestones, languages: langList,
  repos: U.repositories.nodes.map((r) => ({ name: r.name, description: r.description, url: r.url, homepage: r.homepageUrl || null, fork: r.isFork, stars: r.stargazerCount, pushedAt: r.pushedAt, languages: r.languages.edges.map((e) => e.node.name) })),
  years, last12,
}
await mkdir(path.join(root, 'data'), { recursive: true })
await writeFile(path.join(root, 'data', 'github.json'), JSON.stringify(out))
console.log(`${login}: ${sum} contributions in all, ${last12.total} in the last 12 months, current streak ${current.days}, longest ${longest.days} (${longest.from} to ${longest.to}), busiest day ${best.count} on ${best.date}, ${U.repositories.totalCount} public repositories`)
console.log('milestones:', milestones.map((m) => `${m.label} (${m.date})`).join('; '))
console.log('languages:', langList.map((l) => `${l.name} ${l.pct}%`).join(', '))
