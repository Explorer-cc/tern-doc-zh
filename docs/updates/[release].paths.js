import { readdirSync, readFileSync } from 'node:fs'

const versions = new URL('../../tern-update-logs/versions/', import.meta.url)
const order = new Intl.Collator('en', { numeric: true })

// The archive keeps the original for proofreading; readers see the Chinese column only.
function chineseBody(source) {
  const body = []
  for (const line of source.split(/\r?\n/)) {
    if (line.startsWith('|')) {
      const cell = line.match(/^\|((?:\\.|[^|\\])*)\|/)?.[1].trim()
      if (!cell) throw new Error(`Invalid release note row: ${line}`)
      if (cell !== '中文' && !/^:?-+:?$/.test(cell)) {
        body.push(`- ${cell.replaceAll('\\|', '|')}`)
      }
    } else if (/^#{2,3} /.test(line)) {
      body.push('', `#${line}`, '')
    } else if (line.startsWith('> ') && !line.startsWith('> Build ') && !line.startsWith('> [←')) {
      body.push('', line)
    }
  }
  return body.join('\n')
}

function oldBookmark(release, anchor) {
  const target = `./#${anchor}`
  return {
    params: { release },
    content: `<script setup>\nimport { onMounted } from 'vue'\nonMounted(() => location.replace('${target}'))\n</script>\n\n[查看更新日志](${target})`,
  }
}

export default {
  paths() {
    const files = readdirSync(versions)
      .filter(name => /^\d+\.\d+\.\d+\.md$/.test(name))
      .sort((a, b) => order.compare(b, a))

    const notes = ['# 更新日志']
    const pages = files.map(name => {
      const release = name.slice(0, -3)
      const source = readFileSync(new URL(name, versions), 'utf8')
      const date = source.match(/^# Tern \S+ \((\d{4}-\d{2}-\d{2})\)/m)?.[1]
      const build = source.match(/^> Build (`[^`]+`) · commit (`[^`]+`)/m)
      const metadata = date && build
        ? `${date} · 构建 ${build[1]} · 提交 ${build[2]}`
        : source.match(/\[官方变更日志\]\([^)]+\)/)?.[0]
      if (!metadata) throw new Error(`Missing release metadata in ${name}`)
      const anchor = `v${release.replaceAll('.', '-')}`
      // Keep existing #pending links at the newest release that contained those entries.
      if (release === '0.9.41') notes.push('<span id="pending"></span>')
      notes.push(`## ${release} {#${anchor}}`, metadata, chineseBody(source))
      return oldBookmark(release, anchor)
    })
    pages.push(oldBookmark('pending', 'v0-9-41'), { params: { release: 'index' }, content: notes.join('\n\n') })
    return pages
  },
}
