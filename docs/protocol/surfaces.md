# 界面表面

**界面表面（surface）** 是程序在其窗格中显示的一份文档。实时 surface（live surface）中的所有内容始终都可编辑，包括已经滚入历史记录的部分：回滚区（scrollback）属于文档，而不是封存的旧行记录。一个窗格的回滚区中可以有任意多个已关闭的 surface，但每个屏幕缓冲区中，每种模式最多只能有一个实时 surface。

## 模式

| 模式 | 用途 | 所在位置 | 程序结束后 |
| --- | --- | --- | --- |
| `inline`（默认） | 在窗格中运行会话的程序（omp） | 主屏幕光标所在行；实时期间占用窗格 | 在下一个 shell 提示符处丢弃 |
| `screen` | 全屏视图（应用、全屏覆盖层） | 覆盖整个窗格，如同备用屏幕 | 关闭时丢弃 |
| `flow` | 非全屏程序：打印表格、提问或显示进度后退出的 CLI（`flow` 功能） | 主屏幕光标所在行，与周围输出并列 | 保留在回滚区中，如同普通输出 |

## 打开与关闭

```json
// tsp;o
{"id":"s1","mode":"inline","title":"omp","role":"omp.session"}
```

| 字段 | 含义 |
| --- | --- |
| `id` | 你为 surface 指定的名称：帧和事件会以 `sf` 携带它。必填；不带 `id` 的 `o` 会报错。每个打开的 surface 都要使用不同的 id：`f` 和 `x` 会作用于第一个具有该 id 的打开 surface，即当前屏幕缓冲区中的第一个。 |
| `mode` | `inline`、`screen` 或 `flow`。未知模式会报错。 |
| `title` | 在程序设置自己的标题（OSC 0/2）之前，用作窗格名称。 |
| `role` | 为样式表标识 surface：该值会成为 surface 三个区域元素（`omp.session`、`omp.rewind`）上的 `data-surface`。不是属于区域节点的 `data-role`。 |
| `adopt` | `true` 表示重新打开已关闭的 inline surface（见下文）。 |
| `listen` | `false` 表示程序永远不会读取其输入（见下文）。默认为 `true`。 |
| `closable` | `true` 表示关闭窗格不会丢失任何内容，因此 Tern 无需询问便会关闭窗格（见下文）。默认为 `false`。 |
| `chat` | `true` 表示该 surface 是聊天会话（见下文）。默认为 `false`；角色为 `omp.session` 时隐含启用。 |
| `font` | `"sans"` 使用 UI 字体绘制 surface，`"mono"` 使用终端字体（见下文）。默认为 `"mono"`；其他任何值都按 `"mono"` 处理。 |

