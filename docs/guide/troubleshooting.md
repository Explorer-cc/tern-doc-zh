# 故障排查

## macOS 权限

程序要访问你的本地网络、读取某些文件夹或快速启动，macOS 都会先征求你的许可。你在 Tern 中启动的程序实际在 Tern Daemon 中运行，因此 Tern 和 Tern Daemon 都需要这些权限。通过 **Set up macOS permissions**（位于命令面板或 Settings › General › System › macOS permissions）可以集中授予以下权限：

- **Local Network**：允许 Tern 中的程序访问本地网络上的机器（其他电脑、OrbStack 和 multipass 虚拟机、其他设备）。没有这项权限，程序就无法连接本地地址。
- **Full Disk Access**：允许程序读取所有文件夹，包括受 macOS 保护的文件夹。
- **Developer Tools**：让新程序立即启动。

如果 **Start at login** 呈灰色，说明 System Settings › General › Login Items & Extensions 中的 Tern 后台项目已关闭。请先在那里开启这些项目。

## Linux

- **Start at login**（Settings › Sessions › Daemon）会在 `~/.config/autostart`（`$XDG_CONFIG_HOME/autostart`）中写入一条自动启动记录。如果桌面环境禁用了这条记录（`Hidden=true` 或 `X-GNOME-Autostart-enabled=false`），开关会显示为关闭。请在 Tern 或桌面环境的启动设置中重新开启。
- **通知** 通过桌面环境的通知服务发送（D-Bus 上的 `org.freedesktop.Notifications`）。如果没有通知守护进程在运行，智能体和程序发出的通知就不会显示为系统通知。
- **托盘图标** 需要桌面环境提供支持状态通知器的系统托盘，例如 KDE Plasma。
- **渲染**：如果窗口绘制缓慢或根本不显示，请在 Settings › Advanced › Rendering › Renderer 中选择其他渲染器。使用 GPU 绘制需要 Mesa 的 Vulkan 驱动程序。

## 关闭窗口后程序也结束了

Settings › Sessions › Daemon 会显示会话守护进程（session daemon）是否正在运行。如果显示 **Unavailable**，程序就会随窗口关闭而结束。退出后重新打开 Tern，或在 Shell 中运行 `tern restart`，即可按当前安装的版本重新启动 Tern。**Restart session daemon** 会用你当前运行的版本重启正在运行的守护进程。在 macOS 和 Linux 上，你的程序会继续运行。

## 远程主机

`tern remote doctor [user@]HOST` 会逐项检查连接的各个环节，指出哪个环节失败，并提供修复方法。请参阅[远程主机与手机](remote.md#无法连接主机时)。

## 日志

每个 Tern 进程（窗口、会话守护进程、远程服务器和 Web 服务器）都会记录日志，包括崩溃及其调用栈回溯：

| 系统 | 文件夹 |
| --- | --- |
| macOS | `~/Library/Logs/Tern` |
| Windows | `%LOCALAPPDATA%\Tern\Logs` |
| Linux | `~/.local/state/tern/logs` |

**Open logs and app state**（也可在 Settings › Advanced › Diagnostics 中找到）会在 Files 窗格中打开日志文件夹，并在旁边显示 Tern 当前所显示内容的快照。环境变量 `STENCIL_LOG` 控制日志记录的详细程度。**Open app data folder** 打开 Tern 的状态文件夹。

启用 Settings › Advanced › Diagnostics › Send crash reports 后，Tern 崩溃时会向 Stencil 发送错误信息、最近的日志行以及系统和 GPU 的详细信息。

## 报告问题

请附上版本号（见 Settings › General）和出现异常的进程的日志。使用 **Help & documentation** 可以打开本文档。
