"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const pages = [
  ["框架介绍", "", "文档", "QQ TypeScript KiviBot 快速回复"],
  ["快速上手", "/start", "文档", "安装命令 npx 开始使用"],
  ["新手指南", "/guide", "文档", "Node.js 入门 运行 登录"],
  ["插件文档", "/plugin", "插件", "插件开发 热重载 复读 message.group"],
  ["框架配置", "/config", "文档", "设置 配置文件"],
  ["常见问题", "/problem", "文档", "FAQ 排错 帮助"],
  ["留言板", "/msgs", "社区", "消息 反馈"],
  ["更多", "/more", "社区", "交流群 Dogxi 联系"],
  ["Windows", "/start/windows", "安装", "微软"],
  ["macOS", "/start/macos", "安装", "苹果 Mac OSX"],
  ["Linux", "/start/linux", "安装", "服务器"],
  ["Android", "/start/android", "安装", "安卓 Termux"],
  ["插件列表", "/plugin_list", "插件", "下载"],
  ["开发文档", "/develop", "文档", "开发教程"],
] as const;

export default function Directory() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [command, setCommand] = useState("Ctrl K");
  const tokens = query.toLowerCase().trim().split(/\s+/);
  const matches = pages.filter((page) =>
    tokens.every((token) => page.join(" ").toLowerCase().includes(token)),
  );

  function open(search: boolean) {
    const el = dialog.current;
    if (!el) return;
    if (!el.open) {
      opener.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      // A new shortcut can beat the previous native dialog close event.
      flushSync(() => setQuery(""));
      el.showModal();
      el.scrollTop = 0;
    }
    if (search) input.current?.focus();
    else el.querySelector<HTMLAnchorElement>("#results a")?.focus();
  }
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setCommand("⌘ K");
    function key(event: KeyboardEvent) {
      if (
        !event.isComposing &&
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        open(true);
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <button
        id="lookup"
        aria-keyshortcuts="Meta+k Control+k"
        aria-haspopup="dialog"
        onClick={() => open(true)}
      >
        <svg className="i" aria-hidden="true">
          <use href="#search" />
        </svg>
        <span>查找文档</span>
        <kbd>{command}</kbd>
      </button>
      <button
        id="more"
        aria-label="导航"
        aria-haspopup="dialog"
        onClick={() => open(false)}
      >
        <svg className="i">
          <path d="M3 7h18M3 16h18" />
        </svg>
      </button>
      <dialog
        id="directory"
        ref={dialog}
        aria-label="查找文档"
        onClose={() => {
          if (!dialog.current?.open)
            opener.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const { left, right, top, bottom } =
            event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
          )
            event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          const links = Array.from(
            event.currentTarget.querySelectorAll<HTMLAnchorElement>(
              "#results a",
            ),
          );
          if (!links.length) return;
          if (event.key === "Enter" && event.target === input.current) {
            event.preventDefault();
            links[0]?.click();
          } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const index = links.findIndex(
              (link) => link === document.activeElement,
            );
            const next =
              event.key === "ArrowDown"
                ? index + 1
                : index < 0
                  ? links.length - 1
                  : index - 1;
            const target = links[next] || input.current;
            target?.focus({ preventScroll: true });
            target?.scrollIntoView({ block: "nearest" });
          }
        }}
      >
        <div className="searchbar">
          <svg className="i" aria-hidden="true">
            <use href="#search" />
          </svg>
          <input
            type="search"
            id="term"
            aria-label="搜索文档标题或平台"
            placeholder="搜索文档标题或平台"
            autoComplete="off"
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (dialog.current) dialog.current.scrollTop = 0;
            }}
          />
          <button
            aria-label="关闭"
            id="dismiss"
            onClick={() => dialog.current?.close()}
          >
            <svg className="i">
              <use href="#x" />
            </svg>
          </button>
        </div>
        <nav id="results" aria-label="文档目录">
          {matches.map(([title, slug, category]) => (
            <a key={slug} href={"/docs" + slug}>
              {title}
              <span>{category}</span>
            </a>
          ))}
        </nav>
        {!matches.length && (
          <p id="zero" role="status">
            未找到相关章节，试试“插件”或“配置”。
          </p>
        )}
      </dialog>
    </>
  );
}
