# 远程主机与手机

Tern 可以在你的窗口中显示另一台机器上的会话，用起来就像本地会话一样。Shell 和智能体在那台机器上运行，文件也在那台机器上。手机和平板电脑的用法相同，由你的电脑充当主机（host）。

## 添加主机

**Add remote host…** ⌃⌘N (Ctrl+Shift+Y) 通过你自己的 `ssh` 配置远程机器，因此会沿用你的 `~/.ssh/config`、密钥和跳板机。Tern 会登录远程机器，按需安装 Tern（装在你的主目录中，绝不使用 `sudo`），以你的用户身份启动 Tern 远程服务，将本设备的密钥添加到主机的 `authorized_keys`，并固定主机密钥（host key）。在 Shell 中也可以执行同样的操作：

```sh
tern remote setup [user@]HOST[:SSH-PORT]
```

随后，Tern 通过 UDP 端口 8376 连接；如果无法访问该端口，则通过 Stencil 的中继服务连接。

在 macOS 上，无需任何人登录桌面，关闭 SSH 连接或退出桌面登录也不会停止服务。如果旧版安装的服务在桌面会话中运行，再执行一次 **Add remote host…** 即可将它移出桌面会话，主机密钥保持不变。默认情况下，重启后，登录桌面或再次通过 SSH 配置主机就会启动该用户的服务。如需无人值守启动，请按下文说明启用。

## 使用主机

| 命令 | 作用 |
| --- | --- |
| **Switch host…** ⌃⌘H (Ctrl+Shift+J) | 显示另一台主机的会话 |
| **New session on host…** | 在那台主机上启动会话 |
| **Disconnect from host…** | 断开连接，主机上的程序继续运行 |
| **Forget saved host…** | 从列表中移除主机 |
| **Update remote host…** | 更新运行旧版 Tern 的主机（也可以在 Settings › Hosts 中该主机所在行选择 **Update**，或运行 `tern remote update HOST`）。Tern 会使用你的 Stencil 登录凭据在主机上安装最新版本，主机上的会话继续运行 |

Files 窗格操作的是主机上的文件。使用 **Files: Upload files to remote folder…** 和 **Files: Download to this machine** 可以在两台机器之间复制文件。在主机的 Shell 中，`tern download PATH` 和 `tern upload` 也能完成相应操作。

Settings › Hosts 列出你使用的主机、SSH 配置中的主机以及 Tern 已固定的主机密钥。主机无法访问或连接中断时，**Connection notices** 会发出通知。通过 **Remote panes reach localhost on** 可以选择远程窗格中的浏览器块访问哪台机器的 `localhost`：远程主机（默认）或本机。启用 Settings › Sessions › At launch › Reconnect to remote hosts 后，Tern 启动时会连接上一个窗口使用的主机。

## 在无人值守的 Mac 上开机启动服务

要在重启后、*任何人登录之前* 就为**你自己的账户** 提供远程服务，请在这台 Mac 上以自己的身份运行以下命令。不要使用 `sudo`：

```sh
tern remote install --user --at-boot
```

该命令会立即启动同一个服务，并在你自己的 crontab 中添加一条 `@reboot` 记录。主机密钥和已获授权的客户端保持不变。要取消开机启动，请用 `crontab -e` 删除 Tern 的 `@reboot` 行。如果这台 Mac 不允许你的账户使用 cron，Tern 会报告失败，但服务仍会运行到下次重启。FileVault 等待解锁启动磁盘期间，任何服务都无法启动。

### 为多个账户提供服务

只有**系统服务** 需要管理员安装。它允许客户端以不同的本地用户身份登录。要改用系统服务代替单用户服务，请运行：

```sh
sudo tern remote install --allow "$(id -un)"
sudo launchctl bootstrap system /Library/LaunchDaemons/so.stencil.tern.remote.plist
```

两种服务监听同一个端口。如果从单用户服务切换过来，请先将 `so.stencil.tern.remote.plist` 移出 `~/Library/LaunchAgents/`，如果还有 `so.stencil.tern.remote-login.plist`，也一并移出。使用 `launchctl bootout user/$(id -u)/so.stencil.tern.remote` 停止已加载的任务（如果旧版安装仅支持桌面会话，请将 `user` 换成 `gui`）。

