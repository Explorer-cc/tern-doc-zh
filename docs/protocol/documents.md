# 文档与帧

surface 的内容是一份文档（document），也就是程序构建的节点树。程序把操作（op）按帧（frame）发送，逐帧修改这棵树。

## 文档

节点（node）的形式为 `{"id": string, "k": kind, "p": props, "c": [children]}`。`p` 和 `c` 均为可选。

- Id 由你决定：必须是非空字符串，在 surface 内唯一且尽量简短（omp 使用以 36 为基数的计数器）。组件的 id 在其生命周期内应保持稳定，这样 Tern 才能在更新期间保留其元素、高亮和折叠状态。
- `k` 指定节点类型（kind），必须取自 `hello` 回复列出的词汇表。
- 属性（props）包括该类型特有的属性和所有节点通用的属性。各类型及其属性见[元素](../elements/index.md)。值为 `null` 的属性会被丢弃，效果等同于未提供。
- 文本保存在属性中（`text`、`spans`）。文本类型（`text`、`md`、`code`、`ansi`、`math`、`editor`、`input`、`shimmer`、`el`）将主要文本保存在 `text` 中，由 `text` 和 `splice` 操作修改。程序的字体度量不会被继承。

根节点就是 surface 本身：一个 id 为 surface `id` 的 `col`，不可移动或删除。它的子节点是 [区域](surfaces.md#区域)：你在根节点下添加的节点，id 为 `main`、`dock` 和 `layer`（通常是 `col`）。surface 初始时只有根节点，因此第一帧会添加它所使用的区域。

## 消息输入框功能 {#composer-capabilities}

停靠区（dock）里的消息输入框（composer）无需使用应用角色，也能采用共享布局。在容器上设置 `composerPart: "composer"`，在工具栏上设置 `composerPart: "bar"`。编辑器或其祖先节点上的 `markdown` 可启用 Markdown 渲染（受用户设置限制）；主机启用失焦折叠时，容器上的 `foldUnfocused` 控制是否在失去焦点时折叠。两者都接受布尔值。工具栏上的布尔属性 `responsive` 控制是否根据可用空间折叠。对于消息输入框，后两项默认为 true。只要容器上的布尔属性 `folded` 为真，无论窗格焦点在哪儿，消息输入框都会折叠成紧凑的一行。当文档中其他位置接收按键时，例如焦点在输入框上方的问题上时，请设置此属性。

给消息输入框的直接子节点标上 `composerPart: "fold-row"` 或 `"attachments"`，即可让这些节点在失去焦点时折叠。草稿为空时，说明文字中的附件数也取自附件行。工具栏子节点可使用 `"model"`、`"rate"`、`"effort"`、`"usage"` 或 `"extras"` 参与响应式折叠。直接放在 `"model"` 部件内的 `"effort"` 节点就是模型标签自身的推理强度图标。跟随插入光标的补全覆盖层使用已有的 `anchor: {"caret": editorId}` 属性。

当消息输入框向子智能体发送消息时，停靠区会指明返回路径。带点击操作的 `"exit"` 部件用于返回主会话，也提供鼠标后退操作。每个带点击操作的 `"crumb"` 部件按顺序代表主会话与当前显示的智能体之间的一个层级。Tern 将它们视为该智能体的祖先。

如果消息输入框用问题替换草稿，请在容器上设置布尔属性 `ask`。此时输入框只接收回答，不接收提示词，Tern 绝不会向其中发送提示词。给回答操作所在的行标上 `composerPart: "actions"`；显示问题时，Tern 会将工具栏的模型和推理强度标签保留在这一行。

在消息输入框中单按 Return 会像在聊天中一样，让视图回到最新内容所在的末尾。如果回复显示在别处，例如在 `main` 中某个分支问题的备注下继续追问，请在消息输入框容器上设置布尔属性 `stay`，视图就会留在原处。

若未指定 `composerPart`（或 `ask`、`stay`），外部应用 omp 的角色定义会提供相同的部件。显式指定的部件会覆盖角色映射，即使 Tern 不认识这个部件也一样。

模态覆盖层可以设置布尔属性 `lightDismiss`，启用或禁用在覆盖层外输入时关闭覆盖层的行为。以这种方式关闭时，Tern 会向程序发送 Escape。

## 聊天功能 {#chat-capabilities}

`main` 中的聊天记录也可以用同样的方式启用 Tern 的聊天行为。在各个块上设置 `chatPart`：

| `chatPart` | 设置位置 | 启用的功能 |
| --- | --- | --- |
| `"prompt"` | `main` 中的块 | 用户发送的提示词。每条提示词都会在块的滚动条上留下标记；在手机上长按可打开该回合的菜单。`cx.agents` 将它读作用户消息。 |
| `"reply"` | `main` 中的 `col`（或 `message`） | 一条回复，子节点是程序回答的内容。在手机上长按可打开该回合的菜单。`cx.agents` 将其中的文本（不含已结束的思考）读作助手消息，将其中的 `tool` 节点视为助手使用的工具。 |
| `"thought"` | 回复中的 `section` | 推理过程。连续且已结束的思考会合并为一个可展开的条目，包括同一条回复中的兄弟节点，以及上一条回复末尾与下一条回复开头相接的思考。用户关闭 *Fold thinking*（默认关闭）时，Tern 会保持这些思考展开，并与回答对齐。悬停时，思考会显示 Copy 按钮，点击可复制除 `head` 以外的子节点（`md` 复制为 Markdown 源码）。折叠工作过程时，只有思考的回复也算作工作。其中的 `md` 不解析数学公式。 |
| `"note"` | `main` 中的块 | 对前一个工作块的备注，随该块所在的连续工作一起折叠，不计入数量。 |
| `"working"` | 停靠区中的一行 | 表示回合正在进行的行。直接放在其中的 `starburst` 加载指示器会绘制 Spindle 标志。 |
| `"hud"`、`"queue"` | 停靠区子节点 | 状态胶囊和排队中的提示词，各有自己的背景填充。停靠区下方聊天记录的模糊效果从第一个没有独立背景填充的停靠区子节点上方开始。 |
| `"welcome"` | `main` 中的 `card` | 聊天记录为空时的开场内容。只要 `main` 中除了它就只有间隔、提示消息、没有角色的 `text` 和通知，浮动聊天样式的消息输入框就会显示在这张卡片上方。 |
| `"notice"` | `main` 中的块 | 通知，不算作一个回合，消息输入框仍停留在聊天记录为空时的位置。 |

回复上的布尔属性 `interrupted` 表示回复提前结束，例如用户中断了回复。它没有给出回答，所以折叠工作过程时，之前的工作仍保持展开（见 [`tool`](../elements/work.md#tool)）。

思考上的布尔属性 `live` 表示内容仍在流式传输。在移除 `live` 之前，这段思考不会与其他思考合并；关闭 *Fold thinking* 时，其标题（例如加载指示器和计时器）会保留在原处。如果程序发送仍在流式传输的思考时指定了 `collapsed`，即使关闭 *Fold thinking*，该思考也会保持折叠。流式传输期间是否隐藏思考由程序决定。

开启 Tern 的 *Fold work* 开关（默认开启）后，Tern 会将 `tool` 节点和只有思考的回复分组折叠（见 [`tool`](../elements/work.md#tool)）。Tern 会给元素添加 `data-chat-part`（仍在流式传输的思考还会添加 `data-live`），方便你在样式表中设置各部件的样式。

以 `chat: true` 打开的 surface 会采用用户选择的聊天样式（见[界面表面](surfaces.md)）。不设置这个属性也能使用这些部件，只是外观仍由你选择的类型和样式表决定。

若未指定 `chatPart`（或 `live`），omp 的角色定义（`omp.user`、`omp.assistant`、`omp.thinking…`、`omp.thinking.live`、`omp.tool.spotlight`、`omp.working`、`omp.hud`、`omp.queue`、`omp.welcome`、`omp.notice.*`、`omp.status-block`）会提供相同的部件。只要你设置了 `chatPart`，就完全以它为准：如果 Tern 不认识这个值，无论节点的角色是什么，都不会将它视为任何聊天部件。

## 帧

帧的形式为 `{"sf": surface, "s": seq, "ops": [op…]}`，并以原子方式应用：Tern 只在帧与帧之间绘制文档，因此 surface 用帧取代同步输出（synchronized output）机制。每个 surface 的 `s` 都随帧递增，Tern 会通过 `ack` 事件确认已绘制的内容（[流控](operations.md#流控)）。Tern 不检查 `s` 的顺序；它会在 `ack` 和 `error` 中原样返回该值。

## 帧操作 {#帧-ops}

| 操作 | 形式 | 效果 |
| --- | --- | --- |
| `add` | `["add", id, parent, before\|null, node]` | 在 `parent` 下插入 `node`（整个子树），位置在同级节点 `before` 之前；若 `before` 为 `null`，则插入末尾。`id` 必须与 `node.id` 相等，并且必须提供 `before`。如果子树中的任一节点不符合要求（类型未知、id 重复或超出限制），则整个子树都不会添加。 |
| `set` | `["set", id, props]` | 浅合并属性：每个键都会整体替换对应属性。值为 `null` 时会删除属性。 |
| `text` | `["text", id, "append"\|"replace", string]` | 更新文本类型（`text`、`md`、`code`、`ansi`、`math`、`editor`、`input`、`shimmer`、`el`）的主要文本。对没有文本的节点执行 `append` 会设置文本。`append` 是流式传输路径：`md` 节点会从最后一个未闭合块起重新渲染。 |
| `splice` | `["splice", id, at, del, string]` | 在主要文本的 `at` 位置，将 `del` 个 UTF-16 代码单元替换为给定字符串（用于编辑器编辑、大型粘贴）。`at` 和 `del` 必须是整数，`at + del` 不得超出文本范围，且两端都不得拆分代理对。 |
| `move` | `["move", id, parent, before\|null]` | 重新设置子树的父节点或调整其顺序。`before` 必须是 `parent` 的子节点（或为 `null` 表示末尾），且不能是该节点本身。节点不能移动到自己的子树中。 |
| `del` | `["del", id]` | 删除整个子树。其内部的焦点也会一并移除。 |
| `settle` | `["settle", id]` | 提示该子树短期内不太可能更改。Tern 可以将其扁平化并释放其视图状态。之后任何深度上的操作若作用于该子树，都会使其恢复。`settle` 不会限制任何操作，但在[保留预算](operations.md#保留)内，Tern 会优先丢弃 `main` 中最早 settle 的子节点，并发出 `gone` 事件。 |
| `focus` | `["focus", id\|null]` | 将拥有插入光标和 IME 的 `editor` 或 `input` 设为焦点，或设为无焦点（[输入与事件](input.md#按键)）。焦点移到 `dock` 或 `layer` 的滚动容器内的节点时，容器会滚动到该节点可见的位置，效果与将 `reveal` 设为 `nearest` 相同。 |
| `reveal` | `["reveal", id, "start"\|"end"\|"nearest"]` | 将节点滚动到视野内（例如选中的列表项或搜索结果）。节点所在的 `list` 会滚动到该节点。`main` 中的节点会滚动窗格（screen surface 自身的 `main`）；`dock` 或 `layer` 中的节点则只滚动其所在的容器。`start` 遵循滚动容器的 `scroll-padding`；其他任何位置值都按 `nearest` 处理。只有最新的 `reveal` 会生效。 |
| `scroll` | `["scroll", id, "line-up"\|"line-down"\|"page-up"\|"page-down"\|"start"\|"end"]` | 由你转发的键盘滚动操作（PgUp、PgDn 和 End 会传给程序）：将节点本身或其祖先中最近的滚动容器（带 `max.h` 的 `ansi` 块、`list`、picker 窗格、screen surface 的 `main`）滚动一行、一个视口减一行的高度，或滚动到首尾。将正在跟随尾部的 `ansi` 滚离尾部时，会停止跟随；`end` 会恢复跟随。inline surface 的 `main` 随窗格滚动，且会忽略此操作。功能特性 `scroll`。 |
| `suspend`、`resume` | `["suspend"]`、`["resume"]` | 将窗格交还给网格，并在之后重新接管（[Surface](surfaces.md#打开与关闭)）。 |

操作只通过 id 定位节点，因此更改回滚区深处节点的成本与更改屏幕上节点相同：`["set","t9",{"collapsed":false}]` 会展开任意位置的卡片。

Tern 逐个应用帧操作。若某个操作引用了未知 id、添加了词汇表之外的类型、超出限制或参数格式错误，则仅拒绝该操作，并发出包含其从 0 开始的索引的事件；帧的其余部分仍会应用，因此后续操作看到的是未包含该操作的文档：

```text
← ESC _ tsp;e;{"ev":"error","sf":"s1","s":2,"op":1,"msg":"unknown id t7"} ESC \
```

如果 Tern 完全无法接收某一帧（没有 `sf`、surface 未知或已关闭、`ops` 不是数组，或正文不是 JSON），则会整体丢弃该帧，并发出不带 `op` 的 `error`。

### 示例

向一个 flow surface 发送两帧。第一帧添加 `main`，其中包含一行 Markdown、一个折叠的卡片和一个 shimmer：

```text
→ ESC _ tsp;f;{"sf":"s1","s":1,"ops":[["add","main","s1",null,{"id":"main","k":"col","c":[
    {"id":"m1","k":"md","p":{"text":"Checking the build"}},
    {"id":"t9","k":"card","p":{"head":"cargo check","status":"running","collapsible":true,"collapsed":true},"c":[
      {"id":"o9","k":"code","p":{"lang":"text","text":"Checking stencil-term v0.1.0\n    Finished dev profile in 4.2s"}}]},
    {"id":"w1","k":"shimmer","p":{"text":"Working"}}]}]]} ESC \
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/protocol-documents-before.light.png" srcset="../assets/figures/protocol-documents-before.light.png 2x" alt="一行文字为 Checking the build，一个折叠的 cargo check 卡片带有 Running 状态标记，以及 Working 标签">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/protocol-documents-before.dark.png" srcset="../assets/figures/protocol-documents-before.dark.png 2x" alt="一行文字为 Checking the build，一个折叠的 cargo check 卡片带有 Running 状态标记，以及 Working 标签">
<figcaption>第 1 帧之后。</figcaption>
</figure>

第二帧向 Markdown 追加内容，将卡片标记为完成并展开，移除 shimmer，然后添加结束行：

```text
→ ESC _ tsp;f;{"sf":"s1","s":2,"ops":[
    ["text","m1","append",", then the tests."],
    ["set","t9",{"status":"done","collapsed":false}],
    ["del","w1"],
    ["add","m2","main",null,{"id":"m2","k":"md","p":{"text":"All **42** tests pass."}}]]} ESC \
```

<figure class="tn-figure">
<img class="tn-light" loading="lazy" decoding="async" src="../assets/figures/protocol-documents-after.light.png" srcset="../assets/figures/protocol-documents-after.light.png 2x" alt="该行现在显示 Checking the build, then the tests；卡片显示 Done 及其输出；Working 标签消失，后面出现 All 42 tests pass">
<img class="tn-dark" loading="lazy" decoding="async" src="../assets/figures/protocol-documents-after.dark.png" srcset="../assets/figures/protocol-documents-after.dark.png 2x" alt="该行现在显示 Checking the build, then the tests；卡片显示 Done 及其输出；Working 标签消失，后面出现 All 42 tests pass">
<figcaption>第 2 帧之后：一次绘制，没有中间状态。</figcaption>
</figure>

## Tern 的决定

- **间距。** `main` 中块与块之间，以及单个块内部各部分之间的间隔，遵循 Tern 的节奏。不要为此发送空白 `text` 或 `spacer` 节点。
- **用户设置。** 某些外观由用户设置，而不是属性决定：Markdown 标题的样式（以正文大小标注，或按级别调整大小）、`mode` 缺失或为 `auto` 的 diff 如何布局（内联或拆分）、多次工具调用是否折叠在同一标题下，以及对话记录的聊天样式（Reader、Spine 或 Console）。这些设置都可以实时切换。
- **回退方案。** 对于终端的 `hello` 回复未列出的类型，可以将其作为 `rows` 发送：按已公布的 `cols` 预先渲染的 ANSI 行（[文本与代码](../elements/text.md#rows)）。这适用于逐个组件迁移渲染器。

## 时间与动画

- 你无需发送逐帧更新。动态类型（`spinner`、`shimmer`、`elapsed`、`rate`）和文本片段（span）的效果（`fx`）由 Tern 按显示器刷新率驱动，并在窗格隐藏时暂停。
- **年龄，而非时间。** 持续时长以年龄表示：`elapsed.age`（以及 `tool` 的 `age`、`agent` 的 `stats.age`、`tool.age` 和 `retry.age`）是你写入帧时已经经过的毫秒数；倒计时使用负值，Tern 会存储 `start = receive time − age`。无需同步（sync）时钟，更新其他属性的补丁不会重置计时；重放快照仍能保持正确，因为 Tern 在创建快照时会重写年龄值。
- 每种类型的详细信息见[进度与动态效果](../elements/motion.md)。