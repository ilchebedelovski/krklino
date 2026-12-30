import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const articlesDir = path.join(root, 'content', 'articles')
const generatedDir = path.join(root, 'generated')
const publicGeneratedDir = path.join(root, 'public', 'generated')

function topicSlug(title) {
  const transliteration = {
    а:'a', б:'b', в:'v', г:'g', д:'d', ѓ:'gj', е:'e', ж:'zh', з:'z',
    ѕ:'dz', и:'i', ј:'j', к:'k', л:'l', љ:'lj', м:'m', н:'n', њ:'nj',
    о:'o', п:'p', р:'r', с:'s', т:'t', ќ:'kj', у:'u', ф:'f', х:'h',
    ц:'c', ч:'ch', џ:'dz', ш:'sh',
  }
  return [...title.toLocaleLowerCase('mk')].map((character) => transliteration[character] ?? character)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function parse(markdown) {
  const end = markdown.indexOf('\n---\n', 4)
  const block = markdown.slice(4, end)
  const values = {}
  let currentList = null
  for (const line of block.split('\n')) {
    const item = /^  - (.+)$/.exec(line)
    if (item && currentList) {
      values[currentList].push(item[1].replace(/^"|"$/g, '').replace(/^'|'$/g, ''))
      continue
    }
    const match = /^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/.exec(line)
    if (!match) continue
    const [, key, raw] = match
    if (raw === '') {
      values[key] = []
      currentList = key
    } else {
      currentList = null
      let value = raw
      if (/^".*"$/.test(value) || /^'.*'$/.test(value)) value = value.slice(1, -1)
      values[key] = value === 'null' ? null : value
    }
  }
  const body = markdown.slice(end + 5).trim().split(/\n\s*\n/).filter(Boolean)
  return { values, body }
}

await mkdir(path.join(generatedDir, 'articles'), { recursive: true })
await mkdir(path.join(generatedDir, 'topics'), { recursive: true })
await mkdir(path.join(publicGeneratedDir, 'articles'), { recursive: true })
await mkdir(path.join(publicGeneratedDir, 'topics'), { recursive: true })
const names = (await readdir(articlesDir)).filter((name) => name.endsWith('.md'))
const all = []
for (const name of names) {
  const markdown = await readFile(path.join(articlesDir, name), 'utf8')
  const { values, body } = parse(markdown)
  all.push({
    title: values.title,
    slug: values.slug,
    summary: values.summary,
    topic: values.topic,
    publishedAt: values.publishedAt,
    status: values.status,
    featuredImage: values.featuredImage,
    tags: values.tags,
    body,
    evidence: [],
  })
}

const published = all.filter((article) => article.status === 'published')
const summaries = published.map(({ body, evidence, ...summary }) => summary)
const topics = new Map()
for (const article of published) {
  topics.set(article.topic, (topics.get(article.topic) ?? 0) + 1)
}
const topicEntries = [...topics].map(([title, articleCount]) => ({
  slug: topicSlug(title),
  title,
  description: `Јавни објави и евиденција за тема ${title}.`,
  articleCount,
}))

const searchIndex = [
  ...published.map((article) => ({
    type: 'article',
    title: article.title,
    summary: article.summary,
    topic: article.topic,
    slug: article.slug,
    href: `/novosti/${article.slug}`,
    publishedAt: article.publishedAt,
  })),
  ...topicEntries.map((topic) => ({
    type: 'topic',
    title: topic.title,
    summary: topic.description,
    topic: topic.title,
    slug: topic.slug,
    href: `/temi/${topic.slug}`,
    publishedAt: null,
  })),
]

const dashboard = {
  publishedUpdates: published.length,
  activeTopics: topicEntries.length,
  latestUpdate: published[0]?.title ?? null,
  explanation: published.length
    ? `Вкупно ${published.length} објави во ${topicEntries.length} активни теми.`
    : 'Моментално нема објавени активности.',
}

const artifacts = [
  [path.join(generatedDir, 'articles', 'index.json'), path.join(publicGeneratedDir, 'articles', 'index.json'), summaries],
  [path.join(generatedDir, 'articles', 'details.json'), path.join(publicGeneratedDir, 'articles', 'details.json'), published],
  [path.join(generatedDir, 'topics', 'index.json'), path.join(publicGeneratedDir, 'topics', 'index.json'), topicEntries],
  [path.join(generatedDir, 'search-index.json'), path.join(publicGeneratedDir, 'search-index.json'), searchIndex],
  [path.join(generatedDir, 'dashboard.json'), path.join(publicGeneratedDir, 'dashboard.json'), dashboard],
]

for (const [generatedPath, publicPath, value] of artifacts) {
  const json = `${JSON.stringify(value, null, 2)}\n`
  await writeFile(generatedPath, json)
  await writeFile(publicPath, json)
}
console.log(`Generated ${published.length} published article artifacts and ${topicEntries.length} topic artifacts.`)
