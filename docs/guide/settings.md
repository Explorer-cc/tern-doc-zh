# 设置与快捷键

使用 **Settings…** ⌘, (Ctrl+,) 打开设置，侧边列出了各个设置页面。所有更改都会立即生效。

## 设置页面

| 页面 | 设置内容 |
| --- | --- |
| General | 使用的 Shell；新建标签页和拆分窗格时启动的内容；选中即复制；链接；浏览器数据；Files 窗格；自动保存；macOS 权限、Windows 文件资源管理器集成和其他系统集成；更新；Tern 管理的工具（omp、ovnfs、ABKit） |
| Agents | 新建智能体块时运行的智能体、智能体通知、ACP 聊天、自定义智能体和 MCP 服务器 |
| Appearance | 主题、浅色或深色模式、界面样式（布局、顶部或侧边标签页）、窗格、字体、聊天样式、光标 |
| Terminal | 滚动和回滚区、程序原生界面和命令输出、折叠、原生提示符、安全性（剪贴板、链接、程序发出的通知）和粘贴 |
| Lenses | 分别启用或关闭各个内置命令 Lens |
| Databases | SQLite 块 |
| Notebooks | 笔记本块：内核、运行、编辑、输出、保存 |
| Carly | Carly 的模型、记忆、语音和日程 |
| Keyboard | 所有快捷键、其他终端的快捷键预设、修饰键、全局热键、快捷终端、输入法、Secure Keyboard Entry |
| Git | Git 块和当前聚焦的仓库 |
| Plugins | 加载哪些插件、重新加载和安装插件 |
| Sessions | 会话守护进程、登录时启动、菜单栏或托盘图标、重新连接主机、关闭前确认 |
| Hosts | 远程主机、共享本机会话、主机密钥 |
| Advanced | `settings.json`、日志和诊断、崩溃报告、主题和语法文件夹、渲染 |

设置保存在 `settings.json` 中，文件只记录你改过且不同于默认值的设置。**Open settings.json** 打开该文件，**Reload settings** 应用手动编辑的更改。你可以在 Settings › Advanced › Settings file 中查看文件位置。自定义 CSS 主题放在这里列出的主题文件夹中（参阅[自定义主题](../guides/themes.md)）。

你也可以在命令面板中直接调整外观：**Change theme…** ⌃⌘T (Ctrl+Shift+M)、**Next layout**、**Increase font size** ⌘= (Ctrl+Shift+=)、**Decrease font size** ⌘- (Ctrl+Shift+-) 和 **Reset font size** ⌘0 (Ctrl+Shift+Backspace)。

## 更改快捷键

Settings › Keyboard 按功能区域列出所有快捷键（shortcut）。将鼠标悬停在命令上，点击 **+** 录制快捷键，点击键帽上的 **×** 移除快捷键。依次按下多个键可以组成按键序列，单独轻按修饰键也算一次按键，例如连按两次 ⌘。更改保存在 `settings.json` 的 `keybinds` 中，改过的行都有圆点标记。

在 Settings › Keyboard › Preset › Shortcuts 中，可以将 Ghostty、kitty、cmux 或 tmux 的默认快捷键应用到 Tern。预设中的按键组合（chord）优先，Tern 的其他快捷键保持不变。使用 tmux 预设时，先按前缀键，再按 tmux 键表中的某个键。

### 快捷终端

在 macOS 和 Windows 上，Settings › Keyboard › Global hotkeys 可以设置两个热键：一个用于从任意应用调出 Tern，另一个用于调出快捷终端（quick terminal）。快捷终端会浮在当前前台应用上方。在 Linux 上，请在桌面环境的键盘设置中为 `tern quick` 绑定快捷键。Settings › Keyboard › Quick terminal 用于设置快捷终端的样式，以及它失去焦点时是否隐藏。使用 **Keep as a tab in the main window** ⌘↩ (Ctrl+Alt+Enter) 可将该终端保留为主窗口中的标签页。

## 默认快捷键

下表先列出 Mac 的按键组合，括号内是 PC（Windows 和 Linux）的按键组合。Settings › Keyboard 会显示你的键盘和预设实际使用的快捷键。

### 窗口和命令面板

