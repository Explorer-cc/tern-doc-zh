import { readdirSync, readFileSync } from 'node:fs'

const versions = new URL('../../tern-update-logs/versions/', import.meta.url)
const order = new Intl.Collator('en', { numeric: true })

export default {
  paths() {
    const files = readdirSync(versions)
      .filter(name => /^\d+\.\d+\.\d+\.md$/.test(name))
      .sort((a, b) => order.compare(b, a))

    const index = [
      '# 更新日志', '',
      '选择 Tern 版本，查看中文更新说明和对应的英文原文。', '',
      '[尚未逐版归档的软件内公告](./pending.md) 跨越多个版本，不计入下表。', '',
      '## 版本索引', '',
      '| 版本 | 发布日期 |', '| --- | --- |',
    ]
    const pages = files.map(name => {
      const release = name.slice(0, -3)
      const source = readFileSync(new URL(name, versions), 'utf8')
      const date = source.match(/^# Tern \S+ \((\d{4}-\d{2}-\d{2})\)/)?.[1]
      if (!date) throw new Error(`Missing release date in ${name}`)
      index.push(`| [Tern ${release}](./${name}) | ${date} |`)
      return {
        params: { release },
        content: source.replace('](../README.md)', '](/updates/)'),
      }
    })
    pages.push({ params: { release: 'index' }, content: index.join('\n') })
    return pages
  },
}
