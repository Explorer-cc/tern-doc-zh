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
      if (!date || !build) throw new Error(`Missing release metadata in ${name}`)
      const anchor = `v${release.replaceAll('.', '-')}`
      notes.push(`## ${release} {#${anchor}}`, `${date} · 构建 ${build[1]} · 提交 ${build[2]}`, chineseBody(source))
      return oldBookmark(release, anchor)
    })
    const pending = readFileSync(new URL('../pending.md', versions), 'utf8')
    notes.push('<section id="pending" aria-label="待核实版本的条目">', '<h2>待核实版本的条目</h2>',
      '以下条目来自软件内的更新说明，目前无法从逐版公告中确认所属版本。', chineseBody(pending), '</section>')
    pages.push(oldBookmark('pending', 'pending'), { params: { release: 'index' }, content: notes.join('\n\n') })
    return pages
  },
}
