# 自定义语法高亮

Tern 使用 [Sublime 语法定义](https://www.sublimetext.com/docs/syntax.html)为文件块、差异对比和 Markdown 代码块中的代码提供语法高亮（syntax highlighting）。你可以添加自己的语法定义，让 Tern 支持新语言，或替换内置的语法定义。

```yaml
%YAML 1.2
---
name: Zed
file_extensions: [zed]
scope: source.zed

contexts:
  main:
    - match: '//.*'
      scope: comment.line.double-slash.zed
    - match: '\b(?:widget|gadget)\b'
      scope: keyword.control.zed
    - match: '"'
      push: string

  string:
    - meta_scope: string.quoted.double.zed
    - match: '\\.'
      scope: constant.character.escape.zed
    - match: '"'
      pop: true
```

将以上内容保存为 `<config>/syntaxes/zed.sublime-syntax`（可在 Settings › Advanced › Syntaxes folder 查看路径；如果文件夹不存在，请自行创建），然后重启 Tern。此后，`.zed` 文件、`zed` 代码块和 `.zed` 文件的差异对比都会显示语法高亮。

- 语法定义用 `file_extensions` 列出要高亮显示的文件扩展名。代码块用语法定义的 `name` 指定语言（例如 `zed`，不区分大小写）。
- 扩展名中可以包含点号。例如，列出 `blade.php` 的语法定义会用于高亮显示 `view.blade.php`，其他 `.php` 文件仍按 PHP 高亮。匹配多个扩展名时，以最长的为准。
- 如果自定义语法定义列出的扩展名或使用的名称与内置语法定义相同，就会取代后者。例如，文件夹中名为 `Rust` 的语法定义会用于高亮显示 Rust 代码。
- 和处理内置语法定义时一样，Tern 按作用域（scope）的前缀着色。主题分别为 `comment`、`string`、`constant.numeric`、`constant.language`、`constant.character.escape`、`keyword`、`storage.type`、`entity.name.function`、`entity.name.type`、`support.type`、`variable`、`punctuation`、`markup.heading`、`markup.inserted` 和 `markup.deleted` 指定了颜色。如果作用域不以其中任何一个前缀开头，就不着色。
- 如果某个文件无法加载（例如 YAML 无效、正则表达式无法编译），Tern 会跳过该文件，并在日志（Settings › Advanced › Open logs）中记录文件名。其他文件仍会加载。
- Tern 在启动时读取这个文件夹。如果其中有语法定义，首次高亮显示时需要多等约 0.2 秒。
