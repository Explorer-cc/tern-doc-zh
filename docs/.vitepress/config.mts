import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = process.env.PAGES_BASE ?? (
  repository && !repository.endsWith(".github.io") ? `/${repository}/` : "/"
);

const pageMap = JSON.parse(readFileSync(new URL("../../upstream-pages.json", import.meta.url), "utf8"));
const groups = [
  ["guide", "用户指南"],
  ["concepts", "概念与架构"],
  ["guides", "开发与使用指南"],
  ["elements", "界面元素"],
  ["styles", "样式参考"],
  ["protocol", "Surface Protocol"],
  ["examples", "示例插件"],
  ["scripts", "脚本参考"],
  ["reference", "API 参考"],
];

function pageTitle(path, fallback) {
  const localPath = new URL(`../../docs/${path}`, import.meta.url);
  try {
    const source = readFileSync(localPath, "utf8");
    return source.match(/^#\s+(.+)$/m)?.[1].replace(/\s*\{#[^}]+\}\s*$/, "") ?? fallback;
  } catch {
    return fallback;
  }
}

function pageLink(path) {
  const route = path.replace(/\.md$/, "").replace(/\/index$/, "/");
  return `/${route}`;
}

const sidebar = Object.fromEntries(groups.map(([prefix, label]) => {
  const items = Object.entries(pageMap)
    .filter(([path]) => path.startsWith(`${prefix}/`))
    .map(([path, page]) => ({
      text: pageTitle(path, page.title),
      link: pageLink(path),
    }));
  return [`/${prefix}/`, [{ text: label, items }]];
}));

const beijingDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai" });

const keyNames: Record<string, string> = {
  "⌃": "Control", "⌥": "Option", "⇧": "Shift", "⌘": "Command",
  "↩": "Return", "⏎": "Enter", "⎋": "Escape", "⌫": "Backspace", "⌦": "Delete",
};
const key = String.raw`(?:Backspace|Delete|Del|Enter|Esc|Tab|Space|Home|End|PgUp|PgDn|Insert|F\d{1,2}|[A-Za-z0-9←↑→↓↩⏎⎋⌫⌦,.;=/\[\]\\\x60-])`;
const macChord = String.raw`[⌃⌥⇧⌘]+${key}?`;
const pcChord = String.raw`\b(?:(?:Ctrl|Alt|Shift)\+)+(?:Ctrl|Alt|Shift|⇧?${key})`;
// Keep adjacent parentheses on the same line as the shortcut.
const shortcut = new RegExp(
  String.raw`([(（]?)((?:${macChord}|${pcChord})(?:[/…]${key})*)(?![A-Za-z0-9⌄])([)）]?)`,
  "g",
);

function renderShortcut(_match: string, open: string, chord: string, close: string) {
  // Keep separators as text; a trailing slash is itself a key (e.g. Ctrl+/).
  const caps = chord.replace(/[A-Za-z0-9]+|\/$|[^+…/]/g, (label) => {
    const name = keyNames[label];
    return name ? `<kbd title="${name}" aria-label="${name}">${label}</kbd>` : `<kbd>${label}</kbd>`;
  });
  return `<span class="tn-shortcut">${open}${caps}${close}</span>`;
}

export default withMermaid(defineConfig({
  lang: "zh-CN",
  title: "Tern 中文文档",
  description: "Tern 用户指南、插件 SDK 与 Surface Protocol 的非官方简体中文文档",
  base,
  cleanUrls: true,
  // Seed the preference before VitePress checks the system theme on first paint.
  head: [
    ["script", {}, `{
      const key = "vitepress-theme-appearance";
      if (localStorage.getItem(key) === null) localStorage.setItem(key, "light");
    }`],
  ],
  lastUpdated: true,
  transformPageData(page) {
    let timestamp = page.lastUpdated;
    if (page.relativePath === "updates/index.md") {
      // The release archive is generated from version files, not the route template.
      const seconds = execFileSync("git", ["log", "-1", "--format=%at", "--", "tern-update-logs/versions"], {
        cwd: new URL("../../", import.meta.url),
        encoding: "utf8",
      });
      timestamp = Number(seconds) * 1000;
    }
    if (timestamp) page.frontmatter.updatedDate = beijingDate.format(timestamp);
    // The date belongs under the heading, not in the default theme's footer.
    delete page.lastUpdated;
  },
  themeConfig: {
    siteTitle: "Tern 中文文档",
    docFooter: { prev: "上一页", next: "下一页" },
    outline: { label: "本页目录" },
    returnToTopLabel: "回到顶部",
    sidebarMenuLabel: "菜单",
    darkModeSwitchLabel: "主题",
    lightModeSwitchTitle: "切换到浅色模式",
    darkModeSwitchTitle: "切换到深色模式",
    skipToContentLabel: "跳转到内容",
    notFound: {
      title: "页面未找到",
      quote: "请检查链接，或从首页重新查找文档。",
      linkLabel: "前往首页",
      linkText: "返回首页",
    },
    nav: [
      { text: "用户指南", link: "/guide/" },
      { text: "插件开发", link: "/guides/getting-started" },
      { text: "Surface Protocol", link: "/protocol/" },
      { text: "API 参考", link: "/reference/api" },
      { text: "更新日志", link: "/updates/" },
      { text: "上游文档", link: "https://docs.stencil.so/tern/" },
      { text: "源码", link: "https://github.com/stencil-hq/tern-sdk" }
    ],
    sidebar,
    search: {
      provider: "local",
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: "搜索", buttonAriaLabel: "搜索" },
              modal: {
                displayDetails: "显示详细列表",
                resetButtonTitle: "重置搜索",
                backButtonTitle: "关闭搜索",
                noResultsText: "没有找到相关结果",
                footer: {
                  selectText: "选择",
                  selectKeyAriaLabel: "回车",
                  navigateText: "切换",
                  navigateUpKeyAriaLabel: "上箭头",
                  navigateDownKeyAriaLabel: "下箭头",
                  closeText: "关闭",
                  closeKeyAriaLabel: "Esc",
                },
              },
            },
          },
        },
      },
    },
    footer: {
      message: '非官方简体中文翻译 · 上游文档版本未确认 · <a href="https://github.com/Explorer-cc/tern-doc-zh#翻译状态">同步记录</a>',
    },
  },
  mermaid: {
    htmlLabels: false,
  },
  markdown: {
    codeCopyButtonTitle: "复制代码",
    config(md) {
      const closeHeading = md.renderer.rules.heading_close;
      md.renderer.rules.heading_close = (tokens, index, options, env, renderer) => {
        const end = closeHeading?.(tokens, index, options, env, renderer)
          ?? renderer.renderToken(tokens, index, options);
        if (tokens[index].tag !== "h1") return end;
        return end + '<div v-if="$frontmatter.updatedDate" class="page-updated">最后更新于 <time :datetime="$frontmatter.updatedDate">{{ $frontmatter.updatedDate }}</time></div>\n';
      };

      // Only decorate rendered prose. Code, HTML attributes and link URLs have separate tokens.
      const renderText = md.renderer.rules.text!;
      md.renderer.rules.text = (...args) => renderText(...args).replace(shortcut, renderShortcut);

      const renderInlineCode = md.renderer.rules.code_inline!;
      md.renderer.rules.code_inline = (tokens, index, options, env, renderer) => {
        tokens[index].attrSet("v-pre", "");
        return renderInlineCode(tokens, index, options, env, renderer);
      };
    },
    image: {
      lazyLoading: true
    }
  }
}));
