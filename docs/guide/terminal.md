# 终端

Shell 块（shell block）就是运行 Shell 的终端。可在 Settings › General › Shell › Shell 中指定使用哪个 Shell，留空则运行你的登录 Shell。

## Shell 集成 {#shell-integration}

Tern 启动 zsh、bash、fish、nushell 和 PowerShell 时，会在你的启动文件执行完毕后加载 [Shell 集成](../guides/shell.md)。Shell 集成（shell integration）会告诉 Tern 每个提示符和每条命令的起止位置、命令的退出状态、目录和标题。命令 Lens、提示符跳转、折叠、原生提示符和块的忙碌状态都依赖这些信息。

开启 Settings › Terminal › Prompt › Native prompt 后，Tern 会自行绘制 Shell 的提示符行。用 **Prompt style…** 和 **Prompt segments…** 可设置提示符的外观。

## 命令 Lens {#command-lenses}

对于 git、ls、cargo 和 docker 等能识别的命令，Tern 的命令 Lens（command lens）会用表格、树和徽标等原生视图显示输出。单击一下即可查看原始输出。你可以在 Settings › Terminal › Programs › Native command output 中关闭这项功能，也可以在 Settings › Lenses 中单独开启或关闭各个内置 Lens。插件也可以添加自己的 Lens（参见[命令 Lens](../guides/lenses.md)）。

同一设置区还有以下选项：

- **Fold output longer than**：命令结束后，过长的输出会折叠起来，只显示开头和结尾的几行。用 **Fold or unfold long output** 可切换折叠和展开状态。
- **Native completion**：按 Tab 补全时，候选项显示在原生弹出框中，补全内容仍由 Shell 决定。
- **Native program surfaces**：支持 Tern Surface Protocol 的程序（如 omp）可以绘制原生视图。

## 回滚区与查找 {#scrollback-and-find}

| 操作 | 快捷键 |
| --- | --- |
| **Find in scrollback** | ⌘F (Ctrl+Shift+F) |
| 查找更早和更新的匹配项 | ⌘G ⇧⌘G (F3 Shift+F3) |
| **Jump to previous prompt**、**Jump to next prompt** | ⌘↑ ⌘↓ (Ctrl+Shift+Z Ctrl+Shift+X) |
| **Scroll up a page**、**Scroll down a page** | ⌘PgUp ⌘PgDn (Ctrl+Shift+PgUp Ctrl+Shift+PgDn) |
| **Scroll to top**、**Scroll to bottom** | ⌘Home ⌘End (Ctrl+Shift+Home Ctrl+Shift+End) |
| **Clear screen and scrollback** | ⇧⌘K (Ctrl+Shift+K) |
| **Open scrollback in editor** | Mac 上无快捷键 (Ctrl+Shift+H) |

Settings › Terminal › Scrolling › Scrollback 用于设置每个终端的回滚区（scrollback）保留多少行。在同一设置区还可以设置平滑滚动、滚动条和滚动速度。**Restart shell** 会重启块中的 Shell。

## 链接 {#links}

在 Settings › General › Links › Open links with 中，可设置单击即可打开终端输出中的链接，或必须按住 ⌘ 单击 (Ctrl-click) 才能打开。无论如何设置，按住 ⌘ 单击都能打开链接。用 **Open web links in** 可选择在 Tern（浏览器块）或默认浏览器中打开网页链接。单击时按住 ⌥ (Alt) 则改用另一种方式打开。文件链接始终在 Tern 中打开。

程序还可以输出用文本隐藏实际地址的链接（OSC 8）。在 Settings › Terminal › Security › Program links 中，可选择直接打开、先询问或忽略这些链接。

## 剪贴板 {#clipboard}

用 ⌘C ⌘V（Ctrl+Shift+C Ctrl+Shift+V，或 Ctrl+Insert Shift+Insert）复制和粘贴。**Paste selection**（PC 上为 Ctrl+Shift+S）可粘贴上次选中的文本。

- 开启 Settings › General › Selection › Copy on select 后，每次完成选择时，选中的内容都会复制到剪贴板。在 Linux 上，这里还有 **Middle-click paste** 选项。
- Settings › Terminal › Security › Programs copy to the clipboard 用于设置是否允许 vim、tmux 和通过 ssh 运行的程序复制内容到剪贴板（OSC 52）。程序始终无法读取剪贴板。
- 在 Settings › Terminal › Pasting 中，可设置在粘贴有风险的内容或大量内容前先询问，并为粘贴到 Shell 提示符处的 URL 加上引号。有风险的内容包括控制码，以及粘贴到会逐行执行输入的程序中的换行符。

## 键盘 {#keyboard}

在 Mac 上，Settings › Keyboard › Modifiers › Option as Alt 用于设置哪些 Option 键向程序发送 Alt，其余 Option 键则按你的键盘布局输入字符。选择 Auto 时，美式键盘布局下两个 Option 键都发送 Alt，其他布局下两个键都不发送 Alt。

在能识别这些按键的 Shell 和其他程序中，和在 Terminal 中一样，⌘← 和 ⌘→ 分别移到行首和行尾，⌘⌫ 删除到行首。

按 **Insert path…** ⌥⌘P (Ctrl+Shift+/) 可输入你选取的路径。

### 安全键盘输入 {#secure-keyboard-entry}

在 macOS 上，当焦点块等待你输入密码时（如 `sudo`、`ssh`），其他应用无法读取你的键入内容，块的角落会显示一把锁。Settings › Keyboard › Secure Keyboard Entry 提供 **At password prompts**、**Always** 和 **Show a lock** 选项。

## 通知 {#notifications}

程序发出的提醒（OSC 9、99 和 777）会以提示消息的形式显示，也会出现在待处理收件箱中。按 **Show needs-attention inbox** ⇧⌘I (Ctrl+Shift+I) 可打开收件箱。可在 Settings › Terminal › Security › Program notifications 中关闭这些提醒。对于 omp 等会上报状态（OSC 7501）的程序，Tern 改用状态报告来显示程序何时在等你操作、何时已完成，不再显示程序发出的提醒。

## tmux

tmux 和其他程序一样在块中运行，Tern 会把 tmux 的状态行绘制成自己的状态行。参见 [Tern 中的 tmux](../guides/tmux.md)。
