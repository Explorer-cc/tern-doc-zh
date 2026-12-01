# 尚未逐版归档的软件内公告

Tern 在软件内以 **0.9.32–0.9.41** 为范围列出以下更新，没有标明每条变更的具体版本。这里保留公告的原始顺序，不将某一项算作某个小版本的变更。有独立发布说明的版本请查阅版本索引。

## 新增

| 中文 | English |
| --- | --- |
| 智能体会主动来找你：打开 `Settings › Agents › Notifications › Bring to the middle` 后，如果其他标签页或会话中的智能体在等你答复，它会出现在当前窗口中央，等你答完再回到原处。按 `Esc` 可将它留在收件箱。 | Agents come to you: with Settings › Agents › Notifications › Bring to the middle on, an agent waiting on you in another tab or session comes to the middle of the window to be answered, then goes back; Esc leaves it in the inbox |
| 可以在粘贴的图片或画布上输入文字、移动标注：使用画笔工具时，轻点两下或双击即可输入；拖动文字、便笺、形状或箭头即可调整位置。 | Type and move things on a pasted image or canvas: double-tap or double-click with the pen to write, and drag text, notes, shapes and arrows to move them |
| Tern 界面支持 43 种语言。你可以跟随系统语言，也可以在 `Settings › General › Language` 中自行选择，切换后无需重启。 | Interface languages: Tern speaks 43 languages, following your system or the one you pick in Settings › General › Language, and switches without a restart |
| 内置手册：用 `tern docs` 即可离线阅读和搜索 Tern 文档。 | Built-in manual: tern docs reads and searches Tern's documentation, offline |
| 屏幕标签页支持缩放、平移和全屏。你还可以用鼠标和键盘操作另一台电脑，或调整屏幕传输画质，无需重新连接。 | Screen tabs: zoom and pan, go full screen, hand the pointer and keyboard to the other computer, and change the stream's quality without reconnecting |
| `Files & Editor` 设置页集中管理文件窗格、Markdown、行号、自动换行、自动保存和外部编辑器。 | Files &amp; Editor settings: one page for the Files pane, Markdown, line numbers, wrapping, auto-save and your external editor |
| 使用 `Find pane in all sessions…`（`⌃⌥⌘K`、`Ctrl+Alt+Shift+Space`）或命令面板中的 `Panes` 标签页，即可跳转到任一会话中的任一窗格。 | Find pane in all sessions… (⌃⌥⌘K, Ctrl+Alt+Shift+Space) and the palette's Panes tab jump to any pane of any session |
| 在文件菜单或文件窗格中选择 `Send to Agent…`，即可将文件路径填入智能体的提示词。 | Send to Agent… in a file's menus and the Files pane puts the file's path in an agent's prompt |
| 把块拖到另一个标签页上并稍作停留，标签页就会打开，你可以把块放进去。 | Hold a dragged block over another tab to open that tab and drop the block there |
| 另一台电脑的窗格中的浏览器块可以访问那台电脑的本地服务器；在那台电脑上运行的智能体也可以操作你窗口中的浏览器块。 | Browser blocks of another computer's panes reach that computer's local servers, and agents there can drive browser blocks in your window |
| 代码文件的工具栏会显示文件编码和换行符类型。 | A code file's toolbar shows its encoding and line endings |
| 搜索设置时，可以使用“dark mode”（深色模式）、“word wrap”（自动换行）这样的日常用语。 | Settings search understands everyday words such as "dark mode" and "word wrap" |
| 插件可以自带译文、为自己的块分配专属标签页，还可以绘制散点图。 | Plugins can ship translations, give their blocks a tab of their own and draw scatter charts |
| 在终端中向 omp 提问：在行首输入 `?`，然后写下问题即可。 | Ask omp from the terminal: start a line with ? to ask omp |
| 新增 `Place new blocks` 设置（`Settings › General › Tabs and splits`）：可以让新块在右侧、下方或任何能容纳它的位置打开。 | Place new blocks setting (Settings › General › Tabs and splits): open new blocks to the right, below, or wherever they fit |
| 插件可以在 `actions.menu` 中设置 `hidden = true`，隐藏任意右键菜单项，包括 `Copy`。 | Plugins can hide any context menu item, Copy included, with hidden = true in actions.menu |
| 程序恢复：发生崩溃、系统重启或应用重启后，支持恢复的编辑器、编程智能体和其他工具（包括 omp）会回到上次中断的位置。 | Program resume: editors, coding agents and other tools that support it (omp included) come back where they were after a crash, reboot or restart |
| 用 `tern ctl clawdi` 即可在命令行控制桌面宠物：显示、隐藏、移动、调整大小，或让它做出不同反应。 | tern ctl clawdi controls your desktop pet from the command line: show, hide, move or resize it, or play its reactions |
| 插件可以显示随实时音量变化的电平表，也可以在选择器中平铺各个选项。 | Plugins can show a meter that moves with a live audio level and a picker that lays its items out as tiles |
| 欢迎动画：每次新建 omp 聊天，窗格里都会播放一段不同的短动画（`Settings › Appearance › Programs › Welcome intro`）。 | Welcome intro: new omp chats open with a short animation across the pane, a different one each time (Settings › Appearance › Programs › Welcome intro) |
| 标签页滑动切换：在 `Tiles` 布局中，切换时下一个标签页会滑入视野；用三指轻扫时，标签页会跟着手指移动（`Settings › Appearance › Slide between tabs`）。 | Sliding tabs: in the Tiles layout, switching tabs slides the next one into view, and a three-finger swipe follows your fingers (Settings › Appearance › Slide between tabs) |
| `Dock` 布局（`Settings › Appearance › Layout`）：终端铺满窗口，标签页、命令输入框和通知集中在底栏，菜单和面板也从这里展开。 | Dock layout (Settings › Appearance › Layout): terminals fill the window, and one bar at the bottom holds your tabs, a command field and notifications, with menus and panels opening out of it |
| 插件可以响应其显示区域以外的点击（`actions.outside`），也可以在自己的设置页添加搜索框（`slot = "search"`）。 | Plugins can react to clicks outside what they show (actions.outside) and put a search field on their settings page (slot = "search") |
| 在命令面板中选择 `Report an issue or performance problem`，即可直接从 Tern 向团队发送反馈、截图或一小段性能录制。 | Report an issue or performance problem (palette): send feedback, a screenshot or a short performance recording to the Tern team from Tern |
| 标签页预览卡：将指针停在标签页上，即可查看其中的窗格，以及各窗格的 CPU 和内存用量。 | Tab cards: rest the pointer on a tab to see its panes and their CPU and memory use |
| omp：`/fork window` 会在新标签页中打开分叉出的对话；消息输入栏会显示当前代码分支、分支上的改动及对应的拉取请求。 | omp: /fork window opens the fork in a new tab, and the composer bar shows the branch, its changes and its pull request |
| 窗格录制：在命令面板或窗格菜单中选择 `Record pane`，即可录下终端窗格显示的内容，录制中可以暂停。已登录 Stencil 的用户停止录制后可以获得分享链接。 | Pane recording: record what a terminal pane shows (Record pane in the palette or the pane menu), pause when you need to, and get a link to share when you stop (signed in to Stencil) |

