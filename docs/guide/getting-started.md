# 快速入门

## 安装 {#install}

你可以在 [build.stencil.so/tern](https://build.stencil.so/tern) 下载适用于 macOS、Windows、Linux、iPhone、iPad 和 Android 的 Tern。下载前需先加入候补名单，获准后用相应账号登录该页面。如果你还没获得资格，请在该页面加入候补名单。获准后，你会收到一封附有下载链接的邮件。

- **macOS**：安装应用。如果 Shell 找不到 `tern` 命令，Tern 会依次检查 `~/.local/bin`、`~/bin`、`/usr/local/bin` 和 `/opt/homebrew/bin`，在第一个位于 Shell 搜索路径中的目录里创建指向该命令的链接。
- **Windows**：运行安装程序。安装程序、便携版 ZIP 中的 `tern.exe` 和控制台启动器 `tern.com` 均由 **Stencil Labs, Inc.** 签名，可在 **Properties › Digital Signatures** 中查看。安装程序可以在文件夹的右键菜单中添加 **Open in Tern**，并将 Tern 添加到 **Open with** 菜单。之后可在 Settings › General › System › Explorer integration 中开启或关闭这项集成。
- **Linux**：安装适合你电脑的版本。下载页列出了每个文件的 SHA-256 值，你可以用 `sha256sum` 核对。
- **手机和平板电脑**：参见 [iPhone、iPad 和 Android 上的 Tern](../guides/mobile.md)。

## 首次启动 {#first-launch}

Tern 会打开一个窗口，里面有一个 Shell 块（shell block），也就是在起始文件夹中运行登录 Shell 的终端。你无需做任何配置：

- 默认使用你的登录 Shell。可在 Settings › General › Shell › Shell 中改用其他 Shell。
- Tern 会在你的启动文件执行完毕后自动加载 [Shell 集成](../guides/shell.md)，从中获取提示符、命令及其退出状态、目录和标题。
- 你的程序在会话守护进程中运行，关闭窗口后仍会继续运行。参见[标签页、窗格与会话](tabs-panes-sessions.md#the-session-daemon)。

在 macOS 上，运行一次 **Set up macOS permissions**（也可在 Settings › General › System 中找到），让 Tern 和 Tern Daemon 能够访问本地网络、读取所有文件夹并快速启动程序。参见[故障排查](troubleshooting.md#macos-权限)。

## 登录 {#signing-in}

没有账号也能使用 Tern。选择 **Sign in to Stencil** 登录后，就能使用更新功能和 Stencil Cloud。选择 **Sign out of Stencil** 即可退出登录。

## 更新 {#updates}

Settings › General 显示 Tern 当前运行的版本。开启 **Update automatically** 后，Tern 每小时检查一次更新，在后台下载新版本，并在你退出时安装。选择 **Check for updates** 可立即检查更新，选择 **Restart to update** 可立即安装已下载的版本。在 macOS 和 Linux 上，更新期间你的程序会一直运行。

选择 **What's new: release notes** 可查看更新内容。
