# 文本与代码

这些元素在屏幕上显示带样式的文本片段、Markdown、高亮代码、执行中的 Shell 命令、差异、原始终端输出和公式。标签和需要逐段设置样式的短行用 `text`，手写的 Markdown 内容用 `md`，文件或代码片段用 `code`，命令及其执行轨迹用 `shell`，变更用 `diff`，按终端显示方式呈现程序输出用 `ansi`，单个 TeX 公式用 `math`。

| 元素种类 | 构建器 | 绘制内容 |
| --- | --- | --- |
| [`text`](#text) | `tern.ui.text(spans)` | 可换行、截断行数或省略的带样式 span |
| [`md`](#md) | `tern.ui.md(text)` | omp 方言的 Markdown：提示框、表格、任务、数学、mermaid |
| [`doc`](#doc) | `tern.ui.node("doc", …)` | 用户可以阅读、就地编辑和评论的 Markdown 文档 |
| [`code`](#code) | `tern.ui.code(text, lang?, start?)` | 带高亮的代码块，可选行号和标记 |
| [`shell`](#shell) | `tern.ui.node("shell", …)` | Shell 命令及其实时执行轨迹：重新排版各条语句，逐条显示状态、退出码和耗时 |
| [`diff`](#diff) | `tern.ui.diff(text, path?)` | 带词级强调的统一或并排差异 |
| [`ansi`](#ansi) | `tern.ui.ansi(text)` | 迷你终端中的程序输出（SGR 颜色、OSC 8 链接） |
| [`rows`](#rows) | `tern.ui.node("rows", …)` | 固定宽度的预渲染终端行（迁移回退方案） |
| [`math`](#math) | `tern.ui.node("math", …)` | 单个排版后的 TeX 公式，行内或独立显示 |

它们都不绘制子节点：传入的子节点会被忽略。每个节点元素都是 `<div class="sf sf-<kind>" data-id="…">`，而[通用 props](index.md)（`key`、`tone`、`role`、`title`、`min`/`max`、`actions`、…）对每种 kind 都适用。这些 kind 中的文本使用终端等宽字体，字号和行高由 `--sf-fs`/`--sf-lh` 控制，并且可选中。

样式表可稳定使用的钩子：`.sf-<kind>`、`[data-id]`、`[data-role]`、`[data-tone]`、`[data-mark]`、`[data-href]`、`.sf-t-<token>` span 类、`.sf-link`、`.sf-fx-*`、`.tk-*`，以及区域的 `[data-surface]`。以下其他所有类都是 Tern 的内部结构：列出它们是为了方便你设置样式，但它们属于内部实现，版本之间可能改变。关于作用域和层叠，请参阅[视图样式](../styles/index.md)；关于 `--sf-c-*`、`--t1`…`--t4`、`--code-bg` 等变量，请参阅 [CSS 变量](../styles/variables.md)；关于样式表可使用的内容，请参阅[支持的 CSS](../styles/css.md)。

## 文本 kind 与文本 ops

`text`、`md`、`doc`、`code`、`ansi` 和 `math` 是*文本 kind*：它们的主要文本是 `text` prop，协议的 `text` 和 `splice` ops 会作用于该文本（`editor`、`input`、`shimmer` 和 `el` 也如此；参见[输入](input.md)、[动效](motion.md)和 [`el`](el.md)）。`shell`、`diff` 和 `rows` 不是文本 kind。

| 操作 | 效果 |
| --- | --- |
| `text append <s>` | 将 `s` 追加到 `text` 字符串（如果 `text` 不存在或不是字符串，则设置它） |
| `text replace <s>` | 将 `text` 设置为 `s` |
| `splice <at> <del> <s>` | 将 `text` 中偏移量 `at` 处的 `del` 个 UTF-16 单元替换为 `s`；范围超出文本或拆分代理对时会报错 |

插件永远不会发送 ops。插件返回完整视图；当某个文本 kind 的 `text` prop 相较上一个视图增加了后缀时，Tern 会将其作为 append 发送给渲染器（参见 [UI 构建器](../reference/ui.md#文本与代码)）。渲染器会让 append 的开销很低：`md` 只从最后一个发生变化的顶层块重新解析，`code` 保留未变行的高亮，`ansi` 只将新增尾部内容送入终端。流式追加只适用于 `text` prop：带有 `spans` 的 `text` 节点会绘制其 spans，并忽略 `text`。

## `text`

绘制一串带样式的 span。默认按词换行；也可以在任意位置换行、保持单行、限制行数，或从末尾、开头或中间截断。换行由 CSS 控制。截断行数和省略由 Tern 在布局后根据元素宽度计算：省略处以 `…` 结尾，且被省略的节点会将完整文本设为工具提示（`title`），除非你自行设置了 `title`。宽度改变时，Tern 会重新显示完整 spans、测量并重新省略。Span 可以引用来源（[引用](#引用)）。

**构建方式：** `tern.ui.text(spans)`（参见 [UI 构建器](../reference/ui.md#节点与文本片段)），它会生成 `{k = "text", p = {spans = …}}`。使用 `tern.ui.span`、`tern.ui.link` 和 `tern.ui.path` 构建 spans。也可以使用 `tern.ui.node("text", { text = "One style", wrap = "none" })`。

| 属性 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `spans` | `Spans`（span 表和字符串的列表） | 无 | 带样式的片段。`spans` 是列表时优先于 `text` |
| `text` | string | `""` | 纯文本，作为一个无样式 span。仅当 `spans` 不是列表时使用 |
| `wrap` | `"word"` \| `"char"` \| `"none"` | `"word"` | `word` 在词之间换行（长于行宽的词会按字符换行）；`char` 可在任意位置换行；`none` 让每个以 `\n` 分隔的行保持单行。未知值按 `word` 处理 |
| `truncate` | `"end"` \| `"start"` \| `"middle"` | `"end"` | 溢出文本的截断位置：`end` 保留开头（`abcd…`），`start` 保留结尾（`…wxyz`），`middle` 保留两端（`ab…yz`）。未知值按 `end` 处理。没有 `wrap` 或 `lines` 的 `truncate` 会让文本保持单行 |
| `lines` | integer | 无 | 限制为指定的可视行数，末行以 `…` 结束。`0` 表示不限制。`1` 保留一行 |
| `measure` | `"prose"` | 无 | `prose` 将行长限制为 80 个单元格，以便段落易读；否则文本填满可用宽度 |
| `spend` | `{ paid, subscription }` | 无 | 费用文本对应的账单数据：实付美元金额和订阅用量。手机上用一个合计值代替原文本，显示实付金额；如果还使用了订阅额度，则加星号 |
| `cite` | `"chip"` \| `"pill"` \| `"note"` | `"chip"` | 被引用 spans 的显示方式（参见[引用](#引用)）。未知值按 `chip` 处理 |
| `sources` | boolean | `note` 时为 `true`，否则为 `false` | 在文本下方绘制编号来源列表。文本适配时（`truncate`、`lines`、`wrap = "none"`）不绘制 |

进行适配时：

- 单行（`wrap = "none"`、`lines = 1` 或仅设置 `truncate`）：只有文本确实溢出时 Tern 才截断，并按 `truncate` 指定方式截断。
- 带换行的 `lines = N`：Tern 按 `wrap` 规则计算每行的单元格数（字体为等宽），保留适合 N 行的内容，去掉尾随空格并以 `…` 结尾（在末行内部：末行已满时会让出最后一个字符）。此时不适用 `truncate`：限制始终在末尾截断。
- `truncate = "middle"` 且某个 span 使用 `path` 样式时，会先去掉该 span 的完整前导目录（`Edited …/src/routes/users.ts`），若仍不足以适配，再截断整段文本的中间部分。
- 截断点落在 span 内时，会保留该 span 的样式，包括省略号。

```lua
local s = "Indexing the workspace for symbols and references"
ui.node("text", { truncate = "end", spans = { ui.span("end    ", "dim"), s } })
ui.node("text", { truncate = "start", spans = { ui.span("start  ", "dim"), s } })
ui.node("text", { truncate = "middle", spans = { ui.span("middle ", "dim"), s } })
ui.node("text", { truncate = "middle", spans = {
	ui.span("path   ", "dim"), ui.span("Edited ", "muted"),
	ui.span("app/server/src/routes/users.ts", "path"), ui.span(" +12", "ins num"),
} })
ui.node("text", { lines = 2, spans = { ui.span("lines=2 ", "dim"),
	s .. ", then warming the type cache for every open file." } })
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-fit.light.png" srcset="../assets/figures/elements-text-fit.light.png 2x" alt="同一句话分别从末尾、开头和中间截断；路径行缩短为 …/routes/users.ts；段落限制为两行并以省略号结尾">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-fit.dark.png" srcset="../assets/figures/elements-text-fit.dark.png 2x" alt="同一句话分别从末尾、开头和中间截断；路径行缩短为 …/routes/users.ts；段落限制为两行并以省略号结尾">
<figcaption>五个节点，宽度为 288px：<code>start</code> 也会截断标签，因为截断针对整段文本；路径行会优先移除目录。</figcaption>
</figure>

### 文本片段（span）

一个 span 是一个表；span 列表中的普通字符串表示无样式 span。

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `t` | string | 文本。空的 `t` 不绘制任何内容 |
| `s` | string | 以空格分隔的样式 token（见下文）。缺省或 `""` 表示普通样式。未知 token 不生成类（另见程序 token 的说明） |
| `href` | string | 将该 span 设为链接（见下文） |
| `title` | string | 文本片段的工具提示。链接自身的标题（链接地址）优先 |
| `fx` | `"shimmer"` \| `"pulse"` \| `"none"` | 动效。`shimmer` 在字符上扫过高亮；`pulse` 让 span 渐隐渐现。其他值均表示无动效 |
| `cite` | 来源表，或来源表列表 | 此片段引用的来源（参见[引用](#引用)）；标记紧随片段。带引用且 `t` 为空的 span 只绘制标记 |

`tern.ui.span(t, s)` 和 `tern.ui.link(t, href, s)` 会构建 `t`、`s` 和 `href`；你需要自行在返回的表上设置 `fx`。Span 用于 `text`，也用于所有接收 span props 的 kind（`card` 和 `section` 标题、`kv`、`table` 单元格、`badge` 等），因此此处的所有内容同样适用于它们。

### Span 样式 token

每个语义 token 都会在 span 上绘制为 `.sf-t-<token>` 类：

| 样式 token | 绘制内容 |
| --- | --- |
| `muted` | 低调文本：`--sf-c-muted` |
| `dim` | 更低调的文本：`--sf-c-dim` |
| `strong` | 主文本颜色（`--t1`）下的 600 字重 |
| `em` | 斜体 |
| `accent` | `--sf-c-accent` |
| `success` | `--sf-c-success` |
| `warning` | `--sf-c-warning` |
| `error` | `--sf-c-error` |
| `info` | `--sf-c-info` |
| `pending` | `pending` tone 的颜色（`--live`），用于等待某人响应的词，通常与 pending 圆点或徽标相邻 |
| `title` | 页面标题行中的标题：无衬线字体（Geist），`550 15px/1.3`，字间距 `-0.014em`，颜色为 `--t1` |
| `code` | 行内代码 chip：`--chip-bg` 上的 `--sf-c-code`、细线边框、圆角 |
| `mono` | 标识符（ID、哈希、版本、大小、时间）：沿用正文的字体，数字等宽（`font-variant-numeric: tabular-nums`） |
| `path` | 文件路径：`--sf-c-path`。含 `/` 的 span 会拆分为 `span.dir`（目录，直到最后一个 `/`，颜色为 `--sf-c-muted`）和文件名。`truncate = "middle"` 会按目录缩短路径 |
| `key` | 按键帽：带内边距，位于 `--l1` 上，颜色为 `--sf-c-key`。没有空格的按键 id（`ctrl+r`、`shift+enter`、`f5`）会按平台显示为按键帽（`⌃R`），并将 id 作为工具提示 |
| `link` | 链接颜色（`--sf-c-link`），但不会使其成为链接；真正的链接请使用 `href` |
| `num` | 代码中的数字：使用等宽数字和代码数字颜色 `--sf-c-num`。`kv` 值和文本中的数字请使用 `mono` |
| `ins` | 插入的文本：`--sf-c-ins` |
| `del` | 删除的文本：`--sf-c-del`，带删除线 |
| `mark` | 高亮（搜索匹配项、选中行）：着色背景，若已设置则使用 `--sf-mark-bg` |
| `typo` | 拼写错误的单词：带点下划线，颜色为 `--spelling-error-color`，与 Tern 文本字段标记拼写错误的方式相同 |
| `icon` | 采用图标度量的 Nerd Font 字形（宽 1.2em，使用带 Nerd 补丁的等宽字体，`aria-hidden`）。若下一个非空 span 不以空白开头，该 span 还会获得 `.gap`（小的右侧外边距） |
| `hide` | 不绘制（`display: none`），但仍保留在文本中 |

在使用 [`font: "sans"`](../protocol/surfaces.md#打开与关闭) 打开的 surface 区域内，`code` 文本片段和 Markdown 行内代码使用 12.5px 的终端等宽字体，这样无衬线文本中的代码仍保持等宽。`mono`、`num`、`path` 和 `key` 文本片段仍用无衬线字体（其中 `mono` 和 `num` 使用等宽数字）。无论区域如何设置，`title` 文本片段都使用无衬线字体。

你可以组合 token：`"strong error"`、`"muted path"`。即使多个 token 映射到同一类，该类也只出现一次。

文本含空格或不是以 `+` 连接的 id（`Esc to cancel`）的 `key` span 会原样绘制。

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-tokens.light.png" srcset="../assets/figures/elements-text-tokens.light.png 2x" alt="五行文本节点，每个词都按其命名的 span token 设置样式：muted、dim、strong、em、accent、link、success、warning、error、info、ins、del、num、mono、code、ctrl+r 按键帽、目录灰暗的路径、mark、typo、图标以及 strong error">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-tokens.dark.png" srcset="../assets/figures/elements-text-tokens.dark.png 2x" alt="五行文本节点，每个词都按其命名的 span token 设置样式：muted、dim、strong、em、accent、link、success、warning、error、info、ins、del、num、mono、code、ctrl+r 按键帽、目录灰暗的路径、mark、typo、图标以及 strong error">
<figcaption>每个词都是按其名称设置 token 样式的 span：<code>{t = "ctrl+r", s = "key"}</code>、<code>{t = "src/routes/users.ts", s = "path"}</code>，以及一个使用 <code>s = "icon"</code> 的文件夹字形。</figcaption>
</figure>

**任意文本中的图标。**若某个 span 不含 `icon` 样式，但包含私用区码点（U+E000–U+F8FF、平面 15 和 16：Nerd Font 图标），该码点会被拆分为单独 span，并沿用原 span 的样式并添加 `icon`。`md` 正文和编辑器中也会如此处理，因此 Nerd 字形不会与其后的文本重叠。

### 程序（主题）token

omp 主题的 token 名也可用作 span token。每个 token 会以主题中对应的颜色绘制（`--omp-<token>`，参见[主题 token 颜色](../styles/variables.md#主题令牌颜色)）；若不存在，则使用其映射到的语义 token 的颜色。omp 的 `accent`、`dim`、`muted`、`error`、`success` 和 `warning` 本身已经是语义 token。

| 样式 token | 映射为 |
| --- | --- |
| `text`, `customMessageText`, `syntaxVariable`, `toolOutput`, `userMessageText` | 普通（无类） |
| `borderAccent`, `customMessageLabel`, `mdListBullet`, `statusLineModel`, `syntaxFunction`, `thinkingMedium` | `accent` |
| `borderMuted`, `statusLineSep`, `thinkingOff` | `dim` |
| `border`, `mdCodeBlockBorder`, `mdHr`, `mdLinkUrl`, `mdQuote`, `mdQuoteBorder`, `statusLineOutput`, `statusLineSpend`, `statusLineUntracked`, `syntaxComment`, `syntaxOperator`, `syntaxPunctuation`, `thinkingText`, `thinkingMinimal`, `toolDiffContext` | `muted` |
| `thinkingXhigh`, `thinkingMax`, `toolDiffRemoved` | `error` |
| `statusLineCost`, `statusLineGitClean`, `statusLineStaged`, `syntaxString` | `success` |
| `bashMode`, `statusLineDirty`, `statusLineGitDirty`, `thinkingHigh` | `warning` |
| `pythonMode`, `statusLineContext`, `statusLineSubagents`, `syntaxKeyword`, `syntaxType`, `thinkingLow` | `info` |
| `mdCode` | `code` |
| `mdCodeBlock` | `code` |
| `mdHeading`, `toolTitle` | `strong` |
| `mdLink` | `link` |
| `statusLinePath` | `path` |
| `syntaxNumber` | `num` |
| `toolDiffAdded` | `ins` |
| `customMessageBg`, `selectedBg`, `statusLineBg`, `toolErrorBg`, `toolPendingBg`, `toolSuccessBg`, `userMessageBg` | 无：填充色不会给文本着色 |

Tern 不认识的 token（`s = "myTone"`）不会获得类或颜色。Span 中没有原始颜色。

### 链接

带 `href` 的文本片段会绘制为 `span.sf-link[data-href]`（链接颜色、指针光标、悬停时显示下划线），工具提示为 `<href>  ⌘-click to open`（Windows 和 Linux 上为 `Ctrl-click`）。按住 ⌘ 点击（Windows 和 Linux 上按住 Ctrl 点击）可打开链接。若 Tern 的“Open links with”设置为普通点击，普通点击也会打开链接，除非同时按住 ⇧，或点击结束了文本选择。

| `href` | 打开方式 |
| --- | --- |
| 带协议方案的 URL（`https://…`、`mailto:…`） | 通过窗口的链接处理机制打开，优先使用 `tern.route.link`（参见[路由](../guides/routing.md)） |
| `file://…` | 通过 Tern 的系统集成，在文件块中打开文件 |
| 无协议方案：路径（`./README.md`、`docs/a.md:12`、`../b.md#L3`、`src/a.rs:10-20`、`src/a.rs#L10-L20`、`~/x`、`C:\x`） | 先进行 `%XX` 解码；相对路径基于窗格的工作目录解析，使用窗格所在的主机；像 `file://` 链接一样在文件块中打开，并定位到指定行（范围则定位到首行）。如果此机器上不存在该路径，会显示一条指出解析后路径的浮动提示 |

`tern.ui.path(p, cwd)` 会构建一个链接到绝对 `file://` URL 的 `path` span。

### 引用

Span 可以引用其文字的来源。为其指定 `cite`（单个来源或来源列表）后，Tern 会在片段后绘制标记：默认是小型编号 chip，也可以是显示来源域名的 pill，或点线下划线加上标注上标数字，并在文本下方显示编号来源列表。适用于代理回答或摘要依赖网页、问题或文档，且读者应能在不离开窗格的情况下查证来源的情形。

| 来源字段 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `href` | string | 必需 | 来源地址；点击时打开。没有该字段的来源会被忽略 |
| `title` | string | `""` | 来源标题（悬停卡片、来源列表、可访问名称） |
| `n` | integer ≥ 1 | 按出现顺序 | 显示的编号。未指定编号的来源会按首次出现顺序使用下一个可用编号 |
| `site` | string | `href` 的主机名，去掉 `www.` | pill 显示的名称 |
| `snippet` | string | 无 | 在悬停卡片中显示的引文（最多两行） |

来源按其 `href` 首次出现的顺序在每个 `text` 节点内编号（相同 `href` 使用同一编号）；来源自己的 `n` 优先。节点的 `cite` prop 决定显示方式：

| `cite` | 显示方式 | 悬停卡片触发位置 |
| --- | --- | --- |
| `chip`（默认） | 片段后显示一个小型编号 accent chip，每个来源一个 | 每个 chip（对应来源） |
| `pill` | 显示第一个来源的域名 pill，带彩色圆点；更多来源显示 `+N` | pill（所有来源） |
| `note` | 片段下方显示点线，之后显示上标数字；下方列出来源 | 被引用片段（所有来源） |

普通点击标记、被引用片段（`note`）或来源行会像[链接](#链接)一样打开 `href`，不会向程序发送事件（按住 ⇧ 点击和结束文本选择的点击都不会打开链接）。指针停留在触发悬停卡片的元素上时，会显示一张含来源标题、URL 和摘录的卡片。复制文本（使用其 `copy` 操作或通过选择文本）时，每个被引用片段后都会保留 `[1]` 形式的标记。没有 `cite` 的 spans 不受影响。

引用只能通过指针操作：节点不会获得焦点。需要键盘操作的程序应自行列出来源（或启用 `sources`），并通过自身的按键处理器打开来源。

```lua
tern.ui.node("text", {
	cite = "chip",
	spans = {
		{
			t = "The lockfile drifted from package.json",
			cite = {
				title = "pnpm install — frozen lockfile",
				href = "https://pnpm.io/cli/install",
				snippet = "CI fails when the lockfile needs an update.",
			},
		},
		" after the bump, and ",
		{ t = "CI refuses frozen installs", cite = {
			{ title = "Frozen lockfile errors", href = "https://github.com/pnpm/pnpm/issues/7019" },
			{ title = "pnpm install", href = "https://pnpm.io/cli/install" },
		} },
		".",
	},
})
```

TSX 中相同的写法，以脚注形式显示来源列表：

```tsx
<text
   cite="note"
   spans={[
      { t: 'The lockfile drifted', cite: { title: 'pnpm install', href: 'https://pnpm.io/cli/install' } },
      ' after the bump.',
   ]}
/>
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-citations.light.png" srcset="../assets/figures/elements-text-citations.light.png 2x" alt="同一段文字展示三次：被引用片段后带编号 accent chip、域名 pill（其中一个显示 +1），以及带细实线下划线和上标数字">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-citations.dark.png" srcset="../assets/figures/elements-text-citations.dark.png 2x" alt="同一段文字展示三次：被引用片段后带编号 accent chip、域名 pill（其中一个显示 +1），以及带细实线下划线和上标数字">
<figcaption>三种显示方式：<code>chip</code>、<code>pill</code> 和 <code>note</code>（此处未显示来源列表）。</figcaption>
</figure>



<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-citations-sources.light.png" srcset="../assets/figures/elements-text-citations-sources.light.png 2x" alt="带细实线下划线和上标编号引用的段落，下方有一条细线和编号来源列表">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-citations-sources.dark.png" srcset="../assets/figures/elements-text-citations-sources.dark.png 2x" alt="带细实线下划线和上标编号引用的段落，下方有一条细线和编号来源列表">
<figcaption><code>cite = "note"</code> 会在文本下方绘制编号来源。</figcaption>
</figure>



### 动效

`fx = "shimmer"` 会在文本片段上扫过一条亮带，效果与 [`shimmer`](motion.md#shimmer) kind 相同（`--sh-lo`、`--sh-hi`、`--sh-mid` 设置三种颜色，默认分别为 `--t3`、`--t1`、`--t2`）。`fx = "pulse"` 会添加 `.sf-fx-pulse`（1.6 秒内不透明度从 1 → 0.45 → 1）。两者都会带有 `.sf-fx-<fx>`，并在重绘时保持文档时钟的相位。窗格隐藏时（`.sf-paused`），两种动效都会停止；shimmer 停止后，文本以自身的颜色显示。

**子节点：**无（忽略）。

**事件：**没有自身事件；`actions` 与任意节点相同。链接和引用点击由 Tern 处理，不会传给你的 `event`。

**样式：**

```html
<div class="sf sf-text nowrap" data-id="…" title="full text when cut">
	plain text
	<span class="sf-t-muted">Edited </span>
	<span class="sf-t-path sf-link" data-href="file:///…" title="file:///…  ⌘-click to open">
		<span class="dir">app/src/routes/</span>users.ts
	</span>
	<span class="sf-t-icon gap" aria-hidden="true"></span>
	<span class="sf-t-key" title="ctrl+r">⌃R</span>
	<span class="sf-fx-shimmer">Working…</span>
</div>
<div class="sf sf-text cite-chip" data-id="…">
	<span class="sf-cite" data-href="https://pnpm.io/cli/install">
		<span class="run">The lockfile drifted</span>
		<span class="mk">
			<span class="cp">[1]</span>
			<span class="n" role="link" data-href="https://pnpm.io/cli/install" aria-label="Source 1: pnpm install">1</span>
			<span class="pill" role="link" data-href="…" aria-label="Source: pnpm.io"><span class="dot" data-c="…"></span><span class="site">pnpm.io</span></span>
		</span>
	</span>
	after the bump.
	<div class="sf-cite-list" role="list"><div class="src" data-href="…"><span class="n">1</span><span class="url">…</span><span class="ttl">…</span></div>…</div>
</div>
```

没有 `href` 且无动效的无样式 span 会直接成为文本节点，而不是 `span`。

| 目标 | 选择器 |
| --- | --- |
| 节点 | `.sf-text` |
| 单行（`wrap = "none"` 或 `lines = 1`） | `.sf-text.nowrap` |
| 按字符换行 | `.sf-text.char` |
| 正文行长限制 | `.sf-text.prose` |
| 带样式的 span | `.sf-t-<token>` |
| 链接 span | `.sf-link`、`[data-href]`、`[data-href^="http"]` |
| 路径的目录及其位置（`:12`、`#L3`） | `.sf-t-path .dir`、`.sf-t-path .ln`（内部实现，可能改变） |
| 图标后跟文本 | `.sf-t-icon.gap` |
| 动效 | `.sf-fx-shimmer`、`.sf-fx-pulse` |
| 引用显示方式 | `.sf-text.cite-chip`、`.cite-pill`、`.cite-note` |
| 被引用 span：其文字和标记 | `.sf-cite[data-href]`、`.sf-cite .run`、`.sf-cite .mk`（内部实现，可能改变） |
| 仅用于复制的 `[1]` 文本（不可见） | `.sf-cite .cp`（内部实现，可能改变） |
| 编号 chip 或上标 | `.sf-cite .n[data-href]`（内部实现，可能改变） |
| 域名 pill | `.sf-cite .pill`、`.pill .dot[data-c]`、`.pill .site`、`.pill .more`（内部实现，可能改变） |
| 引用悬停卡片 | `.sf-hovercard.sf-cite-card`、`.src`、`.head`、`.dot`、`.ttl`、`.url`、`.snip`（内部实现，可能改变） |
| 来源列表 | `.sf-cite-list`、`.src[data-href]`、`.n`、`.url`、`.ttl`（内部实现，可能改变） |

变量：每个带颜色的 token 都有对应的 `--sf-c-<token>`（`muted`、`dim`、`accent`、`success`、`warning`、`error`、`info`、`code`、`path`、`key`、`link`、`num`、`ins`、`del`），以及 `--sf-mark-bg`、`--spelling-error-color`、`--sh-lo`/`--sh-mid`/`--sh-hi`。参见 [CSS 变量](../styles/variables.md)。

```lua
local ui = tern.ui

local function header(run)
	local file = ui.path(run.file, run.cwd)
	local line = ui.text({
		ui.span("Edited ", "muted"),
		file,
		ui.span(" +" .. run.added, "ins num"),
		ui.span(" −" .. run.removed, "del num"),
	})
	local p = line.p or {}
	p.truncate = "middle" -- one line; drops directories of the path first
	line.p = p
	return line
end

local busy = ui.span("Indexing…", "muted")
busy.fx = "shimmer"
return ui.col({ header(state.run), ui.text({ busy }) })
```

## `md`

通过 kit 的 Markdown 视图以 omp 方言绘制 Markdown，并使用终端等宽字体。源文本会拆分为顶层块，每块各自绘制为一个 `div.md`；更新时只重新解析源内容变化的块（链接引用定义发生变化时则全部重新解析）。长文档的开销仍然很低：远离视口的块不会布局，并保留其上次的高度（首次显示前使用估算高度）；长代码围栏中的行组以及长列表中的条目（停止流式生成后）也如此。查找和复制仍可访问完整源文本。

**图片。**`![alt](src)` 图片由 Tern 而非程序解析：窗格旁的文件（或绝对路径、`file://`、`~/`）、`data:` URI 或 `http(s)` 地址会在 UI 线程之外读取和解码，并以图片的自然大小显示，宽度不会超过栏宽（位于另一台主机上的文件会通过该主机读取）。Tern 无法读取的来源会保留 chip，即图片图标和 alt 文本，并以来源作为工具提示。

HTML 的 `<img src="…" alt="…" title="…" width="…" height="…">` 标签也会显示为图片，既可嵌在正文行内，也可单独组成一个块（整段只有这类标签）。属性不区分大小写，顺序不限，可带或不带引号，HTML 实体会解码。`width` 和 `height` 使用 CSS 长度，支持纯数字或 `px`、`%`（宽度相对于栏宽，高度相对于窗口高度）、`vw`、`vh`、`ch`、`em`，其他值一律忽略。只指定一边时，另一边按图片比例缩放；两边都指定时，图片按原比例缩放到指定的框内。图片宽度始终不超过栏宽。在 README HTML 中（如 `<p align="center"><a href="…"><img …></a></p>`，见下文的方言说明），图片的显示方式相同；没有 `src` 的标签不显示任何内容。来源地址以 GitHub 的 `#gh-dark-mode-only` 或 `#gh-light-mode-only` 结尾时，图片只在对应的外观模式下显示。查找和复制都按标签原文处理；复制为 HTML 时会得到保留原尺寸设置的 `img`。

**构建方式：** `tern.ui.md(text, opts?)`（`opts` 包括下文的 `cwd`、`run`、`icons`、`head`；参见 [UI 构建器](../reference/ui.md#文本与代码)），或 `tern.ui.node("md", { text = src, stream = true })`。

| 属性 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `text` | string | `""` | Markdown 源文本 |
| `stream` | bool | `false` | 表示源文本仍在接收：最后一个块为暂定状态（`.streaming`），可能是尚未闭合的围栏或列表。其最后一个元素以 86% 不透明度绘制，尾随段落、标题或列表项末尾会显示脉动的 accent 光标。尚未闭合的 mermaid 围栏会显示为代码，直到围栏闭合或 `stream` 关闭，因此未完成的图表绝不会参与布局。窗格正在显示该节点时，新收到的文本会像打字一样匀速出现（`pace` 功能）：每秒 30 步，每步至少显示 3 个字符，且不少于待显示字符的八分之一，因此即使一次涌入大量文本，约一秒内也能追上进度。链接目标、公式和表格行都会一次完整显示。关闭 `stream` 时，以及恢复屏幕后首次绘制节点时，都会直接显示全部内容 |
| `marks` | `Spans` | 无 | 在正文中每次出现字面文本的位置，用对应的文本片段替代。每次优先选择位置最靠前的匹配；起始位置相同时选择最长的匹配。omp 用它在已发送的提示中呈现标签、技能和提及项。`href` 为 `agent://<id>` 或 `job://<id>` 的标记会显示为实时更新的标签而非链接，以图标和颜色表示其 `status`（`failed`、`queued`、`running`、`done`、`stopped`）。点击时，`md` 节点会发送 `action` 事件 `fleet.thread`，以该 ID 作为 `value` |
| `cwd` | string | 窗格的目录 | Shell 代码块的 Run 按钮执行命令时使用的目录。`~` 表示主目录，相对路径以窗格目录为基准。如果路径在该位置不对应任何目录，Run 会报错（`Couldn't start: no folder …`） |
| `run` | bool | `true` | `false`：Shell 代码块不提供 Run 按钮（用于程序不信任的文本） |
| `icons` | bool | `false` | 代码块标题栏使用图标（`.code-icon`）：Run 显示为播放图标（运行期间变成 Stop 的停止图标），Copy 显示为复制图标，复制后变成对勾。按钮文字用作工具提示和无障碍名称。卡片带有 `.head-icons` |
| `head` | `hover` \| `always` | `hover` | `hover`：悬停或聚焦时显示代码块标题栏（手机上无法悬停，因此始终显示）；`always`：标题栏始终显示，在文档流中位于代码上方。标题栏常显时，卡片带有 `.head-shown` |

### 方言

| 功能 | 语法 | 绘制内容 |
| --- | --- | --- |
| CommonMark | 标题、段落、强调、链接、图片、列表、引用、分隔线、代码 | 常见元素。原始 HTML 保持为字面文本（块使用 `div.md-html`），但 `<img>` 标签会显示为图片（见上文的图片说明） |
| README HTML | `<p align="center">`、包裹 Markdown 的 `<div align="center">` … `</div>`、`<a href><img></a>`、`<picture>`、`<h1>`–`<h6>`、`<details>`/`<summary>`、`<table>`、`<ul>`/`<ol>`、`<br>`、`<b>`、`<em>`、`<code>`、`<kbd>`、`<sub>`/`<sup>`；注释 | 按 GitHub 显示 README 的方式绘制：HTML 块绘制为包含常见元素的 `div.md-markup`，容器 `div.md-div` 通过 `.md-center` / `.md-right` / `.md-left` 对齐（带对齐设置的元素若起止标签各自独占一行，中间的块也按此方式对齐）。详情区域 `div.md-details` 通过 `div.md-summary` 切换，除非指定 `open`，否则默认折叠（`<details><summary>…</summary>` 块后接 Markdown，再接 `</details>`，即可折叠这段 Markdown，折叠时带有 `.md-shut`）。行内标签配对后绘制为链接、强调和代码；注释不显示。含其他标签的 HTML 保持为字面文本（`div.md-html`、`span.md-ihtml`） |
| 标题锚点 | `[Setup](#setup-guide)` | 标题按 GitHub 的规则生成短标识（slug），以 `h-` 加短标识作为 `id`；链接指向重名标题时，依次加上 `-1`、`-2` 等后缀。`#fragment` 链接会将窗格滚动到对应标题 |
| 标题 5 和 6 | `#####`、`######` | `h4.h5`、`h4.h6`（没有 `h5`/`h6`） |
| 换行 | 段落内的每个行尾，在终端中绘制 Markdown 时与 omp 一样（CommonMark 会将这些行合并）；行尾两个空格或 `\` 也可换行 | `span.br` |
| GFM 表格 | 竖线、`:---:` 对齐 | `div.tbl > table > thead + tbody`；对齐方式作为行内 `text-align` |
| 严重性 pill | 单元格内容恰为 `high`、`medium` 或 `low`（任意大小写） | `span.sev.<level> > i + text` |
| 任务列表 | `- [ ]`、`- [x]` | `ul.tasks > li.task`（已勾选时为 `.done`，其文本带删除线），只读方框 `span.cb[role=checkbox]`（勾选时为 `.on`） |
| 删除线、自动链接 | `~~x~~`、裸 URL（`http://`、`https://`、`file://`、`www.`）和电子邮件地址 | `del`、链接 |
| 提示框 | 首行是 `[!NOTE]`、`[!TIP]`、`[!IMPORTANT]`、`[!WARNING]` 或 `[!CAUTION]`（不区分大小写）的引用 | `div.callout.<kind> > .co-ic + div.co-body`；warning 和 caution 使用 `--warn` 着色并显示警告图标，其余使用 `--accent` 着色并显示信息图标 |
| 数学 | 行内 `$…$`、`\(…\)`；独立显示 `$$…$$`、`\[…\]`、`\begin{env}…\end{env}` 块 | 在 `currentColor` 中排版为 `svg`，外层为 `span.math`（`.display`）或 `div.math-display`；公式排版失败时显示标题为错误内容的 `code.math-err`。包装元素将 TeX 存入 `data-tex`，选择文本会复制为 `$tex$` / `$$tex$$`。直接位于思考区段（设置了 `chatPart = "thought"` 或使用 omp 的 `omp.thinking…` 角色的区段；参见[聊天功能](../protocol/documents.md#chat-capabilities)）下的 `md` 不解析数学公式：模型在输出思考过程时会写出 Shell 的 `$VAR` 变量，因此公式定界符按普通文本处理 |
| 代码围栏 | ```` ```lang ```` | `div.code > div.code-head（语言 + Copy）+ pre > code`，背景为 `--code-bg`，每行一个 span，并使用 `.tk-*` 类高亮（参见 [`code`](#code)）。标题仅在悬停或聚焦时显示于块的右上角。标签为小写的围栏语言；若未指定则为 `text` |
| Mermaid | ```` ```mermaid ```` | `figure.mfig[data-m] > div.mfig-head（图标、“mermaid · <kind>”、Source、Copy、Open）+ div.mfig-body`，图表按自然尺寸显示；宽图表可横向滚动 |
| 颜色色样 | 代码 span 中的十六进制颜色 | 在其前显示 `span.chip` 颜色 chip |
| 文件路径 | 正文中的路径或完整代码 span，可带位置：`` `crates/x/y.rs:10-20` ``、`src/a.ts#L4`、`./b.md:3:7` | 带链接的 `path` span：`span.sf-t-path.sf-link[data-href]`（目录 `.dir` 和位置 `.ln` 呈低调样式，文件名为粗体），像路径 `href` 一样在对应行打开文件。仅可识别为文件的文本才会链接：需要分隔符或位置，以及扩展名（`src/a.rs`、`keys.rs:12`；不会匹配 `ui.now`、`and/or`、`styles/*.css`）。Markdown 链接中的文本仍属于该链接 |
| Nerd 图标 | 私用区码点 | `icon` spans（参见 [Span 样式 token](#span-样式-token)） |

正文（段落、标题、列表项、单元格中的文本）会经由与 `text` 相同的 span 路径绘制。

**思考正文。** 直接位于思考区段下的 `md` 会把各块绘制成沿一条线排列的步骤（`div.sf-md.sf-rail > div.sf-step`，每个步骤在线上对应一个圆点）。只含一段粗体文字的段落（`**Checking the cache**`）开启一个步骤，后续段落是该步骤的正文；其他段落各自构成一个步骤；列表、代码或表格并入前一个步骤。以“Still ”开头的段落会省略这个前缀，并将紧随其后的字母大写（“Still writing the parser…”显示为“Writing the parser…”）。连续重复的步骤只显示一次：标题相同，或忽略末尾的 `.` 或 `…` 后段落相同，就视为重复，不论是否带“Still ”。步骤标题后会显示环形加载指示器和小号的重复次数（`span.sf-step-rep`）；如果思考内容还在流式传入，且这是最新步骤，指示器就会旋转。流式接收期间，所有步骤都保持展开（`.sf-step-open`），这样内容只会随写入而增长。接收完成后，所有步骤再保持展开 0.8 秒，随后仅最新步骤保持展开，较早的步骤折叠到只显示标题，行数上限由 Tern 的 *Thought lines* 设置决定（默认一行）。点击步骤标题，或在标题上按 Enter 或 Space，可展开或折叠步骤；查找会展开包含匹配项的步骤。展开或折叠时，高度会在四分之一秒内平滑变化；开启减少动态效果后则没有动画。

**用户设置。** “Markdown headings”（默认是 Annotated）是 Tern 设置，并非 prop。Annotated：每个标题都使用正文大小、600 字重和 `mdHeading` 颜色，前面带低调的 `#`…`######` 标记（`::before`、`--t4`）。Annotated 会为区域添加 `.sf-h-annotated`。Sized：`h1`–`h3` 分别是 20/17/15px 的无衬线标题。“Markdown colors”也是 Tern 设置，默认值为 Automatic，即在 Reader 和 Spine 中使用 Plain，在 Console 中使用 Theme。Theme 分别用主题的 `mdHeading`、`mdCode` 和 `mdListBullet` 颜色绘制标题、行内代码和列表项目符号，并为区域添加 `.sf-md-theme`；Plain 则用正文颜色绘制这些元素。“Open links with”设置决定普通点击是否打开链接，与文本片段中的链接相同。

**复制。** 代码块的 Copy 按钮（`.code-copy`，位于悬停或聚焦时显示的标题中）会将代码放入剪贴板。Mermaid 图示的 Open 按钮（`.mfig-open`）或对图示的点击会放大显示图表；完整 SVG 图示绘制完成后，点击其图示也会放大显示。SVG、3D 和 Mermaid 图示的围栏完整后，Source（`.mfig-source`）会以围栏代码（`pre.mfig-src`）替代图示，直到再次按下；Copy（`.mfig-copy`）会将该代码放入剪贴板。复制选区时会原样复制选中的 Markdown 源文本，并用空行与一同复制的前后文本隔开。若选区从块的正文开头起始，就会带上块的语法标记（标题的 `#`、列表项的标记、引用的 `>`）。若选区截到链接、强调文本或行内代码的一部分，就会复制整个行内元素。若选区包含围栏或表格的全部文本、延伸到其外部，或跨越表格的多行，就会复制整个围栏或表格，包括围栏的语言标识；否则只原样复制内部选中的内容。

**运行。** 在 `main` 中，若 Tern 可以运行程序的命令（仅限 macOS 和 Linux 上的本机程序，不包括通过 `ssh` 访问的程序），且节点的 `run` 不为 `false`，`sh`、`shell`、`bash` 或 `zsh` 围栏就会在 Copy 之前提供 Run 按钮（`.code-run`）。Run 会在节点的 `cwd` 指定的目录中（未指定时用窗格目录）通过相应的 Shell（`sh -c …`）启动代码，输入为空，输出通过管道传送（不使用分页器或终端提示），并流式显示在代码下方：迷你终端显示最后 16 行（上方的“N earlier lines”显示其余部分），状态和时间显示在下方信息行。运行期间按钮会变成 Stop，停止操作会中断命令（`SIGINT`；如果两秒内未结束则再执行 kill）。命令结束后，信息行会说明结束方式（Done、`exit N`、Stopped）并显示耗时和 Clear 按钮；Run 会在原输出位置重新运行命令。仍在接收内容的围栏（流式尾部）暂不提供 Run。输出只供 Tern 使用：程序看不到它；代码块离开记录时输出会消失（运行中的命令也会结束）。

**子节点：**无（忽略）。

**事件：**没有自身事件；`actions` 与任意节点相同。Copy、Open、Run 和链接点击均由 Tern 处理。

**样式：**

```html
<div class="sf sf-md" data-id="…">
	<div class="md">
		<h2 id="h-…">Setup</h2>
		<p>Run <code>make</code> first.</p>
	</div>
	<div class="md streaming">
		<div class="callout warning"><svg class="co-ic">…</svg><div class="co-body"><p>…</p></div></div>
		<div class="code">
			<div class="code-head"><span>rust</span><button class="btn sm quiet code-copy">Copy</button></div>
			<pre><code><span><span class="tk-keyword">fn</span> main() {}</span></code></pre>
		</div>
	</div>
</div>
```

| 目标 | 选择器 |
| --- | --- |
| 节点 | `.sf-md` |
| 一个顶层块（片段） | `.sf-md .md`（内部实现，可能改变） |
| 暂定的流式尾部 | `.sf-md .md.streaming` |
| 标题 | `.sf-md .md :is(h1, h2, h3, h4)`、`h4.h5`、`h4.h6` |
| Annotated 标题 | `.sf-h-annotated .sf-md .md h2` |
| 列表、任务 | `ul`、`ol`、`li > .li-t`、`ul.tasks`、`li.task`、`li.task.done`、`.cb`、`.cb.on` |
| 表格 | `.tbl`、`table`、`th`、`td`、`.sev.high`/`.medium`/`.low` |
| 提示框 | `.callout`、`.callout.note`/`.tip`/`.important`/`.warning`/`.caution`、`.co-ic`、`.co-body` |
| 代码围栏 | `.code`、`.code-head`、`.code-copy`、`pre code`、`.tk-*` |
| 可运行围栏 | `.code.runnable`、`.code.ran`、`.code.running`、`.code.failed`、`.code-run`、`.code-out`、`.code-out-foot`、`.code-out-state[data-tone]`、`.code-out-time`、`.code-out-clear` |
| Mermaid | `.mfig`、`.mfig-head`、`.mfig-open`、`.mfig-body` |
| 数学 | `.math`、`.math.display`、`.math-display`、`code.math-err` |
| 图片 | `.md-img`、`.md-img.framed`、`.md-img-frame`、`.md-img-alt` |
| 行内代码、色样 | `code`、`.chip`、`.swatch` |

所有内部选择器都属于 kit 的 Markdown DOM（内部实现，可能改变）。块之间相隔 `0.5 × --sf-lh`（在 `.sf-md` 上使用 `gap`）。变量：`--code-bg`、`--chip-bg`、`--t1`…`--t4`、`--accent`、`--warn`、以及 `--tk-*` 颜色。

````lua
local ui = tern.ui

local doc = ui.node("md", {
	text = [[
## Release

> [!WARNING]
> Tag only from `main`.

- [x] changelog, see [notes](https://example.com)
- [ ] tag `v1.4.0`

| Check | Risk |
| --- | :---: |
| Migrations | high |
| Docs | low |

Energy: $E = mc^2$, accent `#7c5cff`.

```rust
fn main() { println!("ship"); }
```
]],
	stream = state.generating,
})
return { main = ui.col({ doc }) }
````

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-md.light.png" srcset="../assets/figures/elements-text-md.light.png 2x" alt="带标记的 ## Release 标题、warning 提示框、含一个已勾选且带删除线项的任务列表、带 high 和 low 严重性 pill 的表格、带颜色色样 chip 的行内数学公式，以及高亮的 Rust 围栏">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-md.dark.png" srcset="../assets/figures/elements-text-md.dark.png 2x" alt="带标记的 ## Release 标题、warning 提示框、含一个已勾选且带删除线项的任务列表、带 high 和 low 严重性 pill 的表格、带颜色色样 chip 的行内数学公式，以及高亮的 Rust 围栏">
<figcaption><code>stream</code> 关闭时的显示效果。悬停时会显示围栏语言标签和 Copy 按钮。</figcaption>
</figure>

## `doc`

用户可以阅读 Markdown 文档、选中文本、就地编辑和添加评论，例如审阅计划或审批草稿。文档的正文样式与放在相同位置的 `md` 节点一致（文本元素也带有 `.sf-md`）。容器高度受限时，文档可独立滚动，评论卡片随文本一起滚动。只有当 `hello` 回复的 `kinds` 列出 `doc` 时，才能发送这种节点。

**阅读。** 不在编辑状态时，文档文本和其他 surface 文本一样可以选中，用复制快捷键即可复制选区；按键照常传给程序。mermaid 围栏和 `md` 节点中一样显示为图表（带有 Source 切换按钮和 Copy 按钮）；编辑时显示源代码。

**编辑**（`edit: true`）。双击即可用 Tern 的富文本 Markdown 编辑器就地编辑，插入光标位于双击处（添加 `.editing`，发出 `editing` 事件），不会先选中单词。编辑期间，文档像聊天中获得焦点的网页一样接收键盘输入：可输入文字、使用方向键、⌫ 和 Enter、撤销和重做、全选、复制、剪切、粘贴（Tern 的 Paste 也会粘贴到文档中）、使用输入法组合输入，以及使用编辑器的格式设置按键组合。按 Escape 会结束编辑，该按键不会传给程序；在文档外按下鼠标也一样。Tern 自身的按键组合（命令面板、标签页）仍然有效。暂停输入 300 ms 后，Tern 会通过 `change` 事件将修改后的完整源文本发给程序；结束编辑时则立即发送。

**评论**（`comment: true`）。非空选区保持不变 300 ms 后，选区上方会出现一个带 Comment 按钮的小型玻璃质感气泡。点击 Comment 会在页边与选区所在行对齐的位置打开草稿卡片，输入框自动获得焦点（Enter 保存，⇧Enter 换行，Esc 取消）；撰写草稿期间，选区带有底色。保存时会发送 `comment` 事件，草稿仍留在原处并淡化显示，直到 `comments` 中出现 `quote` 和 `at` 都与之相同的评论，草稿才会变成这条评论。`comments` 中的每条评论都会给引用的文本加上底色（使用 `--ink-pen`，没有时用 `--warn`），并在文档右侧 240 px 宽的页边显示一张卡片。卡片顶部与引文第一行顶部对齐，必要时向下移到上一张卡片下方 8 px 处。点击带底色的引文会激活对应卡片，点击卡片也会激活对应引文（两者都带有 `.active`，引文底色加深）；激活的卡片保持与原行对齐，其他卡片为它让出位置。点击卡片上的评论文字可在输入框中编辑（按 Enter 发送带评论 ID 的 `comment` 事件）；点击悬停时出现的 × 会发送 `uncomment`。如果正文中已找不到引文，评论就会失去关联：卡片排在页边最前面，淡化显示（`.orphan`），正文中没有对应的底色。

**构建方式：** `tern.ui.node("doc", { text = src, edit = true, comment = true, comments = notes })`。

| 属性 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `text` | string | `""` | Markdown 源文本（omp 方言）。如果新的 `text` 与文档当前显示的内容相同，则不做改动（这是文档自身 `change` 事件的回传，因此光标和滚动位置不变）。若不同，则只替换有差异的部分，尽量保留光标和滚动位置 |
| `edit` | bool | `false` | 允许用户编辑：双击即可从双击处开始编辑。关闭时文档只读（仍可选择文本），正在进行的编辑也会结束 |
| `comment` | bool | `false` | 非空选区保持不变时显示 Comment 气泡 |
| `comments` | `[{id, quote, at?, note}]` | `[]` | 要显示的评论：`id` 是字符串，`quote` 是评论所针对的文本，`at` 是其首字符在 `text` 中的 UTF-16 偏移量，`note` 是评论内容。若 `text` 在 `at` 处包含引文，就使用该位置；否则取引文首次出现的位置；若仍找不到，评论就失去关联 |
| `jump` | `{heading, n}` | 无 | 将序号为 `heading` 的标题滚动到文档顶部（按文档顺序从 0 开始计数，包含所有层级）。`n` 用于统计请求次数，每个新的 `n` 都会再次触发滚动 |
| `label` | string | `"Document"` | 文本的无障碍名称 |

与协议中其他位置一样，偏移量以 UTF-16 码元为单位。

**子节点：** 无（忽略）。

**事件**（每个事件都带有 `sf` 和节点 ID `id`）：

| 事件 | 触发时机 |
| --- | --- |
| `{"ev":"change","id","text"}` | 用户修改文档后，暂停输入 300 ms 时发送，结束编辑时立即发送。`text` 是修改后的完整源文本 |
| `{"ev":"editing","id","on"}` | 开始（`on: true`）或结束编辑 |
| `{"ev":"comment","id","quote","at","note"}` | 为选区添加新评论：`quote` 是选区对应的源文本，`at` 是它在用户所见源文本中的 UTF-16 偏移量（在此之前的修改会先发出） |
| `{"ev":"comment","id","comment","note"}` | 修改了评论 `comment`（`comments` 中的一个 ID）对应的评论内容 |
| `{"ev":"uncomment","id","comment"}` | 删除了评论 `comment` |

**键盘操作**（编辑时）：

| 按键 | 作用 |
| --- | --- |
| 输入文字、⌫、⌦、Enter、Tab、方向键 | 编辑和移动方式与 Tern 的 Markdown 编辑器相同（Enter 延续列表，Tab 将列表项嵌套到下一级） |
| 撤销、重做（⌘Z、⇧⌘Z） | 撤销和重做文档中的修改 |
| ⌘C、⌘X、⌘V、⌘A | 复制、剪切、粘贴、全选 |
| ⌘B、⌘I、… | 编辑器的格式设置按键组合 |
| Esc | 结束编辑（程序收不到此按键） |

在卡片的输入框中，Enter 保存，⇧Enter 换行，Esc 取消。

**样式：**

```html
<div class="sf sf-doc editing margin" data-id="…" data-role="…">
	<div class="sf-doc-scroll">
		<div class="sf-doc-text sf-md" role="document" aria-label="Document">
			<div class="md">…the editor's Markdown DOM…</div>
		</div>
		<div class="sf-doc-hls"><div class="sf-doc-hl active"></div><div class="sf-doc-hl"></div></div>
		<div class="sf-doc-over"><div class="sf-doc-sel"></div><div class="sf-doc-caret on"></div></div>
		<div class="sf-doc-margin" role="complementary" aria-label="Comments">
			<div class="sf-doc-card active" data-id="c1">
				<div class="sf-doc-note">Why not reuse the cache?</div>
				<button class="sf-doc-del" aria-label="Delete comment">×</button>
			</div>
			<div class="sf-doc-card draft"><textarea class="sf-doc-field" aria-label="Comment"></textarea>…</div>
		</div>
	</div>
	<div class="sf-doc-bubble on"><button class="sf-doc-bubble-comment">Comment</button></div>
</div>
```

| 目标 | 选择器 |
| --- | --- |
| 节点、编辑状态、带页边的状态 | `.sf-doc`、`.sf-doc.editing`、`.sf-doc.margin` |
| 滚动容器 | `.sf-doc-scroll` |
| 文本（适用 `.sf-md` 的正文规则） | `.sf-doc-text`、`.sf-doc-text .md` |
| 引文底色 | `.sf-doc-hl`、`.sf-doc-hl.active` |
| 插入光标、选区、输入法组合输入 | `.sf-doc-caret`、`.sf-doc-sel`、`.sf-doc-preedit` |
| 页边及其中的卡片 | `.sf-doc-margin`、`.sf-doc-card`、`.active`、`.orphan`、`.draft`、`.saved`（已发送的草稿） |
| 卡片的评论文字、输入框和 × | `.sf-doc-note`、`.sf-doc-field`、`.sf-doc-del` |
| Comment 气泡 | `.sf-doc-bubble`、`.sf-doc-bubble.on`、`.sf-doc-bubble-comment` |

变量：`--sf-doc-ink`（引文底色，使用 `--ink-pen`，没有时用 `--warn`）、`--sf-doc-margin`（页边宽度，240 px）。节点内的所有内容都属于内部实现，可能改变。

```lua
local ui = tern.ui

return {
	main = ui.col({
		ui.node("doc", {
			text = state.plan,
			edit = true,
			comment = true,
			comments = { { id = "c1", quote = "reuse the cache", at = 112, note = "Measure first" } },
		}),
	}),
}
```

## `code`

使用 Tern 的高亮器绘制代码块，可选行号和标记行。高亮会在后台对完整文本运行，因此多行字符串和注释的着色正确；颜色载入前，行会显示为普通文本。未换行的行会在块内横向滚动。代码块始终保持完整源文本的高度，但只挂载视口附近的行。未换行时每行高度固定为一行；换行后则保留换行后的实际高度。超过 4,096 字节的行只绘制前 4,096 字节（在字符边界处截断），随后以低对比度显示“… N more characters”（`span.sf-elided`）；只有绘制出的部分会被高亮和标记。

**预览。** `preview = { lines = N }` 会将高于 N 个绘制行的代码块限制为前 N 行（换行行按多行计），并在底部显示渐隐（类 `clamped`）；正文之后有一个显示“K more lines”（“1 more line”）的 `button.sf-code-more`。仅挂载限制范围内的行（并保留通常的额外视口范围）；展开后其余行才会挂载，未换行的行仍可横向滚动。按钮会在原位展开代码块（再次点击“Show less”可折叠）；新的 `preview` 值会重置此状态。在可折叠的 `card`、`section` 或 `tool` 容器内，预览只在该容器折叠时生效：容器展开后显示完整代码块并隐藏按钮；容器折叠时，按钮显示“Expand”，点击会展开该容器（触发 `toggle` 事件，与点击标题栏相同），而不是只展开代码块。

**渐变洗色。**标记的 `wash`（数字列表）会沿与 `heat` 相同的十级琥珀到红色渐变为行着色；每个值都是限制在 0–1 范围内的分数（非数字值按 0 处理）。单个值会为整行统一着色；多个值会从左至右渐变，并在各值间均匀分布色标，因此一行可并列显示两个评分器的结果。它会替代 `heat` 的纯色洗色以及该行 tone 的底色；`heat` 仍会设置概览条和折叠行 sparkline 中的行条。空列表不绘制任何内容；所有分数均为 0 时，即使设置了 `heat`，行也保持原样。标记带有 `wash` 但没有 `tone` 时，不绘制 tone 条。

**折叠。**每个 `folds`（`from`/`to`，表示行号栏中的首末行号）都会将其中各行绘制为一行（`.sf-fold`）：显示代码字体的 `label`（默认是 `… [lines {from}-{to}]`；单行时为 `… [line {from}]`）、折叠行标记 `heat` 的迷你图，随后是 `note`（字符串或 spans）。点击折叠行会在原位展开，并在标题行（`.sf-fold.open`）下方绘制各行及其标记（标记仅在展开后生效）；标题行先显示行号，如果给定了 `label`，则随后显示该标签。再次点击标题行可重新折叠（聚焦折叠行后按 Enter 或 Space 也可切换）；展开折叠区域中绘制的行带有 `.folded`（已关闭的折叠区域不绘制其中的行）。折叠区域内有查找匹配时会自动展开。Tern 会按首行号跨 `text` 或 `folds` 更新保留每个折叠区域的展开状态；`open = true` 只会展开此前未绘制过的折叠区域（此前未有折叠区域以该行开头）。与之前的折叠区域重叠或超出文本范围的折叠区域会被丢弃。`tone = "error"` 会给行着色；任何 tone 都会给说明文字着色。`hovercard` 是指针停留在折叠行时显示为卡片的节点树，与通用 [`hovercard`](index.md) prop 相同。

**概览。**`overview = true` 会在行上方绘制一条概览带（`.sf-code-map`）：每行一个条形，其高度对应该行标记的 `heat`、颜色对应标记的 tone；其下方显示覆盖折叠区域以外行的带状区域；并显示跟随滚动的当前视口行范围括号。点击或拖动概览带会滚动代码块至对应行。

**摘录。** `nums` 为每行单独指定行号（每行文本对应一个整数，且必须严格递增），取代从 `start` 开始计数；适用于从较长文件中选取搜索命中及其上下文。行号未接续前一行时，会在该行上方添加 `…` 行（`.sf-gap`），位于行号栏中并与行号对齐，让摘录仍保持为一个整体并可横向滚动。相邻的两条搜索匹配项（`accent` 标记）之间不插入这种分隔行，这样不含上下文的匹配项读起来就像一张列表。标记和折叠区域使用这些行号。如果 `nums` 的长度与文本行数不同或未递增，则忽略它，行号改从 `start` 开始计数。

**构建方式：** `tern.ui.code(text, lang, start)`（参见 [UI 构建器](../reference/ui.md#文本与代码)）；给定 `start` 时还会设置 `numbers = true`。也可以使用 `tern.ui.node("code", { text = src, path = "src/main.rs", wrap = true })`。

| 属性 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `text` | string | `""` | 代码 |
| `lang` | string | 无 | 按语言名或扩展名选择语法（`"rust"`、`"lua"`、`"ts"`）。优先于 `path`。未指定 `lang` 和 `path` 时按普通文本显示 |
| `path` | string | 无 | 文件路径：未指定 `lang` 时按文件名选择语法，并显示含文件图标、暗色目录和文件名的标题（工具提示为路径）。不指定 `path` 时不显示标题 |
| `numbers` | bool | `false` | 显示行号 gutter |
| `start` | integer | `1` | 首行行号 |
| `nums` | 整数列表 | 无 | 逐行指定行号，必须严格递增，取代 `start`；行号跳跃处显示 `…` 行，但两条搜索匹配项之间除外（参见摘录） |
| `marks` | `{line, tone?, heat?, wash?, ranges?}` 列表 | 无 | 标记行。`line` 使用行号栏中的行号（从 `start` 开始，或由 `nums` 指定）；`start` 之前或 `nums` 中不存在的行会被忽略。`tone` 是[色调](index.md)之一（默认 `accent`；未知 tone 按 `accent` 处理）；行上会出现色调标记条，行号也使用该色调；除 `accent` 外的色调还会给行着色。`accent` 标记（搜索匹配项）无论主题中的 accent 颜色如何都保持低调，因此一串搜索匹配项不会看起来像差异；未标记行则会淡化至半透明。`heat` 是 0 到 1 的分数（会限制到该范围），以十级琥珀到红色渐变为行着色，从无底色逐步增强，替代色调底色（`wash`，参见渐变洗色，会替代它）；带有 `heat` 或 `wash` 但没有 `tone` 的标记不绘制标记条；在含 `accent` 标记的块中，只会淡化其文本，不会淡化洗色背景。`ranges` 是该行中的 `{{start, end}, …}` 字节范围（不含结束位置），会以更浓的底色绘制，例如用于搜索匹配项 |
| `wrap` | bool | 遵循用户设置 | 对长行软换行，而非横向滚动。未指定时遵循 Tern 的“Wrap code”设置（默认开启），该设置也适用于 Markdown 代码围栏 |
| `preview` | `{lines = N}` | 无 | 在渐隐效果下限制为前 N 个绘制行，并显示“K more lines”按钮（参见预览）。若 `lines` 为小数则截断；小于 1 或结构不同则表示不预览 |
| `folds` | `{from, to, label?, note?, tone?, open?, hovercard?}` 列表 | 无 | 折叠行范围，展开前绘制为单行（参见折叠）。按序排列且不得重叠 |
| `overview` | bool | `false` | 在行上方显示概览条（参见概览） |

高亮 token 类，来自 kit 的高亮器：

| 类 | 颜色变量 | 常见 token |
| --- | --- | --- |
| `.tk-comment` | `--tk-comment` | 注释 |
| `.tk-doc` | `--tk-doc` | 文档注释（`///`、`/** */`、文档字符串） |
| `.tk-keyword` | `--tk-keyword` | 关键字 |
| `.tk-function` | `--tk-function` | 函数名 |
| `.tk-macro` | `--tk-macro` | 宏、属性、装饰器（`println!`、`#[derive]`、`@sealed`） |
| `.tk-variable` | `--tk-variable` | 变量 |
| `.tk-property` | `--tk-property` | 字段、属性、对象和配置键、标记语言属性名 |
| `.tk-string` | `--tk-string` | 字符串、行内代码 |
| `.tk-escape` | `--tk-escape` | 字符串中的转义字符和格式占位符、标记语言实体 |
| `.tk-number` | `--tk-number` | 数字 |
| `.tk-constant` | `--tk-constant` | `true`、`None`、`nil`、具名常量、枚举成员 |
| `.tk-type` | `--tk-type` | 类型 |
| `.tk-tag` | `--tk-tag` | 标记语言标签名（HTML、JSX、XML） |
| `.tk-heading` | `--tk-heading` | 标记语言标题 |
| `.tk-link` | `--tk-link` | 标记语言链接文本和目标 |
| `.tk-operator` | `--tk-operator` | 运算符 |
| `.tk-punct` | `--tk-punct` | 标点符号 |
| `.tk-inserted` | `--tk-inserted` | 插入行（diff 语法） |
| `.tk-deleted` | `--tk-deleted` | 删除行（diff 语法） |

相同类也用于给 `md` 围栏、`diff` 和 `editor` 代码着色。覆盖 `--tk-*` 变量即可一次性重新着色所有内容。

**子节点：**无（忽略）。

**事件：**没有自身事件；`actions` 与任意节点相同。预览展开属于 Tern 的本地状态。

**样式：**

```html
<div class="sf sf-code numbers wrap clamped" data-id="…" style="--sf-gw:…">
	<div class="sf-code-head"><svg class="ico">…</svg><span class="sf-code-path" title="src/main.rs"><span class="dir">src/</span><span class="name">main.rs</span></span></div>
	<div class="sf-code-body">
		<div class="sf-code-lines">                   <!-- the mounted lines only -->
			<div class="sf-ln mk" data-tone="warning">
				<span class="sf-gut" aria-hidden="true">12</span>
				<span class="sf-lt"><span class="tk-keyword">let</span> x = <span class="sf-em">42</span>;</span>
			</div>
		</div>
	</div>
	<button class="sf-code-more" title="Show all lines" aria-expanded="false">14 more lines<svg class="ico chev">…</svg></button>
</div>
```

| 目标 | 选择器 |
| --- | --- |
| 节点 | `.sf-code` |
| 带行号、换行 | `.sf-code.numbers`、`.sf-code.wrap` |
| 含 `accent` 标记（未标记行会淡化） | `.sf-code.matches` |
| 标题（没有 `path` 时隐藏） | `.sf-code-head`、`.sf-code-head.sf-hidden`（内部实现，可能改变） |
| 标题中的路径 | `.sf-code-path`、`.sf-code-path .dir`、`.sf-code-path .name`（内部实现） |
| 滚动正文、行 | `.sf-code-body`、`.sf-code-lines`（内部实现） |
| 预览限制 | `.sf-code.clamped > .sf-code-body`（`max-height: var(--sf-clamp)`，content-box，底部渐隐） |
| 更多/更少按钮 | `.sf-code-more`、`.sf-code-more.open`（已展开）、`.sf-code-more.sf-hidden`（内部实现） |
| 行 | `.sf-ln`（内部实现） |
| 标记行 | `.sf-ln.mk`、`.sf-ln[data-tone="error"]` |
| 行的 heat 档位（`0`–`10`；可能没有 `.mk`） | `.sf-ln[data-heat="7"]` |
| 洗色行（由 `wash` 或大于 0 的 `heat` 设置；背景为 `--wash`） | `.sf-ln.wash` |
| `nums` 跳跃处的 `…` 行 | `.sf-ln.sf-gap`（内部实现） |
| gutter、行文本 | `.sf-gut`、`.sf-lt`（内部实现） |
| 被截断行的说明 | `.sf-elided`（内部实现） |
| 标记范围 | `.sf-ln.mk .sf-em` |
| 折叠行及展开状态（其标题） | `.sf-fold`、`.sf-fold.open`、`.sf-fold[data-tone="error"]`（内部实现） |
| 展开折叠区域中的一行 | `.sf-ln.folded`（内部实现） |
| 概览条 | `.sf-code-map`（内部实现） |
| Token | `.tk-*` |

变量：`--sf-gw`（gutter 宽度，根据位数设置为行内样式）、`--sf-clamp`（限制行的高度，在 `.sf-code-body` 上设置为行内样式）、`--tc`（来自 `data-tone` 的 tone 颜色）、`--code-bg`（块背景）、`--l1`（边框和标题分隔线）、`--t3`/`--t4`、`--sf-lh`、`--sf-tab`（每个 tab 止位的列数）、`--tk-*`。

```lua
local ui = tern.ui

local block = ui.code(state.source, nil, 40) -- numbers from 40
block.p.path = "src/server.lua"
block.p.marks = {
	{ line = 42, tone = "error", ranges = { { 16, 21 } } }, -- `sockt`
	{ line = 45, tone = "warning" },
}
return { main = ui.col({ block }) }
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-code.light.png" srcset="../assets/figures/elements-text-code.light.png 2x" alt="Lua 代码块标题有文件图标和 src/server.lua，行号为 40 到 46；第 42 行带红色标记条和底色，sockt 一词着色更浓；第 45 行带黄色标记条和底色">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-code.dark.png" srcset="../assets/figures/elements-text-code.dark.png 2x" alt="Lua 代码块标题有文件图标和 src/server.lua，行号为 40 到 46；第 42 行带红色标记条和底色，sockt 一词着色更浓；第 45 行带黄色标记条和底色">
<figcaption>使用七行 <code>state.source</code> 的示例。由于 <code>lang</code> 为 nil，因此语法由 <code>path</code> 决定。</figcaption>
</figure>

带折叠、洗色和概览条的评分行：

```lua
local ui = tern.ui

local block = ui.code(state.output, nil, 1)
block.p.overview = true
block.p.marks = {
	{ line = 1, tone = "accent", heat = 0.9, wash = { 0.9, 0.3 } },
	{ line = 2, heat = 0.2, wash = { 0.2, 0.6 } },
	{ line = 7, heat = 0.7 }, -- folded below, still hot
}
block.p.folds = {
	{
		from = 3, to = 9, label = "… [lines 3-9]", note = "7 lines below the cutoff", tone = "error",
		hovercard = ui.text("Line 7 scored 0.9, under the cutoff of 1"),
	},
}
return { main = ui.col({ block }) }
```

## `shell`

紧凑的 **Raw ↔ Pseudo** Shell 可视化视图。默认使用类似 Python 的 Pseudo 视图；Raw 视图保留原始命令文本。两种视图与 ANSI 共用 Host 端提供的标准 `ShellVizPresentation`。pi-shell 在编译时保留实际的语法节点，并生成各行内容、源代码链接和回放状态。JavaScript Host 端和 Tern 都不解析 Shell 语法；未经编译的部分原样保留。节点不会收到原始语法存档或执行日志。

节点本身不绘制边框、背景填充或标题栏。在运行框（角色为 `omp.run` 的 `col`）中，它充当**命令区**，占据普通 `code` 命令的位置，后面是运行框自身的输出区和底栏。节点仅在首行代码的右端显示一个小型 Raw/Pseudo 切换开关和菜单按钮（首行会为它们留出空间）。菜单（`menu` 元素的弹出层）包含 Color、Inline vars、Idioms、Effects、Unwrap、Split 和 Inspect。失败标记 `×` 和播放指针位于命令区的左内边距中，因此代码起始位置与普通命令对齐；长行换行后沿用原行的缩进。仅设置 `inspector: true` 时才有回放控件、回放消息和回放输出；界面不显示事件计数器。

```lua
return {
	main = tern.ui.col({
		tern.ui.node("shell", {
			key = "command",
			presentation = state.presentation,
			cwd = state.cwd,
		}),
	}),
}
```

先检查 `supports("shell")`；不支持此元素的 Host 端可以改用 `code`，并设置 `lang = "bash"`。

| 属性 | 含义 |
| --- | --- |
| `presentation` | 必填，类型为下文的 `ShellVizPresentation` |
| `cwd`、`lang` | 命令的工作目录和 Shell 语言元数据 |
| `inspector` | 默认为 `false`；开启后挂载回放控件、回放消息和回放输出，并允许用户在命令左侧栏中显式选择命令 |
| `replayEpoch` | 单调递增的 UI 代次值。只有显式执行定位、重置、返回实时状态，或在播放结束后按 Play 从头播放时才会改变。正常播放推进、变速、暂停或继续以及 Step 都不会改变它 |
| `liveOrigin` | 仅在本次挂载期间确实观察到实时执行时设置，加载历史记录时绝不设置。这样即使第一份快照中的命令已经执行完毕，也能显示快速命令的余辉 |
| `stream` | 命令文本仍在流式传入时为 `true`：最后一行尚未定稿，插入光标标出当前写入位置，预览随之移动。与 `md` 的 `stream` 类似 |
| `steps` | 设为 `true` 时，命令会变成输出流选择器：凡是有关联执行节点的片段（依次取 `executionNode`、`node`、所在行的 `node`）都会变成按钮，发出 `select:<that node>`；悬停时，同一步骤的所有片段都会加上底色。带 `expanded` 的标签仍只发出 `expand:<node>`。此模式没有详情面板和左侧栏检查按钮；提示、副作用和注记都以工具提示显示。选中后显示什么由 Host 端决定（omp 显示该步骤的输出） |
| `focus` | Host 端当前展示输出的步骤所对应的执行节点键。相应片段会加上底色和下划线（`.sv-focus`、`aria-current`）。`focus` 改变时，即使各行内容都没变，也会重新标记这些片段 |
| `preview` | `{lines}`：用 Expand 按钮将命令预览限制为指定的显示行数（换行也计入）。预览窗口跟随当前定位点，并在其前后各保留两行：`stream` 期间跟随写入位置，命令运行期间跟随播放指针，结束后定位到第一条失败的命令，否则回到顶部。向下滚动时，窗口上方会固定显示包含首个可见行的作用域起始行（`for`、`if` 等），从最内层开始，最多占预览行数的三分之一。在已折叠的工具或卡片内，按钮会展开该容器；在其他位置则就地展开预览，随后提供“Show less”按钮。切换开关和菜单始终在首个可见行上；展开的容器和检查器会显示所有行。与普通命令一样，omp 传入 `{lines: 6}` |

**代码和源代码链接。** 正常点击和拖动代码只会进行普通文本选择，不会选中 AST 节点、绘制下划线或边框，也不会打开详情。悬停时只在分栏的**另一侧** 窗格中轻微高亮对应内容。可展开的标签和变量注记仍需用指针或键盘显式操作。检查器在命令左侧栏提供一个小按钮，用于查看完整命令详情，无需把代码文本变成按钮。Raw 始终使用单窗格；Pseudo 遵循 Split 设置。所有范围都以原始最外层脚本的 **UTF-16 `[lo, hi)`** 区间表示，以字面量形式嵌套的脚本也会映射到该坐标系。渲染器每行最多移除一个表示行结构的末尾 LF（或 CRLF）；有意保留的空行和 heredoc 内部的换行不受影响。

**执行与动效。** 只有实际正在执行的可执行叶节点保持全亮，播放指针只有一个；非活动文本片段保持**相同的语法色相**，但不透明度更低。在本次运行出现第一条保留记录之前（`timeline.length` 为 0），即便尚未开始的执行轨迹报告了 `executing`，也不会调暗任何内容。不透明度只在叶级文本片段上应用一次，不会在外层行上重复应用。作用域的结构性语句会弱化显示；执行成功的命令不带标记，失败的命令显示 `×`，即使管道或列表整体成功，其中失败的部分也会标出。整行汇总的失败状态只作为后备：如果已经能看到失败的部分，就不会再加一个标记。数据生成端省略 `exit 0` 和低于 5ms 的耗时，并用图标表示分支和迭代情况。

一个可执行区域结束后，会在**恰好 500ms** 内从全亮渐变至非活动状态的不透明度。余辉以实际命令（用 `executionNode` 标识，两者相同时用 `node`）及其 `executedAtNs`/`executionSeq` 为标识。即使命令在数据生成端的两帧之间开始并结束，也会留下余辉。重绘或局部更新某行不会让余辉重新开始。显式定位或重置会切换代次，重新确定余辉的时间基准；挂载历史记录时不会为早已结束的命令播放动画。执行记录稳定后，最后一道余辉消退时，整份记录恢复到正常的阅读亮度。回放仍由 Host 端控制，这种本地渐隐效果绝不会拖延命令执行。

**变量注记。** Raw 和 Pseudo 都只绘制 `row.annotations`，将注记放在各作用域中每个变量最近一次赋值的位置旁。紧凑的 `name = value` 注记以浅色显示。悬停、点击或用键盘激活后，可以查看保留下来的完整值、作用域、赋值语句和源代码详情。再次赋值会移动注记，回放则会将其移回。分栏中的原文一侧绝不显示注记。`presentation.watches` 是状态和位置的权威数据，**不是** 单独的显示条。找不到赋值位置时，使用专门的“Unlocated variable setters”行，绝不借用其他命令的锚点。只更新注记时，行的标识保持不变。

**输出。** 普通卡片本身从不绘制输出：输出只在运行框自身的输出区（`ansi`，角色为 `omp.tool.bash.output`）显示一次。回放光标停留在某个位置时，Host 端用 `presentation.output` 填充该区域。检查器则自行显示 `presentation.output`，即截至当前回放位置实际可见的 stdout/stderr，包括明确标为无归属的字节。Host 端会同步回退变量值、代码状态、赋值位置和输出。

### 展示数据的传输格式 {#presentation-wire-schema}

TypeScript SDK 导出以下类型。实时更新时，各 ID 保持不变。`node` 和 `range` 标识源代码中的 token，供选择和交叉链接使用；如果控制这些 token 的原生命令与源节点不同，`executionNode` 就标识该命令。失败标记和完成后的余辉都依据执行标识显示，不会给每个参数各加一个标记。只有 Pseudo 分栏请求显示原文窗格时，`original` 才不为空。

```typescript
type ShellVizView = "raw" | "pseudo";
type ShellVizLayer = "color" | "inline" | "idioms" | "effects" | "unwrap";
interface ShellVizPreferences {
  view: ShellVizView;             // default: pseudo
  layers: Record<ShellVizLayer, boolean>;
  split: boolean;
  cursor?: number;                // absent = live; N retained records applied
  playing: boolean; speed: number;
  selectedNode?: string;          // opaque native unit:source:node identity
  expandedNodes: string[];
}
interface ShellVizSegment {
  text: string; style?: string;   // space-separated semantic tokens
  node?: string; range?: [number, number];
  executionNode?: string;        // governing command; node still selects source
  tip?: string; expanded?: string;
  language?: string;              // embedded language already tokenized by host
  state?: "pending" | "running" | "ok" | "fail" | "skipped";
  active?: boolean;              // precise currently executing leaf
  executedAtNs?: number; executionSeq?: number; // actual latest CmdEnd identity
}
interface ShellVizEffect {
  kind: "network" | "write" | "destructive" | "secret" | "privilege" | "background";
  glyph: string; label: string; why: string;
}
interface ShellVizRow {
  id: string; depth: number;
  node?: string; range?: [number, number];
  role?: "stmt" | "head" | "mid" | "tail" | "raw" | "context" | "document";
  state?: "pending" | "running" | "ok" | "fail" | "skipped";
  active?: boolean;
  executedAtNs?: number; executionSeq?: number; // executable leaves only
  segments: ShellVizSegment[]; effects: ShellVizEffect[];
  annotations?: ShellVizWatch[];
  meta?: string; detail?: string; // human-readable, never parsed by Tern
}
interface ShellVizWatch {
  name: string; value: string; fullLength?: number; scope?: string;
  node?: string; range?: [number, number]; // latest setter / UTF-16 source
  setterSeq?: number; scopeId?: string;   // actual event / stable scope identity
}
interface ShellVizPresentation {
  preferences: ShellVizPreferences;
  rows: ShellVizRow[]; original: ShellVizRow[];
  watches: ShellVizWatch[];       // canonical dataset only
  output: string;
  timeline: {
    length: number; cursor: number;
    elapsedNs: number; durationNs: number; // actual retained journal clocks
    trimmed?: boolean;
  };
  running?: boolean;             // at least one active executable leaf
  executing?: boolean;           // native run has not ended, even between leaves
  message?: string;
}
```

语义 token 包括 `cmd fn flag path str var subst kw op num comment chip
badge secret`。嵌入的 `language` 片段已经带有语义样式，Tern 不会再做一次语法高亮。关闭 Color 后，标签、副作用标记和执行状态的强调效果都会保留，但不会添加语法颜色。`fullLength` 明确指出保留的变量值是否经过截断。副作用注记来自启发式判断，不提供安全保证；对于远程 SSH 内部的操作，绝不会凭空推断执行结果。

### 事件 {#events}

控件会以 **Shell 节点的 ID** 发出普通的 TSP 操作：

```json
{"ev":"action","id":"cmd","act":"shell-viz","value":"view:raw"}
```

| 值 | 操作 |
| --- | --- |
| `view:raw`、`view:pseudo` | 切换显示方式 |
| `layer:color`、`layer:inline`、`layer:idioms`、`layer:effects`、`layer:unwrap` | 通过三横线菜单开关某个图层 |
| `split`、`inspect` | 切换原文与 Pseudo 的分栏显示，或打开聚焦的检查器 |
| `play`、`pause`、`step`、`reset`、`live` | 仅用于检查器或高级回放 |
| `speed:0.5`、`speed:1`、`speed:2`、`speed:4` | 回放时间戳的倍率 |
| `seek:42` | 应用 42 条保留记录，更新 `replayEpoch` |
| `select:0:0:31`、`expand:0:0:31` | 由标签、注记或命令左侧栏上的显式操作触发，普通代码点击不会触发。启用 `steps` 时，点击任意片段或在其上按 Enter/Space 即可选中对应的执行节点 |

高级定位滑块不显示计数器。用 Left/Right 逐步移动，Home 重置，End 返回实时状态。如果没有保留历史记录，回放会禁用，并明确说明原因。偏好设置始终以数据生成端为准，本地不会模拟回放。

**子节点：** 无。

**样式：** `.sf-shell-toolbar`、`.sf-shell-view-toggle`、`.sf-shell-menu-trigger`、`.sf-shell-options`、`.sf-shell-replay`、`.sf-shell-seek`、`.sf-shell-panes.split`、`.sf-shell-original`、`.sf-shell-visual`、`.sf-shell-row`、`.sf-shell-line`、`.sf-shell-segment`、`.sf-shell-segment.active`、`.sf-shell-trail`、`.sf-shell-playhead`、`.sf-shell-node-select`、`.sf-shell-annotations`、`.sf-shell-annotation`、`.sf-shell-output`、`.sf-shell-details.open`；步骤模式：`.sf-shell.sv-steps`、`.sv-step[data-exec]`、`.sv-step-hover`、`.sv-focus`。语法高亮沿用现有的 `.tk-*` 颜色。

### 测试样例中的交互 {#fixture-interactions}

`crates/term/tests/fixtures/tsp/shell.json` 涵盖 Raw/Pseudo、紧凑标题栏、显式打开的回放检查器、分栏和悬停、赋值位置的移动和回退、未经编译的部分，以及快速完成、局部更新、状态稳定和重置时的余辉。分别在 360px 和 960px 宽度下渲染浅色和深色外观。检查标题栏是否只有一行、是否不显示事件计数器、是否能正常点击和拖动代码以选择并复制文本、能否显式激活标签、注记和检查器左侧栏的控件，以及源文本中的 LF 是否造成重复的行间空白。余辉场景使用 0/200/300/499/500ms 的 UI 时钟偏移量：局部更新不得让渐隐重新开始，挂载历史记录和显式定位也不得重放早已消退的余辉。

## `diff`

绘制带词级强调的差异，并在两侧进行语法高亮。它本身不绘制标题：应放入标题中包含文件名的 `card`。在 `card` 内部会贴合放置（不带自身边框或背景）。没有变更的 diff 会显示 “No changes”。

**构建方式：** `tern.ui.diff(text, path)`（参见 [UI 构建器](../reference/ui.md#文本与代码)），或 `tern.ui.node("diff", { hunks = …, path = …, mode = "split" })`。

| 属性 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `text` | string | 无 | 统一 diff：由 `@@ -a,b +c,d @@` 形式的 hunks 组成。接受 `diff --git`、`---`/`+++` 和 `index` 标题，并可据此确定文件名。完全没有 hunk 标题的文本会被视为由 `+`/`-`/` ` 行组成的一个 hunk |
| `hunks` | `{oldStart?, newStart?, lines}` 列表 | 无 | 直接给定 hunks；它是列表时优先于 `text`。`oldStart`/`newStart` 默认值为 `1`；`lines` 为以 `+`、`-` 或空格开头的字符串（其他行及空行会作为完整的上下文行处理）。以 `\` 开头的行（`\ No newline at end of file`）会被跳过 |
| `path` | string | 标题中指定的文件 | 当 `lang` 未设置时选择语法。不绘制 |
| `lang` | string | 无 | 按语言名选择语法；优先于 `path` |
| `mode` | `"unified"` \| `"split"` \| `"auto"` | `"auto"` | `unified`：单列，每行只显示一个行号（删除行使用旧行号，其余行使用新行号）。`split`：左右并排显示旧版和新版；未配对行缺少的一侧留空。缺省、`auto` 或任何其他值：遵循用户设置 |
| `wrap` | bool | `true` | `true`：长行会在本行内（或所在的半边内）换行，续行与正文对齐。`false`：每行只占一行高度，所有行一起横向滚动（在差异区域横向滚动滚轮，或使用 Shift+滚轮）。同一个偏移量会移动所有行的文本，包括分栏的两侧；行号和标记保持不动。滚动到最宽行的末尾时停止 |

**Edits 设置。**除了 `mode` 为 `unified` 或 `split` 以外，所有模式都遵循 Tern 的“Edits”设置：Inline（默认）以统一格式绘制；Split 会在块宽度超过 112 个单元格时并排显示，否则使用统一格式，并在宽度变化时重新判断。显式设置的 `mode` 优先于该设置。

超过 4,096 字节的行会像 [`code`](#code) 一样截断，并附带说明。

配对行（同一变更中的第 i 个 `-` 行和第 i 个 `+` 行）会对发生变化的词进行词级强调（`.sf-em`），除非任一行超过 1000 字节，或两侧大部分内容都已重写。Hunk 之间的折叠行会显示 `⋯ N unchanged lines`（若间隔未知则仅显示 `⋯`），并显示下一 hunk 的 `@@` 标题中的外围函数；首个 hunk 的标题文本不绘制。缩进至少 2 个单元格的新增和删除行会在前导空白处以浅色标记每个缩进单位（含制表符时按 tab 止位；若空格数为 4 的倍数则每 4 个单元格，否则每 2 个）。布局超过 64 行的 diff 会分组到 `div.sf-dgrp` 中，每组 64 行，并且只在视口附近布局（此前每组按其行的估算高度占位）。

**Tab width 设置。**这里、[`code`](#code) 和 Markdown 代码中，制表符都会按 Tern 的“Tab width”设置每隔 N 列停止一次（设置路径为 Settings › Appearance › Programs，默认值为 3；区域变量为 `--sf-tab`）。

**子节点：**无（忽略）。

**事件：**没有自身事件；`actions` 与任意节点相同。

**样式：**

```html
<!-- `wrap = false` adds .nowrap and --sf-dx (the sideways offset); each .sf-dt then holds its text in a span.sf-dx -->
<div class="sf sf-diff split" data-id="…" style="--sf-gw:…">
	<div class="sf-diff-body">
		<div class="sf-dsep">⋯ 12 unchanged lines<span class="fn">fn main()</span></div>
		<!-- unified -->
		<div class="sf-dl del"><span class="sf-dg">4</span><span class="sf-dm">-</span><span class="sf-dt">let x = <span class="sf-em">1</span>;</span></div>
		<!-- split -->
		<div class="sf-dr">
			<div class="sf-dl half del">…</div>
			<div class="sf-dl half add">…</div>
		</div>
		<!-- over 64 rows: the rows in groups of 64 -->
		<div class="sf-dgrp" style="content-visibility:auto;contain-intrinsic-height:auto …px">…</div>
	</div>
</div>
```

| 目标 | 选择器 |
| --- | --- |
| 节点 | `.sf-diff`、`.sf-diff.split`、`.sf-diff.nowrap`（不换行） |
| 正文 | `.sf-diff-body`（内部实现，可能改变） |
| 空内容 | `.sf-diff-empty`（内部实现） |
| 长 diff 的行组 | `.sf-dgrp`（内部实现，仅在视口附近布局） |
| Hunk 之间的折叠行 | `.sf-dsep`、`.sf-dsep .fn`（内部实现） |
| 行 | `.sf-dl.ctx`、`.sf-dl.add`、`.sf-dl.del`（内部实现） |
| 并排行和两侧 | `.sf-dr`、`.sf-dl.half`、空白侧上的 `.nil`（内部实现） |
| 行号、标记、文本 | `.sf-dg`、`.sf-dm`、`.sf-dt`（内部实现） |
| 横向移动的不换行文本 | `.sf-dx`（内部实现；由 `.sf-dt` 裁切） |
| 变化的词 | `.sf-dl.add .sf-em`、`.sf-dl.del .sf-em` |
| 缩进指示线 | `.sf-dt.ind`、不换行时的 `.sf-dx.ind`（内部实现） |
| Token | `.tk-*` |

变量：`--sf-gw`、`--sf-dx`（不换行时的横向偏移量）、`--ok`（新增）、`--bad`（删除）、`--code-bg`、`--l1`、`--l2`（缩进指示线）、`--t4`、`--sf-cw`、`--sf-tab`、`--sf-shade`（空白侧）、`--ind`/`--ind-unit`（在 `.sf-dt.ind` 上设置为行内样式）、`--tk-*`。

```lua
local ui = tern.ui

local change = ui.diff(state.patch, "src/app.lua")
return ui.card({ ui.path("src/app.lua", state.cwd) }, { change })
```

同一补丁的两种显示方式，均位于 card 外：

```lua
local patch = [[
@@ -3,4 +3,4 @@ function start(cfg)
 local port = cfg.port
local host = cfg.host
 log("on " .. port)
return serve(host, tls)
@@ -20,2 +20,3 @@ return {
 start = start,
stop = stop,
 }]]
return ui.col({
	ui.node("diff", { text = patch, path = "src/app.lua", mode = "unified" }),
	ui.node("diff", { text = patch, path = "src/app.lua", mode = "split" }),
})
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-diff.light.png" srcset="../assets/figures/elements-text-diff.light.png 2x" alt="同一份包含两个 hunk 的 Lua diff：上方为统一视图，显示新旧行号和着色的变化词；下方按新旧列并排显示，新增行的旧版一侧为空；hunk 之间的折叠行显示 13 unchanged lines, return {">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-diff.dark.png" srcset="../assets/figures/elements-text-diff.dark.png 2x" alt="同一份包含两个 hunk 的 Lua diff：上方为统一视图，显示新旧行号和着色的变化词；下方按新旧列并排显示，新增行的旧版一侧为空；hunk 之间的折叠行显示 13 unchanged lines, return {">
<figcaption><code>mode = "unified"</code>（上方）和 <code>mode = "split"</code>（下方）。配对行只会给发生变化的词着色。</figcaption>
</figure>

## `ansi`

在迷你终端中绘制原始程序输出：包括 SGR 颜色和样式、OSC 8 超链接、`\r` 和 `\b`。输出会按块宽度换行，并在宽度变化时重新排版；单独的 `\n` 会移至下一行开头，如同 pty 一样。块的高度与输出内容相同，但只绘制视口内的行（以及前后各 24 行）。ANSI 颜色取自终端主题（`--ansiN`）；背景透明。

只有在文本增长时（`text append` 或视图的 `text` 增加了后缀）才只追加新增尾部；其他变化都会重启终端。

**构建方式：** `tern.ui.ansi(text)`（参见 [UI 构建器](../reference/ui.md#文本与代码)），或 `tern.ui.node("ansi", { text = out, follow = true, preview = { lines = 8 } })`。

| 属性 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `text` | string | `""` | 带转义序列的输出 |
| `cols` | integer | 无 | 最大列数；当块宽度更大时，按此宽度换行 |
| `preview` | `{lines = N}` | 无 | 在渐隐效果下限制为 N 行，并显示可在原位展开的按钮（再次点击“Show less”可折叠）。显示前 N 行，下方显示“K more lines”；或者设置 `follow` 后显示最后 N 行，上方显示“K earlier lines”（“1 earlier line”）。新的 `preview` 值会重置展开状态。在可折叠的卡片、区段或工具内，预览只在容器折叠时生效，按钮显示“Expand”，点击会改为展开该容器（见下文） |
| `follow` | bool | `false` | 保持尾部在视口中。与 `preview` 一起使用时，限制区域显示尾部。设置 `max.h` 后，块会保持滚动至底部，直到用户向上滚动离开；回到底部后又会继续跟随 |
| `max` | `{h = …}` | 无 | 通用尺寸上限。在 `ansi` 上设置 `max.h`（`"10lines"`）会让块垂直滚动（`.scroll`），而不是裁切 |

按住 ⌘ 点击 OSC 8 链接可打开（若“Open links with”设置为普通点击，则普通点击也可打开；按住 ⇧ 或点击结束了选择时除外）。

鼠标会像在终端中一样选取输出：拖动会从按下位置开始逐行选取单元格；双击选取词，三击选取整行，⇧-click 可延伸选区。Tern 的复制操作（Copy 快捷键、上下文菜单的 Copy、选中后复制）会复制所选文本，每个输出行尾附带换行，并省略超出行文本的空白单元格。在其他位置按下鼠标会结束选择。

**子节点：**无（忽略）。

在可折叠卡片、section 或工具内部（沿树向上最近的容器）时，容器展开后预览会暂时失效：块显示完整内容并隐藏按钮。容器折叠时，按钮会展开该容器（触发 `toggle` 事件，如点击标题），而不是只展开块。

**事件：**没有自身事件；`actions` 与任意节点相同。更多按钮属于 Tern 的本地状态。

**样式：**

```html
<div class="sf sf-ansi scroll" data-id="…">
	<div class="sf-term-clip clamped fade-bottom" style="--sf-clip:…">
		<div class="tv-mini">…</div>
	</div>
	<button class="sf-ansi-more" title="Show all output" aria-expanded="false">12 more lines<svg class="ico chev">…</svg></button>
</div>
<!-- a tail preview (`follow`): the button, with .tail, comes before the clip -->
<div class="sf sf-ansi" data-id="…">
	<button class="sf-ansi-more tail" title="Show all output" aria-expanded="false">12 earlier lines<svg class="ico chev">…</svg></button>
	<div class="sf-term-clip clamped fade-top" style="--sf-clip:…">…</div>
</div>
```

| 目标 | 选择器 |
| --- | --- |
| 节点 | `.sf-ansi` |
| 滚动（`max.h`） | `.sf-ansi.scroll` |
| 裁切区 | `.sf-term-clip`、`.sf-term-clip.clamped`、`.fade-top`（跟随时）、`.fade-bottom`（内部实现，可能改变） |
| 终端 | `.tv-mini`（内部实现） |
| 更多/更少按钮 | `.sf-ansi-more`、`.sf-ansi-more.open`（已展开）、`.sf-ansi-more.tail`（尾部预览的按钮，位于裁切区之前）、`.sf-ansi-more.sf-hidden`（内部实现） |

变量：`--sf-clip`（限制高度）、`--sf-lh`、终端主题中的 `--ansi0`…`--ansi15`。

```lua
local ui = tern.ui

local log = ui.ansi(state.output)
log.p.follow = true
log.p.max = { h = "12lines" }
return { main = ui.col({ ui.text("Build output"), log }) }
```

失败构建的预览：八行 SGR 着色输出，其中含一个 OSC 8 链接，限制为七行。

```lua
local E = "\27"
local out = table.concat({
	E .. "[1;32m   Compiling" .. E .. "[0m tern-core v0.9.2",
	E .. "[1;32m   Compiling" .. E .. "[0m tern-ui v0.9.2",
	E .. "[1;33mwarning" .. E .. "[0m" .. E .. "[1m: unused variable: `port`" .. E .. "[0m",
	"  " .. E .. "[34m-->" .. E .. "[0m src/server.rs:42:9",
	E .. "[1;31merror[E0308]" .. E .. "[0m" .. E .. "[1m: mismatched types" .. E .. "[0m",
	"  " .. E .. "[34m-->" .. E .. "[0m src/app.rs:17:5",
	E .. "[2mFor more information, see" .. E .. "[0m "
		.. E .. "]8;;https://doc.rust-lang.org/error_codes/E0308.html" .. E .. "\\E0308" .. E .. "]8;;" .. E .. "\\",
	E .. "[1;31merror" .. E .. "[0m: could not compile `tern-ui`",
}, "\n")
return ui.node("ansi", { text = out, preview = { lines = 7 } })
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-ansi.light.png" srcset="../assets/figures/elements-text-ansi.light.png 2x" alt="终端颜色中的 Cargo 输出：绿色 Compiling 行、黄色 warning、红色 error、蓝色箭头；第七行在 1 more line 按钮上方逐渐淡出">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-ansi.dark.png" srcset="../assets/figures/elements-text-ansi.dark.png 2x" alt="终端颜色中的 Cargo 输出：绿色 Compiling 行、黄色 warning、红色 error、蓝色箭头；第七行在 1 more line 按钮上方逐渐淡出">
<figcaption>颜色取自终端主题。不设置 <code>follow</code> 时，预览保留前面的行并在底部渐隐。</figcaption>
</figure>

## `rows`

这是迁移回退方案：将程序已为终端绘制的行原样展示为恰好 `cols` 列，不重新换行，显示所有行，并在角落显示低调的 `fallback` 标记以便调试。此 kind 供迁移到协议的程序使用；插件应优先使用会重新排版的 `ansi`。

**构建方式：**`tern.ui.node("rows", { lines = { … }, cols = 80 })`。

| 属性 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `lines` | 字符串列表 | `{}` | 带转义序列的行；非字符串会被跳过 |
| `cols` | integer | `80` | 精确的列宽 |

**子节点：**无（忽略）。

**事件：**没有自身事件；`actions` 与任意节点相同。

**样式：**

```html
<div class="sf sf-rows" data-id="…">
	<span class="sf-rows-mark" title="Fallback rows (3)" aria-label="Fallback rows (3)">fallback</span>
	<div class="sf-term-clip"><div class="tv-mini">…</div></div>
</div>
```

| 目标 | 选择器 |
| --- | --- |
| 节点 | `.sf-rows` |
| 标记 | `.sf-rows-mark`（内部实现，可能改变） |
| 裁切区、终端 | `.sf-term-clip`、`.tv-mini`（内部实现） |

```lua
return tern.ui.node("rows", { lines = { "\27[1mname\27[0m  size", "a.txt     12" }, cols = 40 })
```

## `math`

使用与 `md` 数学相同的引擎排版一个 TeX 公式：默认作为行内公式，也可以作为独立显示块。

**构建方式：**`tern.ui.node("math", { text = "e^{i\\pi} + 1 = 0", display = true })`。

| 属性 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `text` | string | `""` | 不带定界符的 TeX |
| `display` | bool | `false` | 显示样式，在节点宽度内居中作为独立块。显示公式会忽略空行（否则会结束块）；行内公式仅占一行（换行视为空格），并位于节点起始处 |

无法排版的公式会显示其源文本，作为标题为错误内容的 `code.math-err`。

**子节点：**无（忽略）。

**事件：**没有自身事件；`actions` 与任意节点相同。

**样式：**

```html
<div class="sf sf-math display" data-id="…">
	<div class="md">
		<div class="math-display" data-tex="…"><svg>…</svg></div>
	</div>
</div>
<!-- inline: <div class="md"><p><span class="math" data-tex="…"><svg>…</svg></span></p></div> -->
```

| 目标 | 选择器 |
| --- | --- |
| 节点 | `.sf-math`、`.sf-math.display` |
| 公式 | `.sf-math .math`、`.sf-math .math-display`（内部实现，可能改变） |
| 排版失败的公式 | `.sf-math code.math-err`（内部实现） |

svg 使用 `currentColor` 绘制，内部元素会将其设为 `--t1`（`.md` 以及显示公式中的 `.math-display`），因此设置 `.sf-math` 本身的 `color` 不会作用于 svg。使用 `.sf-math :is(.math, .math-display) { color: … }` 为公式重新着色。

```lua
local ui = tern.ui

return ui.col({
	ui.text("The identity:"),
	ui.node("math", { text = "e^{i\\pi} + 1 = 0", display = true }),
	ui.node("math", { text = "\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}" }),
})
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/elements-text-math.light.png" srcset="../assets/figures/elements-text-math.light.png 2x" alt="先显示文字 The identity:，接着将 e 的 i pi 次方加 1 等于 0 作为居中的独立显示公式，最后在左侧显示行内求和公式">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/elements-text-math.dark.png" srcset="../assets/figures/elements-text-math.dark.png 2x" alt="先显示文字 The identity:，接着将 e 的 i pi 次方加 1 等于 0 作为居中的独立显示公式，最后在左侧显示行内求和公式">
<figcaption>独立显示公式（居中）和行内公式（文本样式：求和符号的上下标位于旁边，并显示小型分数）。</figcaption>
</figure>
