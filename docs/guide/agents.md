# 智能体与 Carly

## 智能体块 {#agent-blocks}

智能体块（agent block）以聊天形式运行编程智能体（coding agent）。选择 **New agent block** ⇧⌘A (Ctrl+Shift+A) 即可打开一个智能体块。你也可以在 Settings › General › Tabs and splits › New tabs and splits open 中设置，让每个新标签页和新拆分窗格都打开智能体块。

在 Settings › Agents › Default 中，你可以设置智能体块运行哪个智能体（默认是 omp），以及新智能体块的打开位置。

### omp

Tern 围绕 omp 构建，在 Tern 中，omp 以原生界面呈现对话（Settings › Terminal › Programs › Native program surfaces）。**Install omp** 会安装最新稳定版 omp，在后台自动更新，并让所有 Tern 终端中的 `omp` 命令都使用这个版本。**Check for omp updates** 会立即检查更新，**Stop managing omp** 则让你自行管理 omp。

你可以在 Settings › Agents › Chat 或命令面板中调整聊天的显示方式：**Chat style: Reader**、**Chat style: Spine**、**Chat style: Console**、**Fold work**（将工具调用和思考过程归到同一个“Worked for …”标题下，每步一行，不再逐个单独显示调用）、**Fold thinking**（将思考过程折叠为“Thought for 5s”这样的一行，展开后可查看各个步骤，而非直接显示全文）和 **Edits: inline or split**。设置中还有 **Thought lines**，用于指定折叠后每个思考步骤最多显示几行，超出部分会截断（1 到 5 行，默认为 1 行）。选择 **Jump to start of reply** ⌘↑ (Ctrl+Shift+Z) 可回到回复开头。

在 omp 聊天的右键菜单或所在标签页的菜单中，选择 **Copy link to session** ⌥⇧⌘C (Ctrl+Alt+Shift+C)，即可复制指向这次聊天的 `tern://omp?…` 链接。粘贴到保留富文本格式的笔记中时，链接名就是聊天名称。以后打开链接时，无论聊天移到了哪个标签页、会话或窗口，Tern 都会切到前台并显示这次聊天。如果聊天所在的块已关闭，打开链接会在新标签页中恢复会话（`omp --resume`）。

### 其他智能体（ACP） {#other-agents-acp}

开启 Settings › Agents › ACP chats › Open agent commands as ACP chats 后，在新开的 Tern Shell 中输入 `claude`、`codex`、`copilot` 或 `agy`（Antigravity），就会通过 ACP 在 Tern 的聊天界面中打开相应智能体。输入 `command claude` 则会运行 Claude 自己的界面。你可以在 Settings › Agents › Custom agents 中添加任何通过 stdio 使用 ACP 通信的命令，也可以在 Settings › Agents › MCP servers 中为 Tern 聊天界面中的智能体提供更多工具。

### 智能体需要你回应时 {#when-an-agent-needs-you}