### omp 与智能体聊天

| 中文 | English |
| --- | --- |
| 折叠工作过程（`Settings › Agents › Chat` 或命令面板中的 `Fold work`）：智能体的工具调用和思考过程归在 `Working` 下，结束后显示为 `Worked for 39.6s` 这样的耗时摘要。每个步骤占一行，点击步骤或展开箭头可查看详情。 | Fold work (Settings › Agents › Chat, or the palette): an agent's tool calls and thoughts group under "Working", then "Worked for 39.6s", one line per step; click a step or the caret to open it |
| 折叠思考过程（`Fold thinking`）：每段思考以 `Thought for 5s` 这样的摘要显示为一行，展开后可查看具体步骤。 | Fold thinking: a thought reads as a "Thought for 5s" line that opens into its steps |
| `Thought lines`（`Settings › Agents › Chat`）：设置思考步骤折叠后仍显示多少行。 | Thought lines (Settings › Agents › Chat): how many lines a folded thinking step keeps |
| `Glance`：omp 托盘会列出运行中和已结束的智能体与任务，失败项排在最前。每张卡片上有 `Retry` 按钮或运行结果（需要最新版 omp）。 | Glance: omp's tray keeps running and finished agents and jobs in view, failures first, with Retry or the result on each card (needs the latest omp) |
| 对话线程：在回复中点击智能体名称，即可直接在对话里展开它正在执行的步骤。 | Threads: click an agent's name in a reply to unfold its live steps right in the conversation |
| `Work Tape`：所有智能体和任务都列在同一条时间线上，可以拖动查看任意时刻（点击托盘中的 `Tape` 按钮，或使用 `/hub`）。 | Work Tape: every agent and job on one timeline you can scrub (the tray's Tape button, or /hub) |
| 滑动答题卡：向右、向左或向上滑动卡片，即可依次回答一组是非题。 | Swipe decks: answer a run of yes/no questions by swiping cards right, left or up |
| 后台智能体完成工作后会留下一份回执，列出它所做的改动、耗时和费用。 | A background agent that finishes leaves a receipt with what it changed, its time and its cost |
| 按 `⌘.`（`Ctrl+Alt+.`）可将键盘焦点移到托盘。 | ⌘. (Ctrl+Alt+.) moves the keyboard into the tray |
| 在消息开头输入 `@agent`，即可将消息发给对应的智能体。 | Start a message with @agent to send it to that agent |
| 模型切换器会用图表对比各模型的价格和智能水平（需要最新版 omp）。 | The model switcher charts your models' price against their intelligence (needs the latest omp) |
| 点击工具调用中的文件路径，即可在聊天旁边打开文件。 | Clicking a file path in a tool call opens the file beside the chat |
| 在 `Settings › Appearance` 中，可让所有聊天样式的 Markdown 配色跟随主题。 | Markdown colors (Settings › Appearance) can follow your theme in every chat style |
| @ 提及：在 omp 的消息输入框中输入 `@`，即可直接选择文件、模型、智能体、会话、拉取请求、议题等（需要最新版 omp）。 | @ mentions: type @ in omp's composer to pick files, models, agents, sessions, pull requests, issues and more right at the prompt (needs the latest omp) |
| 草稿编辑器：按 `⌃G`（`Ctrl+G`）即可在全尺寸 Markdown 编辑器中打开 omp 输入框里的草稿；草稿超过一行时，也可以点击右上角的展开按钮。按 `Esc` 后，编辑好的文字会回到输入框，光标仍停在刚才编辑的位置。 | Draft editor: ⌃G (Ctrl+G), or the expand button at the top right of a draft that runs past a line, opens the omp composer's draft in a full-size Markdown editor; Esc puts the edited text back in the composer, the caret where you left it |
| 附件在草稿编辑器中显示为可整体删除的标记，将指针停在图片标记上即可预览。底部附件栏会列出所有附件，已移除的附件会淡化显示，点击即可恢复。粘贴的文本会就地展开；粘贴或拖入的图片和文件则会成为附件。 | Attachments in the draft editor show as tokens that delete whole (hover a picture's to preview it), a strip along the bottom lists them (a removed one dimmed, a click puts it back), pasted text expands in place, and pictures or files pasted or dropped in are attached |
| 标注粘贴的图片：点击粘贴到 omp 中的图片，即可在发送前涂画、添加文字、箭头和形状，也可以裁剪图片或给敏感信息打上马赛克。 | Annotate pasted images: click an image you pasted into omp to draw, add text, arrows and shapes, crop it or pixelate secrets before sending |
| 首次在终端中运行 Claude Code、Codex 或 Copilot 时，Tern 会询问是在 Tern 聊天界面还是智能体自己的界面中打开（`Settings › Agents › ACP chats`）。 | Running Claude Code, Codex or Copilot in a terminal for the first time asks whether to open it in Tern's chat or the agent's own interface (Settings › Agents › ACP chats) |

### iOS 与 Android

| 中文 | English |
| --- | --- |
| 在按键栏的方向键上向上轻扫，即可输入 `Home`、`End`、`Page Up` 或 `Page Down`。 | Swipe up on the key row's arrows for Home, End, Page Up and Page Down |
| Android 新增 OpenGL ES 开关（`Settings › Advanced › Rendering`），供因图形驱动问题而无法正常显示 Tern 的手机使用。 | OpenGL ES switch (Settings › Advanced › Rendering) on Android, for phones whose graphics driver draws Tern wrong |

### Carly

| 中文 | English |
| --- | --- |
| 按住 `Space` 即可口述，松开时内容会发给 Carly（需要 omp 的语音转文字功能）。 | Hold Space to dictate: what you say goes to Carly when you let go (needs omp's speech-to-text) |
| Carly 可以自行读取、搜索和编辑文件，也可以执行命令。 | Carly reads, searches and edits files and runs commands on her own |

## 变更

| 中文 | English |
| --- | --- |
| 在大窗口中切换浅色和深色模式更快了。 | Switching between light and dark is quicker in large windows |
| 通知横幅到时会向右滑出。 | Notification banners slide off to the right when they time out |
| 在图片查看器和文件块中，透明图片的背景从棋盘格改为纯黑或纯白。 | Transparent images in the lightbox and file blocks sit on black or white instead of a checkerboard |
| Mermaid 图表使用界面字体，并跟随当前主题配色。 | Mermaid diagrams use the interface font and your theme's colors |
| 审查文件时，已审查的文件旁会显示对勾，不再显示“Mark reviewed”（标记为已审查）按钮。 | Reviewed files in a review get a check beside them instead of a Mark reviewed button |
| 默认开启“Close empty sessions”（关闭空会话，位于 Settings › Sessions › Closing）。关闭最后一个标签页时，会话也会随之关闭。 | Close empty sessions (Settings › Sessions › Closing) is on by default: a session closes with its last tab |
| 提示框、菜单、弹出面板、设置页面和命令面板的布局更简洁，也更接近 Mac 原生界面。 | Alerts, menus, popovers, Settings pages and the palette have a cleaner, more Mac-like layout |
| 标签页、会话切换器和收件箱现在和 omp 托盘一样，同时用形状和颜色区分待你处理、已失败和已完成的事项。 | Tabs, the session switcher and the inbox show what waits on you, failed or finished by shape as well as color, as omp's tray does |
| Lens 现已更名为命令视图（Command views）。Settings › Keyboard 只列出适用的快捷键。 | Lenses are now called Command views, and Settings › Keyboard lists only the shortcuts that apply |
| 在更改列表中，已审查的文件会显示“Reviewed”（已审查）标记，不再显示复选框。 | Reviewed files in the changes list carry a Reviewed mark instead of a checkbox |
| 如果流程图太宽，在窄窗格里放不下，就改为从上到下绘制，不再缩成难以辨认的细条。 | Flowcharts too wide for a narrow pane are drawn top-down instead of shrinking to an unreadable strip |
| CPU 卡片、任务管理器和数据库图表更容易看清了。 | The CPU card, the task manager and database plots are easier to read |
| 在 Linux 上，打开网页不再需要 bubblewrap。Tern 启动网页时不再使用 WebKit 沙箱，因此在无法运行 bubblewrap 的环境中，网页会用 WPE WebKit 打开，而不是 WebKitGTK。 | On Linux, web pages no longer need bubblewrap: Tern starts them without WebKit's sandbox, so where bubblewrap can't run they open in WPE WebKit instead of WebKitGTK |
| macOS 界面恢复使用 Geist 字体。如果你想继续用系统字体，可在 Settings › Appearance › UI font 中输入 `system-ui`。 | The interface is set in Geist again on macOS instead of the system font; type system-ui in Settings › Appearance › UI font to keep the system font |
| 界面改用系统无衬线字体，外观更简洁。 | Refined look: a cleaner interface set in the system's sans-serif font |
| 窗格、标签页、速览和调度中心的动画更流畅，即使中途打断，也能从当前位置继续。 | Smoother motion: panes, tabs, peek and Mission Control move naturally and pick up where they are when interrupted |
| 从 omp 聊天或 Markdown 视图复制内容时，默认复制纯文本。要保留格式，可右键选择“Copy as Markdown”。 | Copying from an omp chat or Markdown view copies plain text; right-click › Copy as Markdown keeps the formatting |
| 默认界面字体的斜体现在使用 Geist 自带的斜体字形，不再将常规字形倾斜显示。 | Italic text in the default UI font now uses Geist’s own italic face instead of slanted regular text |
| 按钮文字后会以低对比度显示快捷键，破坏性操作按钮也不再那么醒目。 | Buttons show their shortcut as a quiet hint after the label, and destructive buttons are less loud |
| Dock 加宽并移到窗口控制按钮旁。切换工具时，高亮底板会滑到当前工具的位置。 | The Dock layout is wider, sits beside the window controls and marks the active tool with a panel that glides between them |
| 插件尝试重命名不存在的标签页或更改其颜色时，会收到错误。重新排列标签页时，未列出的标签页会留在原位。 | Plugins that rename or recolor a tab that doesn't exist now get an error, and arranging tabs leaves the ones not listed where they are |
| 在 Settings › General 的“At the edge of a tab”中，可以设置焦点移到标签页边缘后再向外移动时的行为：停在原处、转到下一个标签页，或绕回另一端。此项取代了“Move focus past the edge to the next tab”；如果你之前开启了旧选项，更新后会重置为“Stay”（停在原处）。 | At the edge of a tab (Settings › General): moving focus past a tab's edge can stay put, go to the next tab or wrap around. It replaces Move focus past the edge to the next tab; if you had that on, it goes back to Stay |
| 新建的块会按行列整齐排布，填满标签页。 | New blocks fill a tab in neat rows and columns |
| Settings › Appearance › Programs 中的“Chat width”（聊天宽度，原名“Spine width”）现在也适用于 Reader 聊天样式。如果你之前调整过宽度，更新后会重置为“Standard”（标准）。 | Chat width (Settings › Appearance › Programs, formerly Spine width) now applies to the Reader chat style too; a width you set before goes back to Standard |
| 命令面板、选择器和对话框的外观更简洁了。 | Cleaner look for the palette, pickers and dialogs |
| 切换标签页更快了，尤其是切换到含有智能体聊天的标签页时。 | Switching tabs is faster, especially to tabs with agent chats |
| 持续接收输出或桌面宠物休息时，界面更流畅，也更省电。 | Smoother and lighter on power while output streams in or the desktop pet rests |
| 在 macOS 画布上，浏览器块中的网页和文件预览现在和其他画布内容一样，会随所在的块移动、淡入淡出和缩放。 | Web pages in the canvas: browser blocks and file previews move, fade and zoom with their block like the rest of the canvas (macOS) |
| 终端繁忙时占用的 CPU 更少。即使大量输出中带有颜色、重音符号或图片，也能更快绘制。 | Busy terminals use less CPU: heavy output with colors, accents or images draws faster |

### omp 与智能体聊天

| 中文 | English |
| --- | --- |
| 在 Work Tape 中，可以通过捏合、滚动或按 `W` / `S` 缩放和平移时间线。按 `F` 可让单个步骤完整显示，按 `0` 可查看整条时间线。步骤按工作类型着色，所选轨道的明细显示在下方（需要最新版 omp）。 | Work Tape: zoom and pan the timeline (pinch, scroll or W/S; F fits a step, 0 shows it all), with steps colored by the kind of work and the selected lane's breakdown below (needs the latest omp) |
| “Fold work”（折叠工作步骤）和“Fold thinking”（折叠思考过程）取代了“Fold tool calls”和“Expand thoughts”。两个新选项默认关闭，所以聊天会完整显示每次工具调用和思考过程。“Fold thinking into tool calls”选项已移除。 | Fold work and Fold thinking replace Fold tool calls and Expand thoughts and start off, so chats show every call and thought in full; Fold thinking into tool calls is gone |
| Chat style、Context line 和 Keep composer open 三项设置已移至 Settings › Agents › Chat。 | Chat style, Context line and Keep composer open moved to Settings › Agents › Chat |
| 思考过程现在沿一条线逐步显示。输出期间聊天内容不再跳动；输出结束后，较早的步骤会平滑收起。模型重复输出的行只显示一次，旁边注明次数。 | Thoughts read as steps on a line: the chat no longer jumps while one streams, older steps fold smoothly once it ends, and a line the model repeats shows once with a count |
| 在 omp 中输入的文字会立即显示，即使输入框还没出现，或 omp 正忙也不例外。 | What you type into omp shows at once, even before its composer appears or while it's busy |
| 添加附件后会立即显示附件标签，加载期间还会显示进度条。 | Attachments show their chip at once, with a progress bar while they load |
| 点击回复中的智能体名称，或等待卡片中对应智能体的小卡片，即可打开它的聊天。命令的小卡片会显示实时输出（需要最新版 omp）。 | Clicking an agent's name in a reply, or its tile in a wait card, opens its chat; a command's tile shows its live output (needs the latest omp) |
| 智能体读取的图片会排成一行卡片。将指针停在卡片上即可预览，点击即可打开（需要最新版 omp）。 | Images an agent reads gather into a row of cards: rest on one to preview it, click to open it (needs the latest omp) |
| 回复中的图表、SVG 图形和图片会按自身尺寸居中显示。 | Diagrams, SVG figures and pictures in replies sit centered at their own size |
| 后台智能体和命令结束后，只用低对比度的一行文字显示，并归入相应的工作记录一起折叠（需要最新版 omp）。 | Finished background agents and commands read as one quiet line and fold into work runs (needs the latest omp) |
| 智能体之间的 IRC 消息会以紧凑的引文显示，几秒后收起为一行。 | Agent-to-agent IRC messages read as one compact quote that folds to a single line after a few seconds |
| 指针停在消息上时才会显示用量以及复制、回退按钮，快速划过时不会触发。 | Usage and the Copy and Rewind buttons appear when the pointer rests on a message, not as it sweeps past |
| 使用 Console 聊天样式时，附件的外观与 omp 终端里一致。 | In the Console style, attachments look as omp draws them in a terminal |
| 用 `?` 提问时，omp 会用一行文字显示正在做什么，随后在同一处显示答案。 | Calmer ? answers: while omp works, one line shows what it's doing, then makes way for the answer |
| 以 `?` 开头的行现在会显示为问题，不再看起来像一条出错的命令。你也可以用 `?` 询问与 Tern 本身有关的问题。 | A ? line reads as a question rather than a broken command, and ? can answer questions about Tern itself |
| 在 Tern 的智能体块和聊天中，omp 知道自己运行在 Tern 里，也知道如何操作 Tern。 | omp in Tern's agent blocks and chats knows it runs in Tern and how to drive it |
| omp 的 `@` 提及列表会从搜索栏向上展开，并补全你输入的内容（需要最新版 omp）。 | omp's @ mention list opens upward from its search bar and completes what you type (needs the latest omp) |
| 对已发送的提示词选择“Copy message”（复制消息）时，其中的图片也会一并复制（需要最新版 omp）。 | Copy message on a sent prompt copies its pictures too (needs the latest omp) |
| 首次运行 Claude Code、Codex 或 Copilot 时，Tern 会在提示框中询问打开方式，不再在终端里询问。 | The first run of Claude Code, Codex or Copilot asks how to open it in an alert instead of the terminal |
| 托盘会模糊显示从其下方滚过的内容。已完成的智能体会合并显示为一个 ✓，旁边注明数量；选择器的按钮也更紧凑了。 | The tray blurs what scrolls under it and folds finished agents into one ✓ with a count, and pickers get compact buttons |
| 在 omp 输入框中键入 `@` 即可打开提及搜索栏，查找文件、模型、智能体等。 | @ mention search: @ in omp's composer opens a search bar for files, models, agents and more |
| omp 会用实时波形显示语音活动。通话面板（`/live`）新增字幕，显示它听到的内容；听写时还会显示已录制的时长。 | Voice in omp shows as a live wave: the call panel (/live) adds captions of what it hears, and dictation shows the time recorded |
| 在 `/btw` 便笺的回答中选取文字时，不再将输入框的回复对象切换为该便笺（需要最新版 omp）。 | Selecting text in a /btw note's answer no longer points the composer at the note (needs the latest omp) |
| 在 omp 输入框中，草稿超过 12 行后可在框内滚动；窗格较矮时会更早开始滚动。淡色滚动条提示还有更多内容，聊天记录、模型标签和欢迎信息仍留在视野内。 | A long draft in the omp composer scrolls after 12 lines, or sooner in a short pane, with a light scrollbar showing there is more, so the transcript, the model chip and the welcome stay in view |
| 回复 `/btw` 便笺时，点击便笺以外的区域即可返回主聊天继续回复。 | Clicking away from a /btw note you're replying to goes back to replying in the chat |
| 长代码块占用的 CPU 更少了，即使开着屏幕阅读器，流式显示和滚动也很流畅。 | Long code blocks use less CPU and stream and scroll smoothly, even with a screen reader running |
| 智能体托盘中圆点的顺序与卡片顺序保持一致。 | The agent tray's dots keep the same order as its cards |
| 滚动经过正在绘制的 Mermaid 图表时不再卡顿。 | Scrolling past Mermaid diagrams no longer stutters while they draw |
| 智能体托盘会分开显示正在等待子智能体的智能体和尚在工作的智能体。 | The agents tray shows agents waiting on their subagents apart from the ones still working |

### Carly

| 中文 | English |
| --- | --- |
| Carly 的工作步骤现在和其他智能体一样分组显示：最近几个步骤列在“Working”下，完成后收起，显示为“Worked for 31.0s”这样的耗时摘要。 | Carly's steps group like an agent's work: her last few under "Working", folded under "Worked for 31.0s" when she's done |
| 与 Carly 语音交流时，玻璃球会随你们两人的声音律动，卡片上会显示她听到的内容和她的回答。 | Talking to Carly looks like a conversation: a glass orb that moves with both your voices, and a card with what she heard and what she says |

### iOS 与 Android

| 中文 | English |
| --- | --- |
| 在手机和移动浏览器上，可以一次看到一台电脑所有窗口中的全部会话和标签页（电脑也需要更新到此版本）。 | The phone and mobile browsers show every session and tab of a computer at once, from all of its windows (once the computer runs this version too) |
| 手机上的提示框、浮层面板和选中的答案更符合 iOS 的原生样式。 | Alerts, sheets and picked answers on the phone look more at home on iOS |
| 长按时，会先看到按下效果并感到轻微振动，然后才弹出菜单。 | Touch and hold responds with a press and a haptic tap before its menu opens |
| 在提示符处输入时，手机快捷键栏会显示全部四个方向键。 | The phone key row shows all four arrow keys at a prompt |
| Android 上的栏、浮层面板和聊天输入框现在也采用磨砂玻璃效果，与其他平台一致。 | Bars, sheets and the chat composer are frosted glass on Android, as on other platforms |
| 长按聊天输入框即可查看该聊天的智能体、跳转到某个智能体或停止它们。这一操作取代了 Agents 和 Main 按钮。 | Agents from the composer: hold a chat's composer to see its agents, jump to one or stop them, in place of the Agents and Main buttons |
| 收起的输入框会显示 omp 当前在做什么，以及已经用了多长时间。每个聊天只显示一个总费用，其中包含智能体的费用。 | A folded composer shows what omp is working on and for how long, and a chat's cost is one total, agents included |

### macOS

| 中文 | English |
| --- | --- |
| 辅助功能工具和智能体可以立即访问 Tern 的整个窗口。它们完成操作后，Tern 就不再为它们占用 CPU。 | Accessibility tools and agents see Tern's whole window right away, and Tern stops using CPU for them once they're done |

## 修复

| 中文 | English |
| --- | --- |
| 粘贴大图或截图时，窗口不再卡住，期间的按键输入也不再延迟。 | Pasting a large image or screenshot no longer stalls the window or holds back the keys you type meanwhile |
| 标签栏已满时，打开或关闭标签页，其余标签会平滑移到新位置，不再突然跳动。 | Tabs slide into place instead of jumping when you open or close one in a full tab bar |
| 调整窗口大小时，不再出现程序输出只绘制了一半的画面。 | Resizing the window no longer shows a program's output half-drawn |
| 在所有主题中，命令面板、菜单和列表里的高亮行都恢复了醒目的显示效果。 | The highlighted row in the palette, menus and lists stands out again in every theme |
| Tern 启动的智能体和程序又能调用正确的 `tern` 了。在 macOS 上，如果 `tern` 链接指向旧版 Tern，它会改为指向你实际启动的版本。 | Agents and programs Tern starts run the right tern again, and on macOS a tern link to an older Tern moves to the one you launch |
| 单击标签页时，即使鼠标稍有移动，也不会误触拖动。 | Clicking a tab no longer picks it up to move it when the mouse moves a little |
| 通过 Tailscale 连接另一台电脑时，不会再因为对方运行旧版 Tern 而连接失败。 | Connections over Tailscale no longer fail when the other computer runs an older Tern |
| 在 zsh 中，即使语法高亮插件加载较晚，按 `Enter` 也能正常执行命令。 | In zsh, Enter runs commands again when a syntax-highlighting plugin loads late |
| 用 `?` 提问在 fish 中不再出错，在 PowerShell 中也不再跑到错误的文件夹下执行。 | ? questions no longer break in fish or run in the wrong folder in PowerShell |
| 从程序坞启动 Tern 后，也能在使用 Git LFS 的仓库中打开 Git 块。 | Git blocks open in repositories that use Git LFS when Tern starts from the Dock |
| Markdown 文件现在能显示通过本地路径、`file://` 或 `data:` URL 引用的图片。 | Markdown files show their images from local paths, file:// and data: URLs |
| 从 Markdown 笔记复制内容时得到的是纯文本；选择“复制为 Markdown”则会保留格式。 | Copying from a Markdown note gives plain text; Copy as Markdown keeps the formatting |
| 浏览器块与其他窗格并排时不再模糊；打开另一台电脑上的 HTML 文件时，也不再显示空白页。 | Browser blocks no longer blur beside other panes, and show another computer's HTML files instead of a blank page |
| 在 Windows 和 Linux 的 Screen 标签页里，按 `Ctrl` 时，另一台电脑收到的也是 `Ctrl`。 | In Screen tabs on Windows and Linux, Ctrl reaches the other computer as Ctrl |
| 更新后，`tern remote serve` 会运行新版本。 | After an update, tern remote serve runs the new version |
| `tern web serve` 出错时会报告错误，不再卡住浏览器标签页。 | tern web serve reports an error instead of freezing the browser tab |
| 关闭空笔记不再留下空文件。 | Closing an empty note no longer leaves an empty file behind |
| 即使文件夹不是 Git 仓库，也能正常移动和关闭它的 Git 块。 | A git block on a folder that isn't a repository can be moved and closed again |
| 设置中的控件现在在各自行内居中显示；较长的主机名也不会再被“文件”窗格的按钮遮住。 | Controls in Settings sit centered in their rows, and long host names no longer run under the Files pane's buttons |
| 用于跳到窗格最新输出的按钮下方不再出现深色方块。 | The button that jumps to a pane's latest output no longer sits on a dark square |
| 停止抚摸 Clawdi 后，它就不再打呼噜。 | Clawdi stops purring once you stop petting it |
| 在安装了 ABKit 的 Linux 上，打开网页或智能体的浏览器不再导致 Tern 卡住后退出。 | On Linux with ABKit installed, opening a web page (or an agent's browser) no longer freezes Tern and then closes it |
| 在使用 NVIDIA GPU 和 KDE Plasma 的 Linux 上，即使合成器暂时保留画面帧，Tern 窗口也不会再卡住。 | On Linux with an NVIDIA GPU under KDE Plasma, Tern's windows no longer freeze while the compositor holds their frames |
| 将指针移到某些空格字符旁的文字上，或屏幕阅读器追上繁忙标签页的输出进度时，Tern 不再崩溃。 | Tern no longer crashes when pointing at text next to some kinds of spaces, or when a screen reader catches up on a busy tab |
| 用管道把 `tern` 命令的输出传给另一程序时，即使对方提前退出，`tern` 命令也不会再崩溃。 | tern commands no longer crash when their output is piped into a program that exits early |
| 关闭会话或块时，附在上面的笔记不再丢失。 | Notes on a session or block are no longer lost when it closes |
| 在一个窗口保存设置，不会再覆盖另一个窗口中做出的更改。 | Settings changed in one window are no longer lost when another window saves |
| “暂存窗格”（`⌃⇧↓`）也能用于已渲染的 Markdown 块。 | Park pane (⌃⇧↓) works on rendered Markdown blocks |
| 笔记本的代码单元格恢复显示代码。 | Notebook code cells show their code again |
| 透明图片现在以主题背景为底，不再衬着一块深色底板。 | Transparent images show on the theme's background instead of a dark board |
| omp 工作时，Clawdi 会显示思考状态。 | Clawdi shows that it's thinking while omp works |
| 在 bash 中，用 `Ctrl+R` 搜索历史记录后按 `Tab`，会保留找到的命令。 | bash: Tab after a history search (Ctrl+R) keeps the command it found |
| 使用“聚焦标签页列表”后，即使窗格中的程序运行结束，焦点也会留在列表中。 | Focus tab list keeps focus when a program in a pane finishes |
| 焦点在其他窗格时，浏览器块仍能清晰显示；缩放后也能正常滚动。 | Browser blocks stay sharp when another pane has focus and scroll again when zoomed |
| 在 `tern web serve` 中预览 PDF 不再卡住浏览器标签页。 | PDF previews in tern web serve no longer freeze the browser tab |
| 窗口右边缘的滚动条又可以拖动了。 | Scrollbars at the window's right edge can be dragged again |
| 如果 Clawdi 上次保存的位置已经不可见，例如拔掉显示器后，它会回到屏幕内。 | Clawdi comes back on screen when its saved spot is no longer visible, such as after unplugging a display |
| 在 Dock 布局中，账户和主机弹出面板现在紧贴停靠栏，不再悬在上方。 | The account and host popover in the Dock layout sits on the dock instead of floating over it |
| AI 用量小组件采用 Rings 或 Accounts 样式时，标签不再错位。 | AI usage widgets in the Rings and Accounts styles no longer show misaligned labels |
| 在 macOS 和 Linux 上，从程序坞或桌面启动器打开 Tern 后，插件也能找到已安装的工具，例如通过 Homebrew 安装的工具。 | Plugins find your installed tools (such as Homebrew's) when Tern was opened from the Dock or a desktop launcher (macOS and Linux) |
| Tern 刚启动时，进程列表不再把所有进程的 CPU 占用率都显示为 0%。 | Process lists no longer show 0% CPU for every process right after Tern starts |
| 窗格变窄时，PowerShell 提示符会重新换行，不再被截断。 | A PowerShell prompt rewraps when its pane narrows instead of being cut off at the new width |
| 桌面宠物的动画恢复流畅，也能更准确地跟踪智能体、子智能体和模型提供商。 | The desktop pet animates smoothly again and keeps better track of agents, subagents and model providers |
| 笔记本中的 Shell 命令不再乱序输出。 | Notebook shell commands no longer print out of order |
| 单击已有焦点的文本框（如设置搜索框）时，输入光标会立即显示。 | Clicking into a text field that already has focus, such as the Settings search, shows the caret right away |
| 在较长的输出中查找内容时，匹配项上方不再出现空白行。 | Find no longer leaves blank lines above a match in long output |
| 重启会话守护进程不再关闭仍在工作的会话；更新后，原先运行的程序也会继续运行。 | Restarting the session daemon no longer closes busy sessions, and after an update it keeps your programs running |
| 修复了 omp 聊天中的几处问题：长问题的按钮不再消失，对 `/btw` 旁注的回复会留在视野内，SSH 窗格也会显示正确的分支。 | Several omp chat fixes: long questions keep their buttons, replies to /btw notes stay in view, and ssh panes show the right branch |
| Mac 繁忙时，Tern 不再出现卡顿。 | Tern no longer stutters on macOS while the Mac is busy |
| 菜单、弹出窗口和浮动窗格不再被网页遮住。 | Menus, popups and floating panes no longer get hidden behind web pages |
| 窗格产生大量输出时，不会再导致所在窗口断开连接或其他窗格卡住。 | A pane printing huge amounts of output no longer disconnects its window or stalls its other panes |
| omp 或其他程序意外退出后，粘贴文本不再出现乱码。 | Pasting after omp or another program quit unexpectedly pastes your text instead of garbled characters |

### omp 与智能体聊天

| 中文 | English |
| --- | --- |
| 大批智能体同时工作时，Work Tape 仍能流畅显示。 | The Work Tape stays smooth while a large fleet of agents works |
| 回复中的表格会适应回复区域的宽度，不再因为单元格里有较长的名称就需要横向滚动。 | Tables in replies fit the reply instead of scrolling sideways when a cell holds a long name |
| SVG 插图和 Mermaid 图表中的 Nerd Font 图标不再显示成方框。 | Nerd Font icons in SVG figures and Mermaid diagrams draw as icons instead of boxes |
| 连按 `Esc Esc` 会立即打开回溯页面，不再先闪过一片空白。 | Esc Esc opens the rewind page at once instead of flashing blank |
| omp 不会再在横幅上方重复弹出内容相同的提示。 | omp no longer shows a toast on top of a banner saying the same |
| 单击“Worked for …”行的任意位置都能展开详情。状态通知不再把这一行拆成两段；即使工作结束时没有给出答复，也会显示正确的耗时。 | "Worked for …" rows open on a click anywhere, no longer split in two at a status notice, and show the right time when the work ends without an answer |
| 无需悬停即可看到请求统计和上下文信息行，两者也不再与回复底部的信息重叠。 | Request stats and the context line show again without hovering, and no longer overlap the answer's footer |
| 在高度较小的窗格中，`@` 提及列表不再遮挡你正在输入的消息；切换到别处后，列表也会收起。 | The @ mention list no longer covers your message in short panes or stays up after you switch away |
| 从输入框或回复中复制内容时，折叠的粘贴内容会完整保留，行内代码也不会另起一行。 | Copying from the composer and replies keeps collapsed pastes whole and inline code on its line |
| 滚动长草稿时不再停在光标处，选择文字时，词尾补全建议也不会移位。 | Scrolling a long draft no longer stops at the cursor, and suggested word endings stay put while you select |
| 回复表格中的行内代码不再溢出到下一列，列表标题也不再遮挡列表行。 | Inline code in reply tables no longer spills into the next column, and list headers no longer cover rows |
| 不可见窗格发出的提示不再弹到当前窗格上方。 | Toasts from panes you can't see no longer pop up over the one you're working in |
| 在 Tern 的智能体聊天中也能使用 Claude Code 快捷键，包括用 `Ctrl+V` 粘贴图片、用 `Ctrl+R` 查看历史记录，以及连按两次 `Esc` 等。 | Claude Code's shortcuts (Ctrl+V for images, Ctrl+R for history, Esc twice and the rest) work in Tern's agent chats |
| 在计划审阅界面中双击，不再复制指针下的词。 | Double-clicking in plan review no longer copies the word under the pointer |
| 智能体名称和托盘拖动条的标签会适应可用空间，不再被截断或超出边缘。 | Agent names and the tray scrubber's label fit their space instead of being cut short or running off the edge |
| 长对话滚动起来更流畅，调整旁边块的大小也不再卡住窗口。 | Long chats scroll more smoothly, and resizing blocks beside them no longer freezes the window |
| omp 窗口被遮挡、最小化或移到另一个桌面空间（Space）后，仍能保持原有速度。 | omp keeps up to speed after its window was covered, minimized or moved to another Space |
| 消息输入栏在狭窄或未获焦点的窗格中也能正常显示，停止按钮在透明窗口上依然清晰可见。 | The composer bar fits narrow and unfocused panes, and its stop button stays clear on see-through windows |
| “已复制”提示现在会显示在 omp 的浮层上方。 | The "Copied" chip shows above omp's overlays |
| 计划审阅界面可以渲染 Mermaid 图表，批注会留在对应文字旁；双击即可编辑计划。 | Plan review renders Mermaid diagrams, keeps comments beside the text, and double-clicking edits the plan |
| 在 Ask 中作答或切换问题时，问题会留在原位；有未提交的草稿时，问题也不会再变暗。 | Ask's questions keep their place as you answer and move between them, and no longer dim while you have a draft |
| 滚动较长的 `/btw` 旁注时，标题栏会留在视野内。 | Tall /btw notes keep their header in view while scrolling |
| `/` 命令列表现在会显示完整说明。 | The / command list shows full descriptions |
| 重新打开 Tern 或重新连接手机时，不再重复显示旧通知。 | Reopening Tern or reconnecting a phone no longer replays old notices |
| 退出 omp 后，提示符不再移位，Windows 上的 PowerShell 也一样。 | The prompt no longer shifts after you quit omp, including in PowerShell on Windows |
| 重启 omp 后，消息输入栏不再重复显示分支名。 | omp's composer bar no longer shows the branch twice after you restart omp |
| 智能体流式传来的代码和文件内容从一开始就有语法高亮，不再闪烁或一直显示为纯文本。 | Code and files an agent streams in are colored from the start instead of flashing or staying plain |
| 在 iPhone 和 Android 上，智能体聊天中的工具调用下方不再留下空白。 | Agent chats on iPhone and Android no longer leave blank gaps under tool calls |
| 滚动 omp 的 `/settings` 中的长列表时，列表不再跳回顶部。 | Long lists in omp's /settings no longer jump to the top while you scroll |
| 现在用键盘操作 omp 的 `/settings` 更方便：当前获得焦点的分区会保持可见，在搜索框中也能像在其他文本框中一样选择、复制和粘贴文字（搜索功能需要最新版 omp）。 | omp's /settings works better from the keyboard: the focused section stays visible, and the search field selects, copies and pastes like any text field (search needs the latest omp) |
| Claude Code 和 Codex 聊天不再重复显示分支名。 | Claude Code and Codex chats no longer show their branch twice |

### iOS 与 Android

| 中文 | English |
| --- | --- |
| 在 Android 上，即使 GPU 或显示屏跟不上画面更新，Tern 也不会再卡顿，例如 Pixel 手机降低刷新率时。 | On Android, Tern no longer stutters when the GPU or the display falls behind, as on Pixels that lower their refresh rate |
| 在聊天中轻点“最新”不再弹出键盘。 | Tapping Latest in a chat no longer opens the keyboard |
| “所有智能体”又能打开 omp 的智能体中心，“终止智能体”也恢复正常。 | All agents opens omp's agent hub again, and Kill agent works |
| Android 上的“使用默认应用打开”已恢复正常。 | Open in Default App works on Android |
| 在 Android 上用 SwiftKey 输入标点不再清空整行。 | Typing punctuation with SwiftKey on Android no longer erases the line |
| 在智能体聊天中长按消息，可以预览整条消息。 | Holding a message in an agent chat previews the whole message |
| Tern 在 Android 12 及更早版本上启动时不再崩溃。 | Tern on Android 12 and older no longer crashes at launch |
| Android 上的链接和分享功能已恢复正常。 | Links and Share work on Android |

### Windows

| 中文 | English |
| --- | --- |
| WSL 中的 fish 现在能正常使用“文件”窗格和文件链接，文件链接会在当前窗格所属的 WSL 发行版中打开。 | fish in WSL works with the Files pane and file links, and file links open in the pane's own WSL distribution |
| Tern 在 Windows 7 上启动时不再崩溃。 | Tern no longer crashes at launch on Windows 7 |
| 即使 `PATHEXT` 含有空项（例如末尾多出一个 `;`），打开终端也不会再导致 Tern 反复崩溃。 | Tern no longer crashes over and over when opening a terminal while PATHEXT has an empty entry (such as a trailing ;) |
| 对于继承环境的新终端，Windows 用户和系统环境变量的更改无需重启 Tern 即可生效。 | New terminals that inherit their environment pick up Windows user and system environment changes without restarting Tern |

### macOS

| 中文 | English |
| --- | --- |
| Tern 更新后，窗格中的程序仍保有本地网络访问权限。 | Programs in Tern's panes keep Local Network access after Tern updates |
| 按压触控板触发右键单击后，上下文菜单不再立即关闭。 | Right-clicking with a trackpad press keeps the context menu open |
| 窗口空闲时，动画不再停顿。 | Animations no longer stall while the window sits idle |
| 更新期间一直运行的程序会保留本地网络访问权限及其他权限。 | Programs that keep running through an update keep their Local Network and other permissions |

### 插件

| 中文 | English |
| --- | --- |
| 单击模态浮层的背景会触发 `actions.outside`，插件可据此关闭浮层。 | Clicking a modal overlay's backdrop reaches actions.outside, so the plugin can close it |
| 以速览方式打开的插件画布会立即获得键盘焦点，按 `Esc` 即可关闭。 | Esc closes a plugin canvas opened as a glimpse, and the glimpse takes the keyboard when it opens |

### 远程连接

| 中文 | English |
| --- | --- |
| 在远程 Windows 主机的 WSL 窗格中，现在可以正常使用文件链接和“文件”窗格。 | File links and the Files pane work in WSL panes on remote Windows hosts |
| 即使能通过多个网络（例如 Tailscale）访问同一主机，远程会话也不会再每隔几秒就卡住一次。 | Remote sessions no longer freeze every few seconds when the host is reachable over more than one network (such as Tailscale) |

### Linux

| 中文 | English |
| --- | --- |
| 在 Termux 中启动终端失败时，Tern 守护进程不再崩溃。 | The Tern daemon no longer crashes when a terminal fails to start in Termux |
| 在 niri 及其他基于 Smithay 的合成器中，快捷终端会在前台打开。 | The quick terminal opens in front on niri and other Smithay-based compositors |
| 在 X11 平铺窗口管理器中，单击窗口边缘不再丢失点击事件。 | Window edges no longer swallow clicks on X11 tiling window managers |
| 启用 IBus 等输入法后，`Ctrl+X` 等快捷键会正常执行对应操作，不再只输入其中的字母。 | Shortcuts such as Ctrl+X no longer type their letter instead of running when an input method such as IBus is on |

### Carly

| 中文 | English |
| --- | --- |
| 关闭 Carly，或在交谈途中开始新对话后，Carly 不再继续监听原来的对话。 | Carly no longer keeps listening after you close her or start a new conversation mid-talk |
| Carly 不再改错标签页的名称或分组，也不会再声称重命名了已经关闭的标签页。 | Carly no longer renames or regroups the wrong tabs, or says she renamed a tab that had closed |
| Carly 答应在程序结束时通知你后，现在会如约提醒。 | Carly no longer stays silent after promising to tell you when a program finishes |

## 移除

### omp 与智能体聊天

| 中文 | English |
| --- | --- |
| 移除了 Halftone 欢迎开场；原先使用它的聊天现在会随机选用其他开场。 | The Halftone welcome intro; chats that used it open with a random one |
