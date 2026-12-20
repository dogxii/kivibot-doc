"use client";

import { Fragment, useRef, useState, useEffect } from "react";
import icon from "../../app/icon.png";

export default function Echo() {
  const [messages, setMessages] = useState([
    { id: 0, text: "你好，KiviBot！" },
  ]);
  const [value, setValue] = useState("");
  const next = useRef(1);
  const thread = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (thread.current) thread.current.scrollTop = thread.current.scrollHeight;
  }, [messages]);
  return (
    <div className="try">
      <div
        className="thread"
        ref={thread}
        aria-live="polite"
        role="log"
        aria-label="群复读演示记录"
        tabIndex={0}
      >
        {messages.map(({ id, text }) => (
          <Fragment key={id}>
            <div className="msg mine">
              <span dir="auto">{text}</span>
            </div>
            <div className="msg">
              <img src={icon.src} width={36} height={37} alt="KiviBot" />
              <span dir="auto">{text}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <form
        id="chat"
        onSubmit={(event) => {
          event.preventDefault();
          if (!value.trim()) return;
          const message = { id: next.current++, text: value };
          setMessages((prior) => [...prior.slice(-11), message]);
          setValue("");
          input.current?.focus();
        }}
      >
        <input
          type="text"
          name="message"
          ref={input}
          placeholder="发一句试试"
          aria-label="演示消息"
          maxLength={120}
          autoComplete="off"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button disabled={!value.trim()} aria-label="发送演示消息">
          <svg className="i">
            <path d="m4 19 16-16-7 18-2.5-7.5L3 11l17-8" />
          </svg>
        </button>
      </form>
      <span className="hint">本页模拟，不会发送到 QQ。</span>
    </div>
  );
}