当 Tern 在后台运行时，智能体在等待你回应或完成一轮工作时可以发送系统通知。对应的设置是 Settings › Agents › Notifications › Needs attention 和 Turn finished。等待你回应的智能体也会出现在待处理收件箱中，选择 **Show needs-attention inbox** ⇧⌘I (Ctrl+Shift+I) 即可查看。已配对的手机也会收到通知，参见[远程主机与手机](remote.md#手机和平板电脑)。

其他标签页或会话里的智能体一旦开始等待你回应，就会浮到当前标签页上方，出现在窗口中央并获得键盘焦点，你可以直接在这里回答。无需再等待时，它就会回到原处。按 Esc（或点击铃铛按钮）可将它留在收件箱里稍后处理。点击周围变暗的区域可将所有待处理的智能体暂时收起。点击智能体的标签页按钮或双击其标题栏可跳转到它所在的位置。如果同时有多个智能体在等待，它们会叠在一起，后面的卡片会从最前面那张的上方露出一部分。点击任一卡片即可将它移到最前面。如果你正在打字，新来的智能体会等你停下来再出现。在 Settings › Agents › Notifications › Bring to the middle 中可以关闭此功能。

## 工作平面 {#workplane}

**New Workplane** 会在单独的标签页中打开一个工作平面（workplane）。你可以平移和缩放这个平面，每个智能体都在各自的主卡片（sheet）中运行。目前只有开发版提供工作平面：从源码构建的 Tern 有此功能，发行版没有。

- **启动智能体**：双击平面或按 N，写下要智能体做的事。按 Enter 后，Tern 会在你点击的位置新建主卡片，以工作平面的目录为工作目录，用这段提示词启动你在 Settings › Agents › Default 中选择的智能体。选择 **New agent block** ⇧⌘A (Ctrl+Shift+A) 可在当前主卡片旁边再添加一个智能体。
- **移动视野**：拖动平面或滚动即可平移，双指捏合或按住 ⌘ 滚动（按住 Ctrl 滚动）即可缩放。按 = 和 - 可逐级缩放，按 1 恢复到 100%，按 0 显示全部内容，按方向键可平移。双击主卡片的顶栏（最上面一行）可将视野移到该卡片。
- **排列主卡片**：拖动顶栏可移动主卡片，拖动右边缘、下边缘或右下角可调整大小。关闭主卡片会关闭对应的智能体；关闭工作平面会关闭所在标签页及其中的所有主卡片。
- **查看主卡片**：顶栏显示交给智能体的任务和本轮已运行的时间，底栏显示智能体当前在做什么以及运行了多少个工具。主卡片只显示对话，进入后才会显示 omp 的欢迎信息和提示词输入框。
- **进入主卡片**：点击主卡片，它就会在平面上方展开，平面则变暗并退到后方。你可以在底部的提示词输入框里回答智能体或引导它调整方向。按 Escape、点击 × 或点击主卡片旁的空白处即可回到平面。
- **子智能体**：当 omp 智能体把工作交给子智能体时，每个子智能体都会显示为一张卡片。这些卡片在主卡片上方和下方排成一圈，分别连到智能体任务中对应的行。点击卡片将这一圈转到该卡片，再次点击即可进入。按 Escape、点击 **Back** 或点击主卡片可将这一圈转回原位。

附属内容会以磁贴（tile）的形式挂在主卡片旁边，用线与主卡片相连：

- **智能体为你编写的文件**。omp 智能体写入 `local://` 文件（如计划或报告）时，每个文件都会以小预览的形式显示在主卡片旁边。预览会渲染 Markdown，标出新文件，并在智能体再次写入时更新。点击预览可按原尺寸打开文件。关闭预览后，智能体再次写入该文件时，预览还会出现。每张主卡片最多显示六个预览。除非你编辑过这些文件，否则预览会随主卡片一起关闭。此功能要求 omp 在本机运行。
- **画中画**。从主卡片以悬浮方式打开的网页、文件或其他块会挂在主卡片旁边，而不是浮在主卡片上方。你可以像调整主卡片一样调整它的大小，移动主卡片时它也会跟着移动。主卡片关闭时，它会移到单独的标签页中。
- **你拖入的文件**。从 Files 窗格或文件管理器将文件拖到主卡片边缘，文件就会打开并挂在主卡片旁边。如果拖到主卡片中央，文件就会发给智能体，与拖到其他智能体块上一样。

你也可以把已有的块拖进工作平面。把终端块拖到平面上，它就会在放下的位置成为一张主卡片；把任意块拖到主卡片上，它就会挂在该卡片旁边。要从其他标签页拖入块，抓住块的拖动手柄，将它拖到工作平面的标签页上并停留，直到工作平面打开（如果直接放在标签页上，或使用 **Move pane to tab…**，它就会占用下一个空位）。暂存的窗格和 New tab 按钮展开的工具条上的块也可以这样拖放：终端可以放到平面上的任意位置，所有块都可以放到主卡片上。将主卡片移到其他标签页后，它就和普通拆分窗格一样，磁贴会浮在它上方。

## 将选中内容发送给智能体 {#sending-a-selection-to-an-agent}

在文件块中选中文本，选择 **Send selection to agent** ⌥⌘L (Ctrl+Alt+Shift+L)。选中的内容会连同文件路径和行号一起填入智能体的提示词输入框。在 Git 差异视图中，直接选中的行或在行号栏选取的行会以 `diff` 格式填入，只包含这些行。参见 [Git](git.md#sending-code-to-an-agent)。

## Carly

Carly 是 Tern 自带的助手。连按两次 ⌘（在 PC 上连按两次 Ctrl），或选择 **Ask Carly…**，即可向她提问。她使用你的 omp 登录凭据，可以切换标签页、打开文件、启动智能体，还能在画布块上绘图。

- **New Carly block** 会以聊天形式打开你和她的对话，包括之前的消息。
- **Carly: New conversation** 会开始新对话。
- **Carly: Scheduled tasks** 会列出你让她定时执行的提醒和检查。
- 在她的输入框或 Carly 块的输入框中按住 Space 即可听写。你说的话会填入输入框，如果至少有两个词，松开按键就会发送。轻按仍然输入空格。听写使用 omp 的语音转文字功能（omp 设置中的 `stt.enabled`）。关闭 Carly 的语音后，你可以在桌面窗口中使用听写。

在 Settings › Carly 中，你可以设置她使用的模型、记忆（她会在每次对话开始时读取这些 Markdown 文件，学到新内容时也会写入这些文件）、语音以及逐项检查心跳清单的频率。