- **Inline。** 锚定在主屏幕光标所在行；随回滚区一起流动。实时期间它会像备用屏幕一样占用窗格（**干净窗格**）：shell 的行、启动程序的命令、回滚区和较早关闭的 surface 都不会绘制，也不会有内容滚到 surface 首行上方。surface 关闭或暂停时，这些内容会恢复。在备用屏幕上打开 inline surface 会报错。
- **Screen。** 像备用屏幕一样填满窗格，包括覆盖层。关闭时会丢弃，不受 `keep` 设置影响。
- **Flow。** 像 `inline` 一样锚定在主屏幕光标所在行（在备用屏幕上打开会报错），但它不会占用窗格：其上方的 shell 行和下方的输出都会保留；它像这些行一样横跨窗格，但不会采用对话记录的聊天样式。它属于命令输出：关闭它（`x` 携带 `keep:true`，或程序退出）会使其留在原处；下一个 shell 提示符也会先关闭仍然打开的 flow surface，再保留它。它会一直保留，直到其锚点行离开回滚区。打开期间它是实时 surface，与 inline surface 一样具有帧、事件、`dock` 和 `layer`。
- **聊天。** 带 `chat:true` 的 `o` 会打开聊天会话：`main` 是聊天记录，`dock` 是消息输入框（composer）。Tern 采用用户选择的聊天样式绘制会话，在标签页、收件箱和 Agents 小部件中将其窗格视为智能体，并通过消息输入框的 `send` 事件向它发送提示词。omp 的 `omp.session` 角色隐含启用此功能。执行 `adopt` 时以新的 `o` 为准。
- **安全关闭。** 将 **Confirm before closing** 设为 **Running programs**（`confirm_close`，默认值）时，Tern 会在关闭仍有程序运行的窗格前询问。若程序关闭时不会丢失任何内容（例如查看器、仪表盘），则打开 surface 时设置 `closable:true`：该 surface 打开期间，关闭窗格无需提示。此设置仅适用于这一个 surface；surface 关闭后，或者 `adopt` 时未再次设置该选项，程序就会重新启用关闭保护。若程序有时存在未保存的工作，则改用 Program Status 序列报告状态：`ESC ] 7501 ; state=idle ESC \`（也可以用 `BEL` 代替 `ESC \`）。程序报告状态后，只有最近一次报告为 `state=working` 或 `state=blocked` 时，Tern 才会询问；因此，有未保存内容时发送 `state=working`，安全后发送 `state=idle`。
- **不监听输入。** `listen:false`（适用于任何模式）表示程序永远不会读取输入。此时 Tern 不会发送任何与该 surface 有关的内容：没有确认（发送帧时无需等待额度）、没有事件、错误或答复；直到你下次发送 `q` 或打开一个监听输入的 surface（`o`）才会恢复。其中的控件不会切换状态。以这种方式打印静态视图的程序无需启用原始模式，也不会在输入队列中留下任何内容供 shell 读取：

  ```text
  ESC _ tsp;o;{"id":"ls","mode":"flow","listen":false} ESC \
  ESC _ tsp;s;{"sf":"ls","name":"main","css":".size{text-align:right}"} ESC \
  ESC _ tsp;f;{"sf":"ls","s":1,"ops":[["add","main","ls",null,{"id":"main","k":"col","c":[
    {"id":"t","k":"el","p":{"tag":"table"},"c":[
      {"id":"a","k":"el","p":{"tag":"tr"},"c":[
        {"id":"a.n","k":"el","p":{"tag":"td","text":"Cargo.toml"}},
        {"id":"a.s","k":"el","p":{"tag":"td","class":"size","text":"2.1K"}}]},
      {"id":"b","k":"el","p":{"tag":"tr"},"c":[
        {"id":"b.n","k":"el","p":{"tag":"td","text":"README.md"}},
        {"id":"b.s","k":"el","p":{"tag":"td","class":"size","text":"14K"}}]},
      {"id":"c","k":"el","p":{"tag":"tr"},"c":[
        {"id":"c.n","k":"el","p":{"tag":"td","text":"build.rs"}},
        {"id":"c.s","k":"el","p":{"tag":"td","class":"size","text":"312"}}]}]}]}]]} ESC \
  ESC _ tsp;x;{"id":"ls","keep":true} ESC \
  ```

  <figure class="tn-figure">
  <img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/protocol-surfaces-ls.light.png" srcset="../assets/figures/protocol-surfaces-ls.light.png 2x" alt="一张三行文件名表格，文件大小右对齐，并作为命令输出保留在窗格中">
  <img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/protocol-surfaces-ls.dark.png" srcset="../assets/figures/protocol-surfaces-ls.dark.png 2x" alt="一张三行文件名表格，文件大小右对齐，并作为命令输出保留在窗格中">
  <figcaption>已关闭的 flow surface：表格像周围的行一样横跨窗格。</figcaption>
  </figure>

- **字体。** 默认情况下，surface 使用终端的等宽字体绘制，适合与 shell 输出并列的内容。设置 `font:"sans"`（`font` 功能）则改用 UI 字体，如同 Tern 自带应用；应用（仪表盘、表单、会话）应使用此设置打开（[设计视图](../guides/design.md#字体与排版)）。它的三个区域元素会获得 `sf-sans` 类：文本采用 13px/18px 的 Geist（`--sans`），随界面缩放；区域行高（`--sf-lh`、`"lines"` 范围、列表行、表格行）为 18px，而不是终端行高。只有代码仍用等宽字体：标有 `code` 的文本片段和 Markdown 行内代码使用终端字体，字号为 12.5px；显示代码或输出的种类（`code`、`diff`、`ansi`、`rows`、`editor`、`input`、`json`、`math`，以及 `md` 中的围栏代码）保留终端字体、字号和行高。标识符（标有 `mono`、`num` 和 `path` 的文本片段，以及带有 `mono` 的表格列）沿用正文字体，数字等宽显示；按键则显示为采用无衬线字体的键帽。其余内容（`text`、`md` 正文、卡片和分区标题、`kv`、列表、标签页、徽标、表格、树）都遵循区域设置。通过 `adopt` 打开的 `o` 会采用其携带的 `font`。

  ```text
  ESC _ tsp;o;{"id":"app","mode":"screen","title":"Deploys","font":"sans"} ESC \
  ```

- **Screen 覆盖 inline。** 不使用备用屏幕的程序可以在 inline surface 处于实时状态时打开 screen surface，以显示全屏视图。screen surface 会覆盖窗格：网格行、inline surface 的 `main`、`dock` 和覆盖层都会隐藏；指针输入、插入符和视图事件（`resize`、`visible`）会发送给 screen surface。它不会关闭或更改 inline surface：其文档、`dock`、`layer`、焦点和帧序列都保持原样，发给它的帧仍会生效。screen surface 关闭后，inline surface 会原样重新显示。无需重新发送任何内容。
- **替换。** 新的 `o` 会替换缓冲区中同模式的实时 surface：inline 或 flow surface 会像设置 `keep:true` 一样关闭，screen surface 则会丢弃。新的 inline `o`（程序启动会话时）也会丢弃仍覆盖该缓冲区的 screen surface。screen `o` 不会影响 inline surface，二者都不会影响 flow surface。
- **关闭。** `x` 携带 `{"id":"s1","keep":true}` 会关闭 surface：仅在实时期间存在的区域（`dock`、覆盖层、焦点）会移除，而 `main` 会留在回滚区中；inline surface 会保留到 shell 下一个提示符出现，flow surface 则会永久保留。`keep:false` 会将其移除。对于 inline surface，Tern 还会像 shell 提示符出现时一样立即撤销锚点行（见下文），这样程序后续写入的内容就会从程序启动时光标所在的位置开始。`keep` 默认为 `true`。
- **重新接管。** `o` 携带 `{"id":"s1","adopt":true}` 会重新打开此窗格回滚区中、仍然存在且 ID 相同的最新已关闭 inline surface：文档保持不变，并再次完全可编辑，但不带 `dock` 或 `layer`（关闭时已移除；需要时请重新添加）。`mode` 会被忽略；若提供了 `title` 和 `role`，则会替换旧值；`listen` 的行为与任何 `o` 一样。与新的 inline `o` 一样，它会关闭缓冲区中实时的 inline surface（如同 `keep:true`），并丢弃 screen surface；若重新接管的 ID 已处于实时状态，则不做任何操作。程序在停止/重新启动周期（例如外部编辑器）后重新接管 surface，使对话记录能在原处继续，而不是再打印一份。如果该 ID 不在此窗格中，Tern 会答复 `{"ev":"gone","ids":["s1"]}`（除非 `o` 设置了 `listen:false`），此时应打开新的 surface。
- **暂停。** 帧操作 `["suspend"]` 和 `["resume"]` 会暂时把窗格交还给网格（例如运行交互式 shell 命令或外部 `$EDITOR`）。暂停的 surface 保留原位且不会取得指针焦点；网格输出会出现在它下方。
- **崩溃安全。** 窗格进程退出时，所有实时 surface 都会关闭：inline 和 flow surface 按 `keep:true` 处理（已退出的窗格仍可供查看），screen surface 则会丢弃。RIS（`ESC c`）会清除屏幕及其上的 surface。此后程序会被视为已退出，Tern 不再发送任何内容，直到有操作请求（`q`）或打开 surface（`o`）。
- **回到提示符。** shell 提示符（OSC 133;A）表示程序已退出。Tern 会丢弃窗格中的所有 inline 和 screen surface，包括通过 `keep:true` 关闭的 surface，因此退出会话程序会将其对话记录从窗格中移除，并让 shell 行恢复原样。如果程序没有在 inline surface 锚点下方的网格中写入任何内容，锚点行会撤销，shell 光标也会回到程序启动前的位置。flow surface 和 Tern 自己的命令 Lens 块会保留：它们属于命令输出。
  因此，inline surface 上的 `keep:true` 只会在程序占用窗格期间有效，中间不能出现提示符。通过作业控制暂停（`^Z`、`fg`）后，`adopt` 会收到 `gone`。
- **退出前处理。** 停止读取输入前，先关闭自己的 surface（`x`），然后短暂排空输入，以免在途的答复和事件被 pty 的下一个读取者收到。下一个读取者通常是 shell，它会把这些内容当作键入的文本：zsh 会将 `ESC _` 识别为插入上一个单词。切勿打印或回显 TSP 输入。不读取输入的程序应改为以 `listen:false` 打开。
- **标题。** 命令打开第一个监听输入的 surface（不是 `listen:false`）时，Tern 会移除 shell 为窗格设置的标题（zsh 的 preexec 标题就是命令行）；此后 `o` 的 `title` 会成为窗格标题，直到程序自行设置标题。应在 `o` 之后设置程序自己的标题。同一命令打开后续 surface 时，不会更改程序标题。
- **额外输出。** surface 实时期间，不属于 TSP 的字节（例如库日志、stderr）会像往常一样发送到网格。inline surface 占用窗格期间，这些内容会和网格其余部分一起隐藏，直到 surface 关闭或暂停。
- **备用屏幕。** 切换到备用屏幕的程序（例如你的程序启动的 `vim`）会像往常一样覆盖窗格。inline 和 flow surface 属于主屏幕，备用屏幕结束后会重新显示。screen surface 属于打开时处于活动状态的缓冲区：在备用屏幕上打开的 surface 会在程序离开（或清除）备用屏幕时消失，监听输入的程序会收到 `{"ev":"gone","sf":"s1","ids":["s1"]}`。

## 在网格中锚定

inline 或 flow surface 恰好占据一个网格行，即它的**锚点（anchor）**。执行 `o` 时，如果光标所在行有内容（光标位于第 0 列之后、存在文本或另一个锚点），Tern 会先结束该行；随后将光标行变为锚点，并把光标移到下一行起始处。锚点是 surface 在网格布局中唯一占用的行，因此，即使回滚区深处的节点增长、缩小、出现或消失，也不会移动、插入或重新折行任何网格行。调整大小时，锚点不会与折行后的行合并，不会作为空行被裁剪，并且像其他行一样滚入历史记录。快照会连同文档一起保存锚点。

surface 的生命周期与其锚点行完全相同。该行从回滚区末尾滚出、被擦除（`ESC [2J`、`clear`）、在滚动区域内滚走，或回滚区被清空时，surface 也会随之消失；如果其程序正在监听，打开状态的 surface 会收到 `{"ev":"gone","sf":"s1","ids":["s1"]}`。

Tern 将窗格绘制为固定高度的网格行序列，各序列之间穿插自然高度的 surface 块。选择、鼠标报告、链接、查找和光标都会遵循这一布局。

**滚动锚定（scroll anchoring）。** 当用户正在查看的内容上方发生高度变化时（例如回滚区中的折叠卡片展开、过去的条目被替换），视图会继续停留在视口中原本显示的内容上，不会跳动。在 surface 内，滚动位置由 `main` 中的子节点及其内部偏移决定，因此上方子节点高度变化时，滚动位置也会相应调整。当视图跟随实时末尾时，尾部则会保持固定。对视野之外节点执行的操作会立即应用到文档；其布局会等节点进入视野后再计算，在此之前使用估算值。

## 区域

surface 的根节点（其 id 就是 surface 的 `id`）最多有三个子节点，且它们的 ID 固定：

| ID | 内容 |
| --- | --- |
| `main` | 流式文档（对话记录）。随窗格滚动。 |
| `dock` | surface 实时期间固定在窗格底部：可放置编辑器、状态行或工作指示器。关闭时移除。窗格会在其上方布局 `main`，并保持尾部可见，直到用户向上滚动。 |
| `layer` | 浮在所有内容上方的覆盖层（[覆盖层](../elements/chrome.md#overlay)）。关闭时移除。 |

```text
ESC _ tsp;f;{"sf":"s1","s":1,"ops":[
  ["add","main","s1",null,{"id":"main","k":"col","c":[
    {"id":"m1","k":"text","p":{"text":"Checked 214 crates."}},
    {"id":"m2","k":"text","p":{"text":"Cargo.lock pins serde 1.0.219."}},
    {"id":"m3","k":"text","p":{"text":"serde 1.0.228 is out."}},
    {"id":"m4","k":"text","p":{"text":"Run cargo update -p serde?"}}]}],
  ["add","dock","s1",null,{"id":"dock","k":"col","c":[
    {"id":"ed","k":"editor","p":{"placeholder":"Ask anything"}},
    {"id":"bar","k":"status","c":[
      {"id":"br","k":"seg","p":{"icon":"branch","text":"main"}},
      {"id":"st","k":"seg","p":{"side":"right","text":"ready"}}]}]}],
  ["add","layer","s1",null,{"id":"layer","k":"col","c":[
    {"id":"ask","k":"overlay","p":{"anchor":"top","size":"sm","head":[{"t":"Update serde"}]},"c":[
      {"id":"ask.t","k":"text","p":{"text":"1.0.219 → 1.0.228"}}]}]}],
  ["focus","ed"]]} ESC \
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/protocol-surfaces-regions.light.png" srcset="../assets/figures/protocol-surfaces-regions.light.png 2x" alt="一个 inline surface：main 中有四行对话记录，底部停靠着编辑器和状态栏，悬浮的覆盖层卡片遮住了部分对话记录">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/protocol-surfaces-regions.dark.png" srcset="../assets/figures/protocol-surfaces-regions.dark.png 2x" alt="一个 inline surface：main 中有四行对话记录，底部停靠着编辑器和状态栏，悬浮的覆盖层卡片遮住了部分对话记录">
<figcaption>一个 inline surface：上方是 <code>main</code>，底部是 <code>dock</code>，<code>layer</code> 中的覆盖层位于二者之上。</figcaption>
</figure>

每个区域都会绘制到自己的元素中，而不是绘制到某种类型（kind）的节点中：区域节点的类型及除 `role` 外的属性（props）都会被忽略（`col` 不会绘制 `.sf-col`，其 `gap` 或 `class` 也不起作用），其子节点会直接放入区域元素。可通过以下选择器设置区域样式：

```html
<div class="sf-region sf-main" data-scope="sf1" data-surface="omp.session" data-role="…">…</div>
<div class="sf-region sf-dock" data-scope="sf1" data-surface="omp.session">…</div>
<div class="sf-region sf-layer" data-scope="sf1" data-surface="omp.session">…</div>
```

| 目标 | 选择器 |
| --- | --- |
| 任意区域 | `.sf-region` |
| 单个区域 | `.sf-main`、`.sf-dock`、`.sf-layer` |
| 按 `o` 的 `role` 选择 | `[data-surface='omp.session']`（全部三个区域） |
| 按程序的 `hello` `app` 选择 | `[data-app='hermes']`（全部三个区域） |
| 按区域节点的 `role` 属性选择 | `.sf-main[data-role='…']` |
| 位于模态框、全屏覆盖层或 `picker` 下方 | `.sf-main.sf-covered`、`.sf-dock.sf-covered` |

screen surface 的区域共享其覆盖范围：`main` 占据全部高度并自行滚动（`reveal` 会滚动它，而不是窗格），`dock` 位于 `main` 下方。

**侧栏**（`aside` 功能）。inline surface 的 `layer` 中若有 `prefs` 节点，它会像 Tern 自带的 Settings 一样，在窗格中央打开一个带暗色遮罩的窗口。点击遮罩会发送该节点的 `close` 操作，其余 surface 内容完整保留在下方。若将 Settings › Appearance › Programs › omp settings 设为 Beside the chat，它就会改为停靠在窗格右侧的面板，而不是覆盖层。窗格会为它预留 440 px 或 `settings.json` 中 `prefs_width` 指定的宽度（最多占窗格的 60%）；网格行、`main` 和 `dock` 会在面板旁结束，并且 `resize` 会提供较窄的 `cols`。面板旁的其余 surface 内容仍保持实时；按键会发送到 `focus` 指定的位置，点击则会通过 `focus` 事件移动焦点。关闭该节点或 surface 后，窗格会恢复原有宽度。

## 托盘 {#tray}

启用 `tray` 功能后，`dock` 中带有 `role:"omp.tray"` 的 `col` 会显示为紧贴消息输入框顶部的一排卡片，每项正在进行的工作（omp 的子智能体和后台作业）各占一张。你发送数据和文字，Tern 负责卡片宽度、分页、滚动、选择和键盘导航。卡片按发送顺序显示。请紧接在停靠区的状态行（`role:"omp.hud.activity"`）之后发送托盘，没有卡片时为托盘设置 `hidden:true`。状态行仍像没有托盘时一样悬浮，位于托盘上方。你停靠在托盘和消息输入框之间的内容（例如待发送的消息队列）都会显示在状态行和托盘之间，确保托盘始终紧贴消息输入框。托盘显示卡片时，消息输入框的上下文行沿托盘上缘显示。

只要还有活动项（托盘未设为 `quiet`），托盘就会显示卡片，无论主智能体在做什么：Tern 不读取 `main`。Tern 用形状和文字显示每张卡片的 `status`（▲ failed、○ queued、● running、✓ done、■ stopped），辅以颜色区分，并保留你发送的顺序（请按紧急程度从高到低发送：`failed`、`running` 和 `queued`、`done`、`stopped`）。子智能体和作业从不等待用户操作，也没有这种状态。卡片下方有一行，显示分段条（每张卡片占一段，颜色对应其状态）、各状态的数量和 Tape 按钮。只要托盘中有卡片，就要发送状态行；没有要显示的内容时发送空行，因为托盘折叠后的圆点就显示在这一行。Tern 会等托盘状态稳定后再切换显示方式（展开卡片前等四分之一秒，折叠前等近一秒）。用户随时可以通过 ←←（见下文）、速览键（Mac 上为 ⌘.，其他平台为 Ctrl+Alt+.）或点击圆点来展开卡片，你递增 `focus` 也可以。只要用户还在操作卡片，卡片就会保持展开。窗格高度不足时，卡片会先缩成一行紧急状态栏（显示所选卡片，未操作时显示第一张卡片，依次列出形状、名称、状态文字、内容行和第一个操作，最后是各状态的数量），再缩成圆点，为聊天记录保留 200 px 的高度。在手机上，托盘显示为一个胶囊按钮，轻点可打开智能体中心（`agents.open`），长按可列出能跳转到的智能体。

当所有工作都无需继续关注时，仍要发送已结束的卡片（以及完成汇总卡片）。只要没有排队中、运行中或失败的项目，就在托盘上设置 `quiet:true`。静默托盘只显示圆点，直到用户按 ←←、点击圆点或你递增 `focus` 来调出卡片。此时卡片会展开并获得键盘焦点（即使窗格很矮也至少显示一行），用户离开后又会折叠为圆点。如果卡片展开时托盘转为静默，托盘会在状态稳定后折叠，但绝不会在用户操作时折叠。

消息输入框显示查看标题（`omp.composer.focus`，其中 `omp.composer.agent` 指明智能体名称）时，托盘会像用户正在操作卡片一样保持展开，并在开始查看时展开卡片。Tern 会选中并标记当前查看的智能体卡片（`ref` 为该名称的卡片）。只要它以卡片形式显示，Tern 就会隐藏标题，除非标题还列出了该智能体的上级（`omp.composer.crumb`）。此时可通过卡片最左端的 MAIN 栏返回：点击它会像点击标题一样，从标题的 `omp.composer.exit` 节点发送该节点的点击操作。在主会话中，这一栏只标明用户当前所在的位置。

消息输入框和托盘中只有一处能获得键盘焦点。只有焦点在托盘中时，所选卡片才会显示焦点环。Tern 自行识别 ←←：当消息输入框的草稿为空或只有空白字符、托盘里有卡片时，连续按两次 ←，间隔不到半秒（不含按住键自动重复），就会将键盘焦点移到托盘中当前查看的智能体卡片上；没有正在查看的智能体时，则移到第一张卡片上。主会话和智能体视图都适用。程序会收到第一次 ←，不会收到第二次。在托盘内，←/→/Home/End 用于选择（查看子智能体时，第一站是 MAIN 栏，在此按 ⏎ 即可返回），↑ 不起作用，↓、Tab 和 ⇧Tab 将键盘焦点交还消息输入框，Space 展开有详情的卡片，⏎ 打开所选卡片。打开智能体（或通过 MAIN 栏返回）后，键盘焦点仍停留在托盘中的对应位置，因此可以用 ←/→ 和 ⏎ 在各智能体和主会话之间切换。打开作业时，键盘焦点会交还消息输入框，以便你打开面板并将焦点移入其中。程序不会收到这些按键；字母仍像往常一样发往消息输入框。点击打开详情或智能体时，键盘焦点会移入托盘。显示详情时，无论键盘焦点在哪儿，单按 Escape 都会关闭详情。如果托盘已处理了一次 Escape，之后 350 ms 内的 Escape 会被丢弃。程序不会收到这两次按键。文本、Backspace 和按键组合仍像往常一样发往消息输入框，再转交给程序。

| 节点 | 种类 | 属性和子节点 |
| --- | --- | --- |
| `omp.tray` | `col` | `main`（`working`、`waiting`、`idle`：主智能体正在做什么，Tern 不再读取）、`quiet`（没有项目排队、运行或失败时为 `true`）、`focus`（数字：递增它可像 ←← 一样将键盘焦点移入卡片；初始值不算请求，托盘已有键盘焦点时递增也不起作用）、`peek`（子节点 `omp.tray.peek` 所属卡片的 `ref`）。子节点：各张卡片，之后最多跟一个 `omp.tray.peek`。 |
| `omp.tray.card` | `col` | `item`（`agent`、`job` 或 `done`）、`ref`（事件携带的 id）、`status`（`failed`、`queued`、`running`、`done`、`stopped`）、`tone`、`acted`（智能体：上次操作距纪元起点的毫秒数，Tern 不使用）、`look`（详情不会比卡面多显示任何内容时为 `false`：不展开详情，点击直接打开）、`count`（完成汇总卡片：所代表的已结束智能体数量；各状态的计数和卡片圆点都按这个数量计算，而不是 1）、`aria`（卡片的朗读标签）。子节点：先是 `omp.tray.head`（依次为 `omp.tray.dot`、`omp.tray.name`、`omp.tray.unread`、`omp.tray.id`、`omp.tray.time`；智能体有进展后还会跟一个 `omp.tray.tools`，这是紧靠时间显示的 `row`，包含一个 `text`〔低对比度的 `/` 和工具数量〕和一个名为 `gear` 的 `icon`）。接下来的内容取决于卡片类型：智能体为 `omp.tray.doing` 和 `omp.tray.meta`（`omp.tray.model`，以及在已知时显示上下文占比或 token 数的 `omp.tray.stats`）；作业为 `omp.tray.glance` 行（`omp.hud.glance`、`omp.hud.spark`、`omp.tray.stage`）或 `omp.tray.out`；完成汇总卡片为 `omp.tray.doing`。最后是 `omp.tray.why`（`text`：`failed` 卡片的失败原因，取代原来的内容行）和 `omp.tray.acts`（由多个 `button` 组成的 `row`，各按钮的 `actions.click` 为 `<act>=<ref>`，操作有 `tray.retry`、`tray.thread`；此行占用模型所在的行，第一个按钮采用状态色；按下时如果这一行滚到了指针下方，不会触发点击）。Tern 不绘制 `omp.tray.dot`，而是用状态形状代替。 |
| `omp.tray.peek` | `col` | `ref`。单张卡片的详情，收到 `tray.peek` 请求后发送：`omp.tray.peek.head`（圆点、名称、`omp.tray.peek.meta`、时间，最后是若干 `button`）、`omp.tray.peek.task`，然后是智能体的 `omp.tray.tail`（包含若干 `omp.tray.ev` 行，`state` 为 `ok`、`err` 或 `run`）、作业的小部件和 `omp.tray.out`，或完成汇总卡片的 `omp.tray.done` 列表。列表中每个已结束的智能体占一行 `omp.tray.done.item`（`ref`、决定圆点颜色的 `status`：`done`、`failed` 或 `stopped`，可打开时还有 `actions.click`；子节点为圆点、`omp.tray.name`、`omp.tray.line`、`omp.tray.meta`），最后可跟一段 `omp.tray.done.more` 文本。用 ↑/↓ 在各行之间移动，按 ⏎ 打开。 |

用户操作以 `omp.tray` 节点上的操作事件发给程序（`{"ev":"action","id":…,"act":…,"value":…}`）：

| `act` | `value` | 触发时机 |
| --- | --- | --- |
| `tray.peek` | 卡片的 `ref` 或空值 | 点击卡片、选中后按 Space，或详情打开时按 ←/→。以下情况值为空：显示详情时在任意位置按 Esc、再次按 Space、点击详情的关闭按钮，或将选择移到带 `look:false` 的卡片或 MAIN 栏上。 |
| `tray.open` | 卡片的 `ref` | 双击、按 ⏎（在完成汇总卡片上按 ⏎ 则改为请求详情）、点击带 `look:false` 的卡片或在窗格放不下详情时点击卡片、点击单行状态栏、放不下卡片时点击圆点，或在卡片菜单中选择 Open chat（作业为 Open）。打开的是智能体自己的视图或作业面板。 |
| `tray.thread` | 卡片的 `ref` | 点击卡片上指定此操作的按钮（Log、Output、Result）。 |
| `agent.steer` | 卡片的 `ref` | 在运行中的智能体菜单中选择 Steer…。 |
| `tray.stop` | 卡片的 `ref` | 在排队中或运行中的卡片菜单中选择 Stop turn（智能体）或 Cancel（作业）。 |
| `tray.kill` | 卡片的 `ref` | 在智能体菜单中按下 Kill，并在 3 s 内再按一次。第一次按下后，卡片上会显示“Kill? Press again”，点击这条提示也算第二次按下。 |
| `tray.dismiss` | 卡片的 `ref` | 在状态已稳定的卡片菜单中选择 Dismiss。 |
| `fleet.tape` | `on` | 点击 Tape 按钮。 |
| `agents.open` | | 轻点手机上的胶囊按钮。托盘内没有其他操作会打开智能体中心。 |

`omp.tray.peek` 中的按钮和其他按钮一样，发送自己的 `actions`。

## 工作时间轴 {#tape}

启用 `tray` 功能后，Work Tape 会按时间展示托盘中的各项工作。收到 `fleet.tape=on`（点击托盘的 Tape 按钮或在托盘中按 T）后，将它作为带 `role:"omp.overlay.tape"` 的全尺寸模态覆盖层的唯一子节点发送；收到 `fleet.tape=off` 后将它移除。Tern 会绘制泳道、时间轴、时间光标和旁边的时刻检查器。子节点只提供数据，不会挂载。

| 节点 | 种类 | 属性和子节点 |
| --- | --- | --- |
| `omp.tape` | `col` | `start` 和 `now`（距纪元起点的毫秒数：时间轴从 `start` 延伸到表示当前时刻的 `now`）、`follow`（光标跟随当前时刻时为 `true`）。子节点：按托盘顺序，每项工作一个 `omp.tape.lane`。 |
| `omp.tape.lane` | `col` | `ref`（取自卡片）、`name`、`kind`（`agent` 或 `job`）、`status`（与托盘相同）、`meta`（名称下方的一行简短文字，省略时显示泳道自身的持续时间）。子节点：该泳道的各个 `omp.tape.span`。 |
| `omp.tape.span` | `row` | `t0`、`t1`（距纪元起点的毫秒数；尚未结束时省略 `t1`，时间段就会延伸到 `now`）、`state`（`run`、`ok`、`err`）、`label`（一个短句，例如“Edit dialog.css”）、`target`（可选：`{"kind": "file" \| "agent" \| "job" \| "url", "value": …, "line": …}`，检查器提供的跳转入口）。子节点：Shell 调用或作业的各个 `omp.tape.cmd`，最早的排在前面；有两条或更多命令时，Tern 会将它们列在步骤下方，并沿着对应的时间块用刻度标出它们的位置。 |
| `omp.tape.cmd` | `row` | 该时间段内运行时启动的程序：`t0`、`t1`（距纪元起点的毫秒数；仍在运行时省略 `t1`）、`state`（`run`、`ok`、`err`：退出状态）、`label`（单行命令源码：`rg -n 'fn main' src`）、`runs`（运行超过一次时，表示运行次数；这类命令的时长为各次运行时长之和，终点为最后一次运行结束的时刻）。 |

光标默认跟随当前时刻，直到用户移动它：可以在轨道或进度条上按下或拖动，用 ←/→ 每次移动 30 s，按 Home 回到起点，按 End 或点击 Follow live 重新跟随当前时刻。用 ↑/↓ 选择泳道。检查器显示所选泳道中光标所在的时间段，如果没有，则显示光标之前最后结束的时间段。文件入口会打开文件（将 `line` 写成 `#L<line>`，相对于窗格目录解析路径），链接入口会打开对应的 URL，时间轴仍保持打开。这些操作都不会发给程序。其他用户操作通过 `omp.tape` 节点发送：

| `act` | `value` | 触发时机 |
| --- | --- | --- |
| `tray.thread` | 泳道的 `ref`，或智能体或作业入口的 `value` | 在泳道上按 ⏎、双击、选择 Open thread，或点击智能体或作业入口；随后发送 `fleet.tape=off`。 |
| `fleet.tape` | `off` | 按 Esc 或选择 Back to Glance。 |
| `tray.retry` | 泳道的 `ref` | 在失败泳道的检查器中选择 Retry。 |

## 智能体与作业信息行 {#fleet-rows}

omp 的聊天记录和消息输入框还有三个由 Tern 设置样式的角色：

- `omp.fleet.receipt`（`col`，`ref` 和 `status` 的写法与托盘相同）：后台智能体或作业完成、失败或停止时留下的回执。依次包含图标、名称和动作词，一行元信息（`+a −b`、时间、`exit N`、费用），摘要，最后是各个 `button`（Show：通过 `tray.open` 打开智能体聊天，或通过 `tray.thread` 打开作业的工具卡片；还有 Retry 或 Re-run）。交付一批已结束的作业时，使用一个 `omp.status-block`，其中包含各作业的回执和备注。
- `omp.fleet.sent`（`row`，`ref`）：用户发给智能体的消息，格式为“You → name: text”。
- `omp.composer.to`（消息输入框中的 `row`，`ref`、`status`）：草稿要发给的智能体。先是 `omp.composer.to.name`，然后是 `omp.composer.to.doing`，最后是一个清除收件人的 `button`。