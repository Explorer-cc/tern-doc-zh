# Shell 集成

通过 Shell 集成（shell integration），窗格中的 Shell 会告诉 Tern 每个提示符和每条命令的起止位置、命令如何结束、Shell 当前所在的目录，以及应显示的标题。块、命令 Lens、原生提示符（native prompt）、`command_started`/`command_finished` 钩子和窗格的忙碌状态都依赖这些信息。你无需安装任何东西。Tern 启动它支持的 Shell 时会一并提供集成脚本，在你自己的启动文件之后执行。

## 支持的 Shell

| Shell | Tern 如何在启动时启用集成 | 原生提示符 |
| --- | --- | --- |
| zsh | `ZDOTDIR` 指向集成脚本，脚本从 zsh 原本会读取的位置读取你的文件（如果 zsh 完全没有启动文件，Tern 就不作干预，这样 `zsh-newuser-install` 仍会运行） | 所有预设；你自己的 powerlevel10k 配置（**Your p10k config**） |
| bash | 交互式 Shell 使用 `--rcfile`，登录 Shell 使用 `ENV` 和 `--posix`；集成脚本会读取你的 profile 和 `.bashrc` | 所有预设 |
| fish | 将集成脚本所在的目录加入 `XDG_DATA_DIRS`（`vendor_conf.d`） | 所有预设 |
| PowerShell | 在读取你的配置文件后执行 `-NoExit -Command` 指定的命令 | 所有预设 |
| nushell | `-e "source …/tern-integration.nu"`，nu 会在读取 `env.nu`、`config.nu`、自动加载目录以及登录 Shell 才读取的 `login.nu` 之后执行这条命令 | 所有预设 |
| xonsh | 用 `--rc` 指定集成脚本，脚本会先读取你的运行控制文件 | 不支持 |
| cmd | `PROMPT` 报告目录 | 不支持 |
| WSL（`wsl.exe`） | 启动你的发行版的登录 Shell；如果是 bash 或 zsh，就启用集成 | 与 bash 或 zsh 相同 |

如果启动 Shell 是为了运行命令或脚本（`-c`、文件），Tern 就不作干预：只有会显示提示符的 Shell 才会启用集成。如果启动选项中有 Tern 无法确定是否安全的选项，Tern 也不作干预。

除了发送标记，启用集成的 Shell 还会：

- 报告目录（OSC 7）。如果 Shell 允许，就在执行 `cd` 时报告，否则等到下一个提示符出现时再报告。
- 报告窗口标题：当前目录或正在运行的命令（xonsh 保留自己的标题）。
- 在提示符处使用竖线光标，命令运行时使用方块光标。
- 启用 **Command lenses** 后，为命令 Lens 要读取的命令设置分页器变量（`GIT_PAGER=cat`、`MANPAGER=cat` 等），命令结束后再还原。
- 启用 **Native prompt**（Settings › Terminal › Prompt）后，每次显示提示符时都报告 Shell 状态（退出状态、耗时、作业、提示符各部分读取的变量），并留出空白列供 Tern 绘制提示符。

