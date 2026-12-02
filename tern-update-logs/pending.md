# 待核实版本的更新条目

以下条目来自软件内的 0.9.32–0.9.41 更新说明，现有逐版公告节选未注明它们分别属于哪个版本。已核实的条目见[版本索引](README.md)。

## 变更

| 中文 | English |
| --- | --- |
| CPU 卡片、任务管理器和数据库图表更容易看清了。 | The CPU card, the task manager and database plots are easier to read |

### omp 与智能体聊天

| 中文 | English |
| --- | --- |
| 用 `?` 提问时，omp 会用一行文字显示正在做什么，随后在同一处显示答案。 | Calmer ? answers: while omp works, one line shows what it's doing, then makes way for the answer |
| 以 `?` 开头的行现在会显示为问题，不再看起来像一条出错的命令。你也可以用 `?` 询问与 Tern 本身有关的问题。 | A ? line reads as a question rather than a broken command, and ? can answer questions about Tern itself |
| 在 Tern 的智能体块和聊天中，omp 知道自己运行在 Tern 里，也知道如何操作 Tern。 | omp in Tern's agent blocks and chats knows it runs in Tern and how to drive it |
| omp 的 `@` 提及列表会从搜索栏向上展开，并补全你输入的内容（需要最新版 omp）。 | omp's @ mention list opens upward from its search bar and completes what you type (needs the latest omp) |
| 对已发送的提示词选择“Copy message”（复制消息）时，其中的图片也会一并复制（需要最新版 omp）。 | Copy message on a sent prompt copies its pictures too (needs the latest omp) |
| 首次运行 Claude Code、Codex 或 Copilot 时，Tern 会在提示框中询问打开方式，不再在终端里询问。 | The first run of Claude Code, Codex or Copilot asks how to open it in an alert instead of the terminal |
| 托盘会模糊显示从其下方滚过的内容。已完成的智能体会合并显示为一个 ✓，旁边注明数量；选择器的按钮也更紧凑了。 | The tray blurs what scrolls under it and folds finished agents into one ✓ with a count, and pickers get compact buttons |

### iOS 与 Android

| 中文 | English |
| --- | --- |
| 在手机和移动浏览器上，可以一次看到一台电脑所有窗口中的全部会话和标签页（电脑也需要更新到此版本）。 | The phone and mobile browsers show every session and tab of a computer at once, from all of its windows (once the computer runs this version too) |
| 手机上的提示框、浮层面板和选中的答案更符合 iOS 的原生样式。 | Alerts, sheets and picked answers on the phone look more at home on iOS |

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
| 以速览方式打开的插件画布会立即获得键盘焦点，按 `Esc` 即可关闭。 | Esc closes a plugin canvas opened as a glimpse, and the glimpse takes the keyboard when it opens |

### 远程连接

| 中文 | English |
| --- | --- |
| 在远程 Windows 主机的 WSL 窗格中，现在可以正常使用文件链接和“文件”窗格。 | File links and the Files pane work in WSL panes on remote Windows hosts |

### Linux

| 中文 | English |
| --- | --- |
| 在 Termux 中启动终端失败时，Tern 守护进程不再崩溃。 | The Tern daemon no longer crashes when a terminal fails to start in Termux |
| 在 niri 及其他基于 Smithay 的合成器中，快捷终端会在前台打开。 | The quick terminal opens in front on niri and other Smithay-based compositors |
| 在 X11 平铺窗口管理器中，单击窗口边缘不再丢失点击事件。 | Window edges no longer swallow clicks on X11 tiling window managers |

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
