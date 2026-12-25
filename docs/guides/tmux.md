# 在 Tern 中使用 tmux

tmux 和其他程序一样在 Tern 窗格中运行，Tern 能识别它显示的许多内容。本页介绍在窗格中直接运行 `tmux` 时 Tern 提供的额外功能、相关设置，以及哪些信息无法通过 tmux 传递给 Tern。

## 支持的功能

| 功能 | 工作方式 |
| --- | --- |
| 状态行 | Tern 沿用窗格标题栏的样式，自行绘制一条状态行（status line），列出 tmux 会话中的各个窗口。单击即可切换窗口。可在 Settings › Appearance › Panes › **tmux status line**（`tmux_status`，默认开启）中关闭。 |
| 窗格的目录 | tmux 不会转发内部 Shell 发出的 OSC 7，因此 Tern 会直接询问 tmux。运行 tmux 的窗格使用的是 tmux 客户端当前显示的窗格所在的目录（`pane_current_path`），而不是启动 tmux 时所在的目录。 |
| tmux 窗格中的 TSP 程序 | 和在 tmux 外一样，Tern 会绘制 tmux 窗格中使用 TSP 的程序，绘制位置在 tmux 客户端的网格上方。按键仍会发送给 tmux；在这类程序上单击或滚动时，事件会发送给该程序。程序通过会话选项 `@tern-tsp` 检测这一点（见[握手](../protocol/handshake.md#在-tmux-中)）。 |
| 用 tmux 快捷键操作 Tern 自己的窗格 | 在 Settings › Keyboard › Preset › **Shortcuts** › tmux（`"keymap": "tmux"`）中，可以把 tmux 前缀键表中的快捷键绑定到 Tern 的分屏、标签页和布局操作。**Prefix**（`keymap_prefix`，默认为 `ctrl+b`）用于设置前缀键（prefix key）。连按两次会将前缀键发送给程序，因此窗格中运行的 tmux 仍能收到它。 |

为了监看会话，Tern 的守护进程会另行连接一个控制模式客户端（`tmux -C attach-session -f ignore-size`），使用与窗格中客户端相同的 tmux 可执行文件、套接字和 `TMUX_TMPDIR`。它不会调整会话大小，因此其他已连接的客户端不会把它视为尺寸较小的客户端。

```json
{
  "tmux_status": true,
  "keymap": "tmux",
  "keymap_prefix": "ctrl+a"
}
```

## 不支持的功能

Tern 不会解开 tmux 的 DCS 透传封装（`ESC P tmux; … ESC \`），也不支持 `tmux -CC` 集成（把 tmux 窗口显示为 Tern 原生标签页和窗格）。因此，tmux 内的 Shell 专门写给 Tern 的内容传到 tmux 就止步了：

- **提示符标记和原生提示符。** Shell 集成发出的提示符和命令标记无法传到 Tern，因此 tmux 内的 Shell 无法使用块、在提示符之间跳转或使用 Tern 的原生提示符。
- **图形。** tmux 内的程序通过 kitty 或 iTerm2 协议绘制的图片不会显示。
- **`allow-passthrough`。** 打开 tmux 的 `allow-passthrough` 也无济于事。此时 tmux 会把这些序列封装在 `tmux;` 透传序列中，而 Tern 会忽略这类序列。

TSP 是个例外，因为守护进程会直接读取 tmux 窗格的原始输出，不依赖 tmux 转发。

要使用提示符标记、块和图形，请改用 Tern 自己的分屏和标签页，而不用 tmux 的。如果你习惯了 tmux 的快捷键，可以选用 tmux 键位映射预设。