集成脚本还会封装 `ssh`，把 Tern 的 terminfo 条目带到远程主机上。如果智能体 CLI 以 ACP 聊天的形式打开，脚本还会封装 `claude`、`codex`、`copilot` 和 `agy`。`tern` 自身的命令行补全由启动该 Shell 的 Tern 提供。以 `?` 开头的行会向 omp 提问（见[下文](#asking-omp-with-)）。

### 用 `?` 向 omp 提问 {#asking-omp-with-}

在 zsh、bash（4.4 或更高版本）、fish、PowerShell 和 xonsh 中，以 `?` 开头的行是向 omp 提出的问题，而不是命令，例如 `? find the biggest files here`、`? why did that fail`。按下 Enter 后，屏幕上会原样保留你输入的这一行，不执行任何命令。回答会作为这一行的输出显示在窗格中：

- omp 的思考过程会以斜体逐步显示，随后折叠为 *Thought for 1.2s*。
- 如果 omp 需要你回答问题，问题会以粗体显示，下方有供你回答的输入框。
- 如果 omp 给出答案，答案会以粗体显示，本次问答就此结束。
- 如果 omp 建议执行一条命令，卡片中会显示该命令及其用途。按 Enter（或选择 **Use**），命令就会出现在下一个提示符处，取代原来的 `?` 行，你可以直接运行或编辑它。你也可以改为输入想要调整的地方，再按 Enter，让 omp 重新给出建议。按 Escape 则退出，不采用这条命令。

单独输入 `?` 会让你在窗格中输入问题。在 nushell 中，在空提示符处输入 `?` 也有同样的效果；在行内其他位置输入时，只会键入 `?` 字符。cmd 没有可供集成脚本截取 `?` 的行编辑器。omp 能看到当前目录、Shell、你运行的上一条命令及其退出状态。它可以读取和搜索该目录中的文件，但不会执行任何命令。默认使用 `@smol` 模型，思考强度为低。你可以设置 `TERN_ASK_MODEL` 和 `TERN_ASK_THINKING` 来更改这两项。在任何 Shell 中都可以用 `tern ask QUESTION` 进行同样的问答，不过它会打印出你采纳的命令，而不是把命令放在提示符处。

### nushell

使用 nushell 无需改动配置。集成脚本会：

- 接管 `PROMPT_COMMAND`、`PROMPT_COMMAND_RIGHT`、提示符指示符（包括 vi 各模式的指示符）和多行指示符。如果你设置了对应的 `TRANSIENT_` 版本，脚本也会一并接管。标记之间仍会绘制你自己的提示符。如果你之后手动或通过钩子设置了提示符，从下一次显示提示符起就会改用你的设置。如果原生提示符使用的是预设，nu 就只绘制空白列，供 Tern 在上面绘制提示符。
- 关闭 nu 自带的提示符标记、目录报告和标题报告（`$env.config.shell_integration.osc133`、`osc7`、`osc9_9` 和 `osc2`），改用 Tern 提供的版本。原因是 nu 的命令标记不包含命令行，而命令 Lens 和块都需要命令行。
- 在你的钩子前后加入自己的钩子：在你的 `pre_prompt` 钩子之前报告上一条命令结束，在这些钩子之后报告提示符相关信息，在你的 `pre_execution` 钩子之后报告命令行。
- 封装你的外部补全器（`$env.config.completions.external.completer`），为 `tern` 提供命令行补全，其他所有命令行仍交给你的补全器处理。
- 在 macOS 和 Linux 上定义 `ssh`；如果智能体 CLI 以 ACP 聊天的形式打开，还会定义 `claude`、`codex`、`copilot` 和 `agy`。这些命令会取代你在配置中定义的同名命令。

如果你之前手动配置过原生提示符（用 `pre_prompt` 钩子打印 `npp` 状态，用 `PROMPT_COMMAND` 读取 `TERN_PROMPT_FILE`），现在可以删掉这些配置。原生补全（Settings › Terminal › Native completion）仅支持 zsh、bash 和 fish。执行 `cd dir; program` 时，要到下一个提示符出现时才会报告 `dir`，因为 nu 在同一行的命令之间没有钩子。集成要求 nushell 0.103 或更高版本。

## 在 Shell 中检测 Tern

### 环境变量

| 变量 | 设置范围 | 内容 |
| --- | --- | --- |
| `TERM_PROGRAM`、`TERM_PROGRAM_VERSION` | 每个窗格中的程序 | `tern` 和 Tern 的版本号 |
| `TERN_PANE`、`TERN_PANE_SOCKET` | Tern 会话守护进程启动的窗格 | 窗格 ID 和 `tern` 命令用来与守护进程通信的套接字 |
| `TERN_WINDOW_KEY` | 守护进程启动的窗格 | 打开该窗格的窗口（空值表示第一个窗口） |
| `TERN_IDENTITY` | 守护进程启动的窗格 | 以 JSON 表示的窗格启动者身份：从操作键盘的人到当前用户，沿途经过的人员和机器组成的链（即 `tern whoami` 打印的内容） |
| `TERN_EXE` | 每个窗格 | 启动该窗格的 `tern` 可执行文件 |

在启动文件中，应使用 `TERM_PROGRAM=tern` 来判断：

```sh
if [ "$TERM_PROGRAM" = tern ]; then
	# set up what only makes sense in Tern
fi
```

`TERN_IDENTITY` 用于判断访问权限和审计（`tern whoami`、远程窗格），不用于检测终端。它表明谁启动了窗格，和其他变量一样，窗格下运行的所有子进程都会继承它。相比之下，其他会标明自身名称的终端也会设置 `TERM_PROGRAM`，所以在 Tern 窗格中启动这类终端时，这个变量就会改变。

没有哪个变量能告诉你现在是哪个终端在绘制输出。在 Tern 中启动的 `tmux` 或 `screen` 会话，即使从其他终端重新连接，也会保留原来的环境。除非服务器接受这些变量，否则 `ssh` 一个也不会传递（`TERM_PROGRAM` 只有在服务器的 `AcceptEnv` 中列出时才会发送）。

### 直接询问终端

要得到确切答案，可以用 Surface Protocol 的 [`hello`](../protocol/handshake.md) 直接询问终端。Tern 会先用 `"term":"tern"` 回复这个查询，然后再回复所有终端都会响应的 `ESC [ c`。因此，如果终端不是 Tern，你只需等它给出后一条回复。在 POSIX Shell 中可以这样写：

```sh
in_tern() {
	[ -t 0 ] && [ -t 1 ] || return 1
	saved=$(stty -g) || return 1
	stty raw -echo min 0 time 10
	printf '\033_tsp;q;{"q":"hello","v":[1]}\033\\\033[c'
	esc=$(printf '\033') reply=
	while byte=$(dd bs=1 count=1 2>/dev/null) && [ -n "$byte" ]; do
		reply=$reply$byte
		case $reply in *"$esc[?"*c) break ;; esac
	done
	stty "$saved"
	case $reply in *'tsp;r;'*'"term":"tern"'*) return 0 ;; esac
	return 1
}
```

只有启用 **Native program surfaces**（Settings › Terminal › Programs）时，Tern 才会回复。如果你正在使用 tmux，请改用[在 tmux 中](../protocol/handshake.md#在-tmux-中)一节介绍的方法。如果终端在一秒内没有任何回复，就判定它不是 Tern。

## 捕获环境变量

除了提供提示符的 Shell，Tern 启动的其他程序（智能体块、omp、文件和 Git 视图使用的 `git`）也会使用你在提示符处能得到的环境，包括 `PATH`、XDG 目录和启动文件导出的所有变量。在 macOS 和 Linux 上，Tern 会在后台运行你的登录 Shell 来获取这些信息。每个 Tern 进程捕获一次，若未收到回复则重试，直到收到回复：

```sh
$SHELL -l -i -c 'printf MARK; /usr/bin/env -0; printf MARK'
```

这个 Shell 既是登录 Shell，也是交互式 Shell，所以它会读取与你在提示符处使用的 Shell 相同的文件（`.zprofile` 和 `.zshrc`、`.bash_profile` 和 `.bashrc`、`config.fish`、`env.nu` 和 `config.nu`），而且 `[[ -o interactive ]]`、`case $- in *i*)` 和 `status is-interactive` 在其中都为真。它从你的主目录启动，没有终端（输入来自 `/dev/null`，在独立会话中运行）。首次运行的时限是 3 秒，之后是 10 秒。一收到回复，Tern 就会停止这个 Shell 及其启动的所有进程。标记之外的输出都会忽略。在 Windows 上，Tern 不捕获环境变量，程序启动时直接使用注册表中的用户环境。

Tern 只为这个 Shell 设置 `TERN_ENV_CAPTURE=1`，捕获的环境中不包含这个变量。你可以在这个 Shell 中跳过只有显示提示符时才需要的操作，例如启动会要求输入 PIN 码的 SSH 代理：

```sh
# ~/.bashrc or ~/.zshrc
if [ -z "$TERN_ENV_CAPTURE" ]; then
	# start or unlock ssh-agent, gpg-agent, a password prompt…
fi
```

```fish
# ~/.config/fish/config.fish
if not set -q TERN_ENV_CAPTURE
	# …
end
```

```nu
# config.nu
if ($env.TERN_ENV_CAPTURE? | is-empty) {
	# …
}
```

这样一来，Tern 用捕获的环境启动程序时，就不会把这些代码块导出的变量传给程序（如果会话本来就有 `SSH_AUTH_SOCK`，Tern 仍会原样传递）。如果 Tern 版本太旧，不会设置 `TERN_ENV_CAPTURE`，可以根据有没有终端来区分：捕获环境时 `[ -t 0 ]` 为假，在提示符处则为真。

在 macOS 和 Linux 上，Tern 启动的每个程序（包括提供提示符的 Shell）运行的 `tern` 都来自启动它的那份 Tern。Tern 会把自身可执行文件所在的目录（在 macOS 上是 `Tern.app/Contents/MacOS`）放在 `PATH` 最前面，除非按现有 `PATH` 就能运行同一个 `tern`（例如软件包安装的 `/usr/bin/tern` 或 Tern 创建的链接）。即使 `tern` 链接指向另一份 Tern，或者根本没有这个链接，也不影响结果。你的启动文件执行完毕后，Shell 集成脚本还会再次把这个目录放到最前面。
