# 标签页、窗格与会话

Tern 窗口中有**会话**（session），会话中有**标签页**（tab），标签页中的**块**（block）以分屏方式排列，每个块占一个窗格（pane）。块可以是 Shell、智能体聊天、文件、浏览器页面或其他类型的[块](blocks.md)。

## 标签页 {#tabs}

| 操作 | 快捷键 |
| --- | --- |
| **New tab** | ⌘T (Ctrl+Shift+T) |
| **New window** | ⌘N (Ctrl+Shift+N) |
| **Close tab** | ⌥⌘W (Ctrl+Shift+Q) |
| **Reopen closed tab** | ⌥⇧⌘T (Ctrl+Alt+Shift+U) |
| **Next tab**、**Previous tab** | ⇧⌘] ⇧⌘[ (Ctrl+Shift+→ Ctrl+Shift+←) |
| 第 1 至第 9 个标签页 | ⌘1…⌘9 (Ctrl+Shift+1…9，或 Alt+1…9) |
| **Show previous tab** | ⌃⇧Tab (Ctrl+Shift+Tab) |
| **Rename tab…** | ⇧⌘R (Ctrl+Alt+Shift+T) |

在 Settings › General › Tabs and splits 中，你可以设置新建标签页和分屏时打开什么（Shell、智能体或 **Ask every time**），还可选择新标签页从当前目录还是起始文件夹打开。新分屏始终从原块所在的目录打开。

选择 **Ask every time** 后，新建标签页或分屏时，块选择器会出现在新块将要放置的位置。你可以选择终端、智能体、浏览器、笔记、数据库、笔记本、看板、画布、任务管理器、屏幕和 Git 块，以及 Carly 和插件添加的块。单击一项，或输入文字筛选后按 ↵（按 1–9 打开对应编号的项，按 ↑↓ 移动选择），块就会在选择器所在的位置和目录中打开。按 Esc 先清空筛选条件，再按一次关闭选择器。选择器中的提示附有指向 Settings › General 的链接。

### 侧边标签页 {#side-tabs}

标签页可沿窗口顶部或侧边排列。在 Settings › Appearance › Interface style › Tabs 中设置，或按 **Toggle tab orientation** ⇧⌘S (Ctrl+Shift+\\) 切换。侧边标签页（side tabs）会列出所有会话的标签页。开启 **Hide side tabs** 后，列表会缩成窗口边缘的一条窄栏，指针停在那里时列表就会滑出。按 **Show/hide sidebar** ⌘B (Ctrl+Alt+Shift+\\) 可隐藏或显示侧栏。同一设置区还有 **Scroll over side tabs to switch tabs** 和 **Number side tabs across sessions** 选项。

用 **Peek at tabs** ⌃⌥↓ (Ctrl+Alt+↓) 和 **Mission Control** ⌃⌥↑ (Ctrl+Alt+↑) 可以一览各个标签页。在 Mac 上，还可以通过 Settings › Terminal › Scrolling › Three-finger swipes 设置在触控板上三指下滑执行同样的操作。

## 分屏 {#splits}

| 操作 | 快捷键 |
| --- | --- |
| **Split right** | ⌘D (Ctrl+Shift+Enter) |
| **Split down** | ⇧⌘D (Ctrl+Shift+O) |
| **Close block** | ⌘W (Ctrl+Shift+W) |
| **Next block**、**Previous block** | ⌘] ⌘[ (Ctrl+Shift+] Ctrl+Shift+[) |
| 将焦点移到指定方向的块 | ⌥⌘ 加方向键（Ctrl+Alt+Shift 加方向键） |
| 移动分隔线 | ⌃⌘ 加方向键（Alt+Shift 加方向键） |
| 移动块 | ⌥⇧⌘ 加方向键 (Ctrl+Alt+Shift+Home/End/PgUp/PgDn) |
| **Zoom block** | ⇧⌘↩ (Ctrl+Shift+R) |
| **Even out splits** | ⌃⌘= (Alt+Shift+=) |

自动选择位置的块会逐行填满标签页。这些块包括新智能体、在旁边打开的页面或文件、恢复的暂存窗格，以及拖到标签页上或用 **Move pane to tab…** 移过去的块。如果标签页的宽度大于高度，Tern 会先左右分屏。之后，只要每个块还能保有约 800px 的宽度，块就会并排放置，下方再排一行，横跨整个标签页。这样每行最多排 3 个块，最多排 2 行。有新块加入时，该行的块会平分整行宽度。超过这个上限或标签页太小、无法这样排列时，新块会占用第 3 行，或者将最大的块一分为二。**Split right** 和 **Split down** 始终拆分当前焦点块。

用 **Move pane to tab…**、**Move pane to session…** 和 **Move pane to window…** 可将块移到其他位置。按 **Park pane** ⌃⇧↓ (Ctrl+Shift+↓) 可暂存块而不结束运行，按 **Parked panes** ⌃⇧↑ (Ctrl+Shift+↑) 可将它恢复。按 **Picture in picture** ⌃⌘P (Ctrl+Alt+Shift+P) 可让块悬浮在其他块上方。

你还可以抓住块上边缘的拖动柄，把块拖到另一个块上进行分屏、交换位置或悬浮显示，也可以拖到标签页、New tab 按钮或暂存窗格的卡片堆上。拖到另一个标签页上方稍作停留，该标签页就会在拖动的块下方打开，你可以把块放到其中任意位置。

暂存的窗格会在窗口底边堆成一叠卡片。**Parked panes** 会根据各窗格是否需要你处理，将卡片分列展开：等你处理、已完成、失败、工作中、空闲。初始选中项位于最左侧有卡片的列。智能体卡片会显示计划进度、当前在做什么或等待什么、最近的工具调用和上下文占用情况。Shell 卡片则显示命令。每个智能体的摘要下方会列出改动最多的两个文件夹各自新增和删除的行数，以及智能体还编辑了多少个其他文件夹。选中卡片或将指针停在卡片上，就能看到窗格随输出实时更新。按 ↓↑ 在卡片间移动，按 →← 在列间移动。按 ⏎ 将选中的窗格恢复到当前焦点块旁边，按 ⌫ 关闭该窗格，按 Esc 收起卡片。

在 Settings › Appearance › Panes 中，可以设置块何时显示标题栏，以及是否淡化未获得焦点的块。

## 会话 {#sessions}

会话是一组有名称的标签页，类似于 tmux 会话。按 **Switch session…** ⌃⌘K (Ctrl+Shift+Space) 可列出所有会话。**New session**、**Rename session…** 和 **Close session** 分别用于新建、重命名和关闭会话。**Lock session** 可防止会话被关闭。

命令面板（⌘K）可查找当前会话中的窗格。用 **Find pane in all sessions…** ⌃⌥⌘K (Ctrl+Alt+Shift+Space) 或命令面板的 Panes 标签页可在所有会话中查找窗格。各窗格列在所属会话的名称下，按 ⏎ 即可切换到相应会话，并将焦点移到该窗格。

在 Settings › Sessions › This window › Clicking another session's tab 中，你可以设置在侧边标签页中单击其他会话的标签页时，是否立即切换过去。

## 会话守护进程 {#the-session-daemon}

你的程序在 Tern 的会话守护进程（session daemon）中运行，而非在窗口中运行。关闭窗口或退出 Tern 后，程序仍会继续运行。下次打开窗口时，Tern 会恢复会话及其屏幕内容和回滚区。只有关闭块、标签页或会话，才会结束其中的程序。可在 Settings › Sessions › Closing › Confirm before closing 中设置 Tern 何时在关闭前要求确认。

Settings › Sessions › Daemon 显示守护进程是否正在运行。这里还有以下选项：

- **Start at login**：登录时启动守护进程，不打开窗口，并恢复守护进程保留的会话。
- **Show in the menu bar**（macOS）或 **Show in the system tray**（Windows 和 Linux）：守护进程运行时，显示哪些任务正在进行、哪些需要你处理。其菜单中有 Stop Sessions 选项。

**Restart session daemon** 会用你当前运行的版本重启守护进程。**Restart Tern** 和 `tern restart` 命令会用当前安装的版本重启 Tern。

即使没有窗口显示某个窗口的会话，这些会话也会留在守护进程中。启动或重启时，Tern 会自动重新打开最多 8 个窗口。如果要打开的窗口超过 8 个，就只打开第一个。要恢复其他窗口，可在菜单栏或托盘菜单的 **Reopen Window** 下选择窗口，或运行 `tern reopen KEY`（用 `tern reopen ""` 打开第一个窗口，单独运行 `tern reopen` 则打开所有这类窗口）。窗口中的标签页和程序都会恢复原状。如果守护进程没有为指定的窗口键（window key）保留任何内容，命令会列出守护进程现有的窗口键。

要从另一台电脑或手机访问这些会话，参见[远程主机与手机](remote.md)。要在 Shell 中编写脚本操作会话，`tern` 命令提供了 `ls`、`new`、`split`、`run`、`send` 等子命令。运行 `tern COMMAND --help` 可查看各个子命令的用法。