系统服务有自己的访问策略和主机密钥。重新连接时，请对照 `sudo tern remote host-key` 的输出核实新指纹。

## 在本机提供远程服务

要让你的其他设备访问这台电脑，可以在 Settings › Hosts › Sharing › Share sessions 中允许远程服务共享本机会话。如果本机运行 Windows，手机和其他电脑暂时还无法连接。你也可以在 Shell 中操作：

- `tern remote install --user` 配置你自己的远程服务，并输出主机密钥指纹，客户端会提示用户确认是否信任该指纹。
- `sudo tern remote install`（macOS 和 Linux）配置系统服务，允许多个用户登录。该服务以 root 身份运行 Tern，因此只运行仅 root 能修改的副本。如果用于安装的 Tern 允许你修改（位于 `~/.local/bin` 或你拥有的应用包中），安装程序会将 Tern 复制到 `/usr/local/lib/tern-remote`（Linux）或 `/Library/Application Support/Tern`（macOS），并运行这份可自行更新的副本。再次执行该命令即可让旧版系统服务改用这份副本。
- `tern remote serve --user` 在前台运行服务。
- `tern remote host-key --user` 再次输出主机密钥。
- 在发起连接的设备上运行 `tern remote trust HOST[:PORT] SHA256:…`，按 `host-key` 的输出固定主机密钥。
- `tern remote hosts`、`tern remote discover` 和 `tern remote forget ADDRESS` 分别用于列出已保存的主机、查找附近的主机和忘记指定主机。

### 主机密钥与端点 ID

主机使用后量子主机密钥证明身份，同时采用 Ed448 和 ML-DSA-44 签名。**端点 ID**（endpoint ID）标识这把密钥，因此设备通过端点 ID 连接时（使用 `user@<endpoint id>`，经由中继服务），无需提示用户确认信任。`tern remote host-key` 输出的端点 ID 是以 `01` 开头的 66 位十六进制数；同一个 ID 也可以用 53 个小写字母和数字表示，配对码采用的就是这种形式：

```json
{"endpoint_id":"01…","fingerprint":"SHA256:…"}
```

如果配置主机时所用的 Tern 版本尚不支持后量子密钥，主机会在下次启动服务时生成新密钥，同时保留旧的 Ed25519 密钥。在 2027 年 1 月 7 日之前，旧密钥为新密钥担保：已固定旧密钥的设备仍可照常连接，随后会自动为这台主机换用新密钥（更新固定的密钥、已保存的主机和端点 ID），无需询问用户。只要主机仍保留旧密钥，`tern remote host-key` 就会一并输出旧密钥的 `legacy_endpoint_id` 和 `legacy_fingerprint`。从 2027 年 1 月 7 日起，旧密钥将不再被接受。自密钥更换以来一直未连接的设备必须使用新端点 ID 连接，或通过 `tern remote trust` 固定新指纹。

## 手机和平板电脑

iPhone、iPad 和 Android 版 Tern 可以操控电脑上的会话。在电脑上选择 **Connect from mobile…** 即可显示配对码，用移动应用扫码即可配对。有关如何获取应用、配对和按地址添加主机，请参阅 [iPhone、iPad 和 Android 上的 Tern](../guides/mobile.md)。

即使应用已关闭，配对的电脑仍可联系手机：智能体开始等待你回应时会发送通知；智能体工作时，实时活动（iOS）或常驻通知（Android）会显示它们正在做什么。你可以在 Settings › Agents › Notifications › Live Activity 中关闭这项功能。

## 无法连接主机时

```sh
tern remote doctor [user@]HOST
```

这条命令会逐项测试本机与主机之间的连接环节（地址、你的密钥、能否通过 UDP 访问该端口、中继服务、固定的主机密钥和登录），并为每项输出 `ok`、`warn`、`FAIL`（附修复方法）或 `skip`。在主机上运行 `tern remote doctor --host` 可以检查服务端。