| 命令 | 快捷键 |
| --- | --- |
| 命令面板 | ⌘K (Ctrl+Shift+P) |
| **Show all commands** | ⇧⌘P (Ctrl+Shift+F1) |
| **Settings…** | ⌘, (Ctrl+,) |
| **New window** | ⌘N (Ctrl+Shift+N) |
| Ask Carly | 连按两次 ⌘（连按两次 Ctrl） |
| **Show needs-attention inbox** | ⇧⌘I (Ctrl+Shift+I) |
| **Show/hide files** | ⌃⌘E (Ctrl+Shift+E) |
| **Focus Files** | ⇧⌘E (Ctrl+0) |
| **Toggle tab orientation** | ⇧⌘S (Ctrl+Shift+\\) |
| **Show/hide sidebar** | ⌘B (Ctrl+Alt+Shift+\\) |
| **Show/hide widget bar** | ⌘J (Ctrl+Alt+Shift+J) |
| **Peek at tabs** | ⌃⌥↓ (Ctrl+Alt+↓) |
| **Mission Control** | ⌃⌥↑ (Ctrl+Alt+↑) |
| **Quit Tern** | ⌘Q (Alt+F4) |

### 标签页、块和会话

| 命令 | 快捷键 |
| --- | --- |
| **New tab** | ⌘T (Ctrl+Shift+T) |
| **New shell block** | ⇧⌘T (Ctrl+Shift+\`) |
| **New agent block** | ⇧⌘A (Ctrl+Shift+A) |
| **New browser block…** | ⇧⌘B (Ctrl+Shift+B) |
| **New git block** | ⌥⌘G (Ctrl+Alt+Shift+G) |
| **New canvas block** | ⌥⌘E (Ctrl+Alt+Shift+E) |
| **Split right** | ⌘D (Ctrl+Shift+Enter) |
| **Split down** | ⇧⌘D (Ctrl+Shift+O) |
| **Close block** | ⌘W (Ctrl+Shift+W) |
| **Close tab** | ⌥⌘W (Ctrl+Shift+Q) |
| **Reopen closed tab** | ⌥⇧⌘T (Ctrl+Alt+Shift+U) |
| **Zoom block** | ⇧⌘↩ (Ctrl+Shift+R) |
| **Next tab**, **Previous tab** | ⇧⌘] ⇧⌘[ (Ctrl+Shift+→ Ctrl+Shift+←) |
| 标签页 1 至 9 | ⌘1…⌘9 (Ctrl+Shift+1…9) |
| **Next block**, **Previous block** | ⌘] ⌘[ (Ctrl+Shift+] Ctrl+Shift+[) |
| **Switch session…** | ⌃⌘K (Ctrl+Shift+Space) |
| **Find pane in all sessions…** | ⌃⌥⌘K (Ctrl+Alt+Shift+Space) |
| **Copy link to session**（omp 聊天） | ⌥⇧⌘C (Ctrl+Alt+Shift+C) |
| **Switch host…** | ⌃⌘H (Ctrl+Shift+J) |
| **Add remote host…** | ⌃⌘N (Ctrl+Shift+Y) |

### 终端

| 命令 | 快捷键 |
| --- | --- |
| **Copy**, **Paste** | ⌘C ⌘V (Ctrl+Shift+C Ctrl+Shift+V) |
| **Find in scrollback** | ⌘F (Ctrl+Shift+F) |
| **Jump to previous prompt** | ⌘↑ (Ctrl+Shift+Z) |
| **Jump to next prompt** | ⌘↓ (Ctrl+Shift+X) |
| **Clear screen and scrollback** | ⇧⌘K (Ctrl+Shift+K) |
| **Insert path…** | ⌥⌘P (Ctrl+Shift+/) |

### 文件

| 命令 | 快捷键 |
| --- | --- |
| **Open file…** | ⌘P (Ctrl+F12) |
| **Search in project…** | ⇧⌘F (Ctrl+Alt+Shift+F) |
| **Save** | ⌘S (Ctrl+S) |
| **Send selection to agent** | ⌥⌘L (Ctrl+Alt+Shift+L) |

更多快捷键请参阅[标签页、窗格与会话](tabs-panes-sessions.md)、[终端](terminal.md)、[文件与编辑器](files.md)和 [Git](git.md) 各页。
