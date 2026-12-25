# 文件与编辑器

## Files 窗格 {#the-files-pane}

按 **Show/hide files** ⌃⌘E (Ctrl+Shift+E) 可在各个块旁边打开 Files 窗格（Files pane），显示当前焦点块所在目录的文件树。按 **Focus Files** ⇧⌘E (Ctrl+0) 可将键盘焦点移到文件树。文件树会跟随你正在使用的块切换目录。用 **Files: Pin folder / Follow block** 可将文件树固定在一个文件夹，用 **Files: Open folder…** 可选择文件夹。**Files: Filter…** 可按名称筛选文件树。

单击文件即可速览（glimpse）：Tern 会在各个块上方用卡片显示文件，直到你单击别处。按 ↑ 和 ↓ 可逐个浏览文件，按 Esc 关闭卡片。双击文件，或将它拖到窗格或标签页上，就能让文件以文件块的形式保持打开。可在 Settings › General › Files › Open on click 中关闭速览，这样单击只会选中文件（双击或按 Space 打开）。

Settings › General › Files 还提供以下设置：

- **Show hidden files**：显示以点开头的文件，但始终不显示 `.git` 和 `.DS_Store`。
- **Show ignored files**：淡化显示 Git 忽略的文件。
- **Search ignored files**：筛选时也搜索 `node_modules` 等被忽略的文件夹内的内容。
- **Compact folders**：如果文件夹里只有一个子文件夹，就把两者合并为一行显示。
- **Reveal the active file**：文件树跟随你正在使用的文件块定位到相应文件。

Files 窗格还提供仓库的 Changes 和 Refs 标签页，参见 [Git](git.md)。

使用远程主机时，可用 **Files: Upload files to remote folder…** 和 **Files: Download to this machine** 在远程主机和你的电脑之间传输文件。

## 文件块 {#file-blocks}

文件块（file block）就是编辑器。你可以通过以下方式打开文件块：

- **Open file…** ⌘P (Ctrl+F12)，按名称查找文件。
- **Search in project…** ⇧⌘F (Ctrl+Alt+Shift+F)，搜索文件内容。
- 使用终端输出中的文件链接或 Files 窗格。
- 在 Tern 的 Shell 中运行 `tern open PATH[:LINE[:COL]]`，用 `--split right`、`--split down`、`--tab` 和 `--preview` 选择打开位置。

| 操作 | 快捷键 |
| --- | --- |
| **Save** | ⌘S (Ctrl+S) |
| **Save as…** | ⌥⇧⌘S (Ctrl+Alt+Shift+S) |
| **Go to line…** | ⌃G (Ctrl+G) |
| **Wrap lines** | ⌥Z (Alt+Z) |
| **Toggle Markdown source** | ⌘E (Ctrl+E) |
| **Next change**、**Previous change** | ⌥F5 ⌥⇧F5 (Alt+F5 Alt+Shift+F5) |
| **Send selection to agent** | ⌥⌘L (Ctrl+Alt+Shift+L) |

Markdown 文件打开后显示为带格式的文本，可直接编辑。选择 **Toggle Markdown source** 可查看源码。命令面板中还有 **Revert to saved**、**Reopen with encoding…** 和 **Convert line endings…**。

在 Settings › General › Saving › Auto-save 中，可设置延迟一段时间后或焦点移开时自动保存文件块。无论选择哪种方式，退出后都会保留未保存的文本，保存时也绝不会覆盖磁盘上已发生变化的文件。

按 **New note** ⌥⌘N (Ctrl+Alt+Shift+N) 可在当前焦点块旁边打开一则 Markdown 笔记，随会话一起保存。**Session note** 显示会话自带的笔记，在该会话的任一标签页中都能访问。

## 预览 {#previews}

除文本外，文件块和速览卡片还可以显示图片、PDF、视频和音频。安装 ABKit 后即可播放视频和音频。使用命令面板（或 Settings › General）中的 **Install ABKit** 可安装 ABKit 并使其保持最新。

SQLite 文件会以数据库的形式打开，笔记本文件则以笔记本的形式打开。参见[浏览器与其他块](blocks.md)。
