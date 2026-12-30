import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const articlesDir = path.join(root, 'content', 'articles')

async function exists(filePath) {
  try {
    await stat(filePath)
    return true
  } catch {
    return false
  }
}

function parseFrontmatter(markdown) {
  if (!markdown.startsWith('---\n')) return null
  const end = markdown.indexOf('\n---\n', 4)
  if (end === -1) return null
  const block = markdown.slice(4, end)
  const values = {}
  let currentList = null
  for (const line of block.split('\n')) {
    const listMatch = /^  - (.+)$/.exec(line)
    if (listMatch && currentList) {
      values[currentList].push(listMatch[1].replace(/^"|"$/g, '').replace(/^'|'$/g, ''))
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
      if (value === 'null') value = null
      values[key] = value
    }
  }
  return values
}

const required = ['title', 'slug', 'summary', 'topic', 'publishedAt', 'status', 'featuredImage', 'tags']
const errors = []
if (!(await exists(articlesDir))) {
  errors.push('Ne postoi folder content/articles.')
} else {
  const files = (await readdir(articlesDir)).filter((name) => name.endsWith('.md'))
  const slugs = new Map()
  for (const name of files) {
    const filePath = path.join(articlesDir, name)
    const markdown = await readFile(filePath, 'utf8')
    const frontmatter = parseFrontmatter(markdown)
    if (!frontmatter) {
      errors.push(`${name}: Недостасува валидна YAML frontmatter област.`)
      continue
    }
    for (const field of required) {
      if (!(field in frontmatter) || frontmatter[field] === '' || frontmatter[field] === null && field !== 'featuredImage') {
        errors.push(`${name}: Недостасува задолжително поле "${field}".`)
      }
    }
    if (frontmatter.slug) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(frontmatter.slug)) {
        errors.push(`${name}: Slug мора да биде kebab-case со мали латинични букви и цифри.`)
      }
      if (slugs.has(frontmatter.slug)) {
        errors.push(`${name}: Дупликат slug "${frontmatter.slug}" веќе постои во ${slugs.get(frontmatter.slug)}.`)
      }
      slugs.set(frontmatter.slug, name)
    }
    if (!['draft', 'published'].includes(frontmatter.status)) {
      errors.push(`${name}: Полето "status" мора да биде "draft" или "published".`)
    }
    if (/Zamenete|Заменете/i.test(markdown)) {
      errors.push(`${name}: Текстот на содржината уште ги содржи примерните placeholder текстови.`)
    }
  }
}

if (errors.length) {
  console.error('Проверката на содржината не успеа:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}
console.log('Проверката на содржината успеа.')
