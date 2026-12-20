"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "nextra-theme-docs";
import Directory from "./Directory";
import Echo from "./Echo";
import icon from "../../app/icon.png";
import "../../style/home.css";

export default function Home() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState("");
  const [feedback, setFeedback] = useState("");
  const timer = useRef<number | undefined>(undefined);
  const attempt = useRef(0);
  const dark = mounted && resolvedTheme === "dark";
  const themeLabel = dark ? "切换到浅色" : "切换到深色";
  useEffect(() => {
    setMounted(true);
    return () => {
      window.clearTimeout(timer.current);
      attempt.current++;
    };
  }, []);

  async function copy(id: "source" | "cmd") {
    const node = document.getElementById(id);
    if (!node) return;
    const serial = ++attempt.current;
    window.clearTimeout(timer.current);
    setCopied("");
    try {
      await navigator.clipboard.writeText(node.textContent ?? "");
      if (serial !== attempt.current) return;
      setCopied(id);
      setFeedback(id === "cmd" ? "已复制命令" : "已复制代码");
    } catch {
      if (serial !== attempt.current) return;
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(node);
      sel?.removeAllRanges();
      sel?.addRange(range);
      setFeedback("已选中文字，请手动复制");
    }
    timer.current = window.setTimeout(() => {
      setCopied("");
      setFeedback("");
    }, 2300);
  }
  return (
    <div className="kivi-home">
      <svg
        id="marks"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        width="0"
        height="0"
      >
        <symbol id="copy" viewBox="0 0 24 24">
          <rect x="8" y="8" width="13" height="13" rx="3" />
          <path d="M15 5V4a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v8q0 3 3 3" />
        </symbol>
        <symbol id="tick" viewBox="0 0 24 24">
          <path d="m4 12 5 5L20 6" />
        </symbol>
        <symbol id="arr" viewBox="0 0 24 24">
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </symbol>
        <symbol id="ext" viewBox="0 0 24 24">
          <path d="M5 19 19 5H6m13 0v13" />
        </symbol>
        <symbol id="search" viewBox="0 0 24 24">
          <circle cx="10" cy="10" r="7.5" />
          <path d="m16 16 5.5 5.5" />
        </symbol>
        <symbol id="x" viewBox="0 0 24 24">
          <path d="M5 5l14 14M5 19 19 5" />
        </symbol>
        <symbol id="night" viewBox="0 0 24 24">
          <path d="M20.9 14A9.25 9.25 0 1 1 10 3.1c-3.2 7.9 4.6 14 10.9 10.9Z" />
        </symbol>
        <symbol id="day" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4m11.2-11.2L19 5" />
        </symbol>
        <symbol id="git" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            stroke="none"
            d="M12 .9A11.3 11.3 0 0 0 8.4 23c.58.12.77-.25.77-.55v-2.1c-3.15.67-3.8-1.35-3.8-1.35-.52-1.32-1.26-1.66-1.26-1.66-1.03-.71.08-.7.08-.7 1.14.08 1.74 1.18 1.74 1.18 1 1.74 2.65 1.23 3.3.94.1-.74.39-1.23.72-1.52-2.53-.3-5.18-1.27-5.18-5.6 0-1.23.44-2.25 1.16-3.03-.11-.29-.5-1.44.11-3.01 0 0 .96-.32 3.12 1.15a11.15 11.15 0 0 1 5.68 0c2.16-1.47 3.12-1.15 3.12-1.15.62 1.57.23 2.72.12 3 .72.79 1.16 1.8 1.16 3.04 0 4.35-2.66 5.3-5.2 5.6.42.36.77 1.05.77 2.12v3.11c0 .3.2.68.79.55A11.3 11.3 0 0 0 12 .9Z"
          />
        </symbol>
      </svg>

      <div className="sky" id="top">
        <header className="wrap">
          <a href="#top" className="brand" aria-label="KiviBot 首页">
            <img src={icon.src} width="35" height="36" alt="" />
            KiviBot
          </a>
          <nav className="primary" aria-label="站点">
            <a href="/docs">文档</a>
            <a href="/docs/plugin">插件</a>
            <a href="/docs/msgs">留言板</a>
          </nav>
          <div className="tools">
            <Directory />
            <a
              href="https://github.com/dogxii/kivibot-doc"
              target="_blank"
              rel="noopener noreferrer"
              title="文档源码"
              aria-label="GitHub 文档源码"
            >
              <svg className="i git">
                <use href="#git" />
              </svg>
            </a>
            <button
              id="theme"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={() =>
                setTheme(
                  document.documentElement.classList.contains("dark")
                    ? "light"
                    : "dark",
                )
              }
            >
              <svg className="i">
                <use href={dark ? "#day" : "#night"} />
              </svg>
            </button>
          </div>
        </header>
        <main id="nextra-skip-nav" tabIndex={-1} data-pagefind-body="">
          <div className="hero wrap">
            <div className="words">
              <h1 aria-label="KiviBot">
                Kivi<span>Bot</span>
              </h1>
              <h2>轻量、跨平台的 QQ 机器人框架</h2>
              <p>用 TypeScript 写插件，在 QQ 里直接管理。</p>
              <div className="actions">
                <a className="cta" href="/docs/start">
                  快速开始
                  <svg className="i">
                    <use href="#arr" />
                  </svg>
                </a>
                <button
                  className="copy command"
                  data-copy="cmd"
                  onClick={() => copy("cmd")}
                  aria-label="复制命令 npx kivibot"
                >
                  <code id="cmd">npx kivibot</code>
                  <svg className="i">
                    <use href={copied === "cmd" ? "#tick" : "#copy"} />
                  </svg>
                </button>
              </div>
            </div>
            <a
              className="art"
              href="#echo"
              aria-label="在本页试试群复读插件"
              title="试试群复读插件"
            >
              <img
                className="flight"
                width="1280"
                height="960"
                src="/home/flight.webp"
                alt="坐在纸飞机上的 Kivi 毛绒玩偶"
                fetchPriority="high"
              />
            </a>
          </div>
          <div className="horizon" aria-hidden="true">
            <svg
              viewBox="0 0 1680 266"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="currentColor"
                opacity=".62"
                d="M0 22Q85 3 124 58q46-5 64 17 82 3 103 49 57-32 103-1c56-31 150-12 165 34 21-6 38-6 51-1 67-40 137-7 140 28 46-23 99-21 150 14 48-39 126-30 170-14 27-44 95-65 147-38 41-30 109-29 157-4 15-65 96-83 141-48 25-44 64-48 84-45q13-52 81-45v262H0Z"
              />
              <path
                fill="var(--far)"
                d="M0 111Q56 84 105 107q108 10 118 56 25-8 47-3 68-65 140-20c45-18 82 1 97 27q57-21 87 7 28-1 50 20c37-22 107-23 142 11 36-33 112-30 142-7q59-17 98-6c46-38 97-39 139-14q37-57 106-23c67-57 143-42 170 6 40-32 75-43 99-29 44-53 97-30 114-8q17-55 26-66v208H0Z"
              />
              <path
                fill="var(--paper)"
                d="M0 88Q94 49 139 116q68-7 92 26 65-16 96 18 93-49 165-9 49-20 94 8 25-7 71 7 44-27 95-7 87-23 134 6 56-23 123-2 70-21 138 1 66-45 128-8 57-32 107-12 25-47 113-28 10-32 46-32 17-34 84-23 20-33 55-38v243H0Z"
              />
            </svg>
          </div>
          <nav className="systems wrap" aria-label="按系统查看安装教程">
            <a href="/docs/start/windows">
              <svg className="system" viewBox="0 0 32 32" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M1 5.3 13.5 3.6V15H1zm14.4-2L31 1v14H15.4zM1 17h12.5v11.4L1 26.7zm14.4 0H31v14l-15.6-2.3z"
                />
              </svg>
              Windows
              <svg className="i arrow">
                <use href="#ext" />
              </svg>
            </a>
            <a href="/docs/start/macos">
              <svg className="system" viewBox="0 0 32 32" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M22.4.7c.2 2-1.1 4.4-2.4 5.6-1 1.2-2.8 1.9-4.5 1.8-.2-1.8 1-4 2.3-5.4C19 1.6 20.6.9 22.4.7ZM27.9 11c-2-2.7-4.9-3-6.3-3-2.7 0-4.4 1.5-5.7 1.5-1.6 0-3.1-1.4-5.5-1.4C6.2 8.1 3 11.7 3 17c0 3.8 1.6 8 3.8 11 1.2 1.7 2.4 3.3 4.2 3.2 1.8-.1 2.6-1.3 5-1.3 2.5 0 3.3 1.4 5.2 1.3 2-.1 3.6-2.1 4.8-3.9.8-1.1 1.8-3.1 2.2-4.4-5.5-2.2-6.1-8.8-.3-11.9Z"
                />
              </svg>
              macOS
              <svg className="i arrow">
                <use href="#ext" />
              </svg>
            </a>
            <a href="/docs/start/linux">
              <svg
                className="system"
                viewBox="0 0 32 32"
                aria-hidden="true"
                fill="currentColor"
              >
                <path d="M16 1c5 0 7 4 7 9 0 6 5 8 5 14-1 3-5 5-12 5S5 27 4 24c0-7 5-8 5-14 0-5 2-9 7-9Z" />
                <ellipse cx="16" cy="20" rx="8" ry="8" fill="var(--paper)" />
                <ellipse cx="13.7" cy="9" rx="2" ry="2.8" fill="var(--paper)" />
                <ellipse cx="18.6" cy="9" rx="2" ry="2.8" fill="var(--paper)" />
                <circle cx="14" cy="9" r="1.1" />
                <circle cx="18.5" cy="9" r="1.1" />
                <path d="m11 12 5-2 5 2-5 3Z" />
                <path d="M4 23c2-5 8 4 8 6s-7 1-10-1l1-3Zm24 0c-2-5-8 4-8 6s7 1 10-1l-1-3Z" />
              </svg>
              Linux
              <svg className="i arrow">
                <use href="#ext" />
              </svg>
            </a>
            <a href="/docs/start/android">
              <svg className="system" viewBox="0 0 32 32" aria-hidden="true">
                <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M9 12 5 5M23 12l4-7" />
                </g>
                <path d="M.5 25a15.5 15.5 0 0 1 31 0z" fill="currentColor" />
                <g fill="var(--paper)">
                  <circle cx="9" cy="18.7" r="1.6" />
                  <circle cx="23" cy="18.7" r="1.6" />
                </g>
              </svg>
              Android
              <svg className="i arrow">
                <use href="#ext" />
              </svg>
            </a>
          </nav>
        </main>
      </div>
      <section id="echo" aria-labelledby="echo-title" className="wrap echo">
        <div className="plugin">
          <h2 id="echo-title">群复读插件</h2>
          <p>监听群消息，原样回复收到的文字。</p>
          <div className="example">
            <div className="exampleHead">
              <span>plugin.ts</span>
              <button
                data-copy="source"
                onClick={() => copy("source")}
                className="copy"
                aria-label="复制插件代码"
              >
                <svg className="i">
                  <use href={copied === "source" ? "#tick" : "#copy"} />
                </svg>
              </button>
            </div>
            <pre tabIndex={0} aria-label="群复读示例代码">
              <code id="source">
                <b>import</b>
                {" { definePlugin } "}
                <b>from</b> <span>{'"kivibot"'}</span>
                {";\n\n"}
                <b>export default</b>
                {" definePlugin({\n  name: "}
                <span>{'"群复读"'}</span>
                {",\n  version: "}
                <span>{'"1.0.0"'}</span>
                {",\n  "}
                <b>async</b>
                {" setup(ctx) {\n    ctx.handle("}
                <span>{'"message.group"'}</span>
                {
                  ", (e) => {\n      e.reply(e.raw_message);\n    });\n  },\n});"
                }
              </code>
            </pre>
          </div>
        </div>
        <Echo />
      </section>
      <footer className="wrap">
        <div>
          <b>KiviBot</b> 2.0.0-rc.1 · 非官方文档
        </div>
        <nav aria-label="其他资源">
          <a href="/docs/guide">新手指南</a>
          <a href="/docs/config">配置</a>
          <a href="/docs/problem">常见问题</a>
          <a href="/docs/more">更多</a>
          <a href="https://dogxi.me" target="_blank" rel="noopener noreferrer">
            Dogxi{" "}
            <svg className="i">
              <use href="#ext" />
            </svg>
          </a>
        </nav>
      </footer>
      <div className="feedback" role="status" aria-live="polite">
        {feedback}
      </div>
    </div>
  );
}
