# 浏览器与其他块

除了 Shell 和智能体，块（block）还可以容纳网页、白板、数据库等。每个块都会在当前聚焦的块旁边打开，拆分、移动和关闭方式与其他块相同。

## 浏览器块 {#browser-blocks}

**New browser block…** ⇧⌘B (Ctrl+Shift+B) 会在块中打开网页。选择 **Focus address field** ⌘L (Ctrl+Shift+L) 即可输入地址。按 ⌘[ ⌘] (Alt+← Alt+→) 可后退和前进，按 ⌘R (Ctrl+R, F5) 可重新加载页面。**Inspect page** ⌥⌘I (F12) 会打开页面检查器。**New browser picture in picture** ⌥⇧⌘B (Ctrl+Alt+Shift+B) 会让网页悬浮在各个块上方，**Open URL in split** 则会在当前聚焦的块旁边打开网址。

终端输出中的网页链接会在浏览器块中打开，除非你将 Settings › General › Links › Open web links in 设为 Default browser。

在 macOS 和 Linux 上，你可以通过块地址栏里的配置文件按钮，选择 Cookie、登录信息和缓存的存储位置。在 Settings › General › Browser › Website data for new browser blocks 中可以设置默认存储方式：全部共用一份、每个仓库一份或每个会话一份。你创建的配置文件也会列在这里。

智能体和 `tern browser` 命令都可以操控浏览器块。

如果智能体在远程主机的块中运行，而该主机没有自己的 Tern 窗口，智能体就会在显示该会话的 Tern 窗口里操控浏览器块。它会优先使用正在显示智能体所在块的窗口，否则使用你上次使用的窗口。网页通过远程主机加载，因此你需要一台运行 macOS 14 或更高版本的 Mac，或一台 Linux 机器，且远程主机的 `access.toml` 必须允许转发页面（`forward` 不为 `"off"`）。智能体只能操控该主机的浏览器块，只能加载 `http`、`https` 和 `about:blank` 地址，不能读取本机文件或剪贴板，也不能选择下载位置。

## 画布块 {#canvas-blocks}

**New canvas block** ⌥⌘E (Ctrl+Alt+Shift+E) 会打开一块白板，你可以在上面添加形状、手绘笔迹、箭头、文字和图片。白板会随会话一起保存。**Open canvas file…** 可从文件打开白板。Carly 可以读取画布内容，也可以在画布上绘图。

## 看板块 {#board-blocks}

**New board block** ⌥⌘K (Ctrl+Alt+Shift+K) 会以卡片看板的形式打开项目的任务文件（`TODO.md` 或类似文件，首次修改时创建）。**Open board…** 和 **Open as board** 可用同样的方式打开其他 Markdown 文件。

## 笔记本块 {#notebook-blocks}

**New notebook** 会在当前聚焦的块所在的文件夹中打开一个尚未保存的 Jupyter 笔记本。**Open notebook…** 可打开 `.ipynb` 文件。在 Settings › Notebooks 中，你可以设置内核运行的 Python（默认使用该文件夹的虚拟环境，如果没有则使用 `python3`）、内核启动时机，以及运行、编辑、输出和保存方式。

## SQLite 块 {#sqlite-blocks}

**New database…** 会创建 SQLite 数据库，**New in-memory database** 会打开一个临时内存数据库。选择 **Open database…** 或 **Open database read-only…** ⇧⌘O (Ctrl+Alt+Shift+O) 可打开文件。在 Shell 中运行 `tern db PATH` 也可以打开文件。在 Settings › Databases 中，你可以设置数据浏览器、单元格颜色、SQL 编辑器和扩展。

## 任务管理器块与屏幕块 {#task-manager-and-screen-blocks}

- **New task-manager block** 会列出这台机器上的进程。**Profile process** 会对选中的进程采样并生成火焰图。
- **New screen block** 会实时显示会话所在机器的屏幕，并允许你操控它。选择 **Stop controlling the screen** ⌃⌥Esc (Ctrl+Alt+Esc) 可切换到仅查看模式。

屏幕块的工具栏：

- **Zoom**：按 − 和 + 可逐级缩放，在缩放菜单中可以选择 **Fit to block**、**Actual size (100%)** 或某个缩放比例。双指捏合可以指针为中心缩放。缩放后，在仅查看模式下，拖动或滚动滚轮即可平移画面；在操控屏幕时，按住 ⌃⌥ (Ctrl+Alt) 并滚动滚轮即可平移。
- **Grab** (⌃⌥G, Ctrl+Alt+G) 会在你操控屏幕时捕获指针。在 macOS、Windows 和 Linux 上，本机指针会隐藏并留在窗口内，移动它会带动远程指针移动，这样就能触及远程屏幕的每一条边。此时所有按键都会发往远程机器，包括 Tern 自己的快捷键，只有 **Stop controlling the screen** ⌃⌥Esc (Ctrl+Alt+Esc) 例外。该命令会释放指针，并让块回到仅查看模式。切换到其他窗口或块也会释放指针。系统保留的快捷键（⌘Tab、Ctrl+Alt+Del）仍由本机系统处理。
- **Quality**：可选 **Auto**（本机使用无损编码，其他机器使用 JPEG）、**Lossless**、**High**、**Balanced** 和 **Low bandwidth**，也可以选择 **Custom**，自行设置编解码器、JPEG 质量和比特率上限。菜单只显示远程机器能用来发送画面的编解码器。更改无需重新连接即可生效，屏幕块会保留设置。新屏幕块会沿用上次为同一台机器选择的画质。如果机器运行的是旧版 Tern，则不会显示画质菜单。
- **Full screen** (⌃⌥F, Ctrl+Alt+Shift+Enter) 会让块占满整个窗口，并让窗口进入全屏模式。再次点击该按钮，或在块处于仅查看模式时按 Escape，即可退出。

## 画中画 {#pictures-in-picture}

选择 **Picture in picture** ⌃⌘P (Ctrl+Alt+Shift+P) 可让任意块以画中画（picture in picture）的形式悬浮在其他块上方。**Hide pictures in picture** ⌃⌥⌘P (Ctrl+Shift+;) 可将标签页中的画中画收起到标签页边缘，或让它们重新显示。使用 **Dock picture in picture** 系列命令可以将画中画放回拆分窗格。
