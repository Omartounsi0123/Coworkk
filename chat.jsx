import React, { useEffect, useMemo, useRef, useState } from "react";
import { listThreads, listMessages, sendMessage } from "./storage";

export default function Chat({ role }) {
  const threads = useMemo(() => listThreads(), []);
  const [activeThreadId, setActiveThreadId] = useState(threads[0]?.id || "t1");
  const [text, setText] = useState("");
  const [refresh, setRefresh] = useState(0);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!activeThreadId && threads[0]?.id) setActiveThreadId(threads[0].id);
  }, [activeThreadId, threads]);

  const messages = useMemo(
    () => listMessages(activeThreadId),
    [activeThreadId, refresh]
  );

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeThreadId]);

  const onSend = () => {
    const t = text.trim();
    if (!t) return;
    sendMessage(activeThreadId, role === "worker" ? "worker" : "client", t);
    setText("");
    setRefresh((x) => x + 1);
  };

  const activeThread = threads.find((t) => t.id === activeThreadId);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 16 }}>
      {/* Threads */}
      <div className="glass" style={{ padding: 14, minHeight: 520 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ fontWeight: 900, color: "var(--cream)" }}>Conversations</div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>{threads.length}</div>
        </div>

        <div className="custom-scrollbar" style={{ overflowY: "auto", maxHeight: "calc(100vh - 260px)", paddingRight: 6 }}>
          {threads.map((t) => {
            const active = t.id === activeThreadId;
            return (
              <button
                key={t.id}
                onClick={() => setActiveThreadId(t.id)}
                className="card"
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: 12,
                  marginBottom: 10,
                  cursor: "pointer",
                  background: active ? "rgba(232,160,32,.12)" : "var(--bg-card)",
                  borderColor: active ? "rgba(232,160,32,.35)" : "var(--border)",
                  transition: "transform .12s ease, border-color .12s ease, background .12s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ fontWeight: 900, color: "var(--cream)" }}>{t.title}</div>
                  {active && (
                    <span style={{ fontSize: 11, color: "var(--amber)" }}>Active</span>
                  )}
                </div>

                <div
                  style={{
                    color: "var(--muted)",
                    fontSize: 13,
                    marginTop: 6,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {t.last}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat */}
      <div className="glass" style={{ padding: 14, display: "flex", flexDirection: "column", minHeight: 520 }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ display: "grid", lineHeight: 1.1 }}>
            <div style={{ fontWeight: 900 }}>
              {activeThread?.title || "Conversation"}
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              {role === "worker" ? "Mode Pro" : "Mode Client"}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <span className="pill active">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div
          className="custom-scrollbar"
          style={{
            flex: 1,
            overflowY: "auto",
            padding: 8,
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            background: "rgba(0,0,0,.18)",
          }}
        >
          {messages.map((m) => {
            const fromWorker = m.from === "worker";
            return (
              <div
                key={m.id}
                style={{
                  display: "flex",
                  justifyContent: fromWorker ? "flex-start" : "flex-end",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    maxWidth: "72%",
                    padding: "10px 12px",
                    borderRadius: 16,
                    background: fromWorker
                      ? "rgba(255,255,255,.06)"
                      : "rgba(232,160,32,.16)",
                    border: "1px solid rgba(245,240,232,.10)",
                    color: "var(--cream)",
                    boxShadow: "0 10px 22px rgba(0,0,0,.25)",
                  }}
                >
                  <div style={{ fontSize: 14, lineHeight: 1.35 }}>{m.text}</div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--muted)",
                      marginTop: 6,
                      textAlign: "right",
                    }}
                  >
                    {m.time}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Composer */}
        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          <input
            className="input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Écrire un message..."
            onKeyDown={(e) => {
              if (e.key === "Enter") onSend();
            }}
          />
          <button className="btn" onClick={onSend} style={{ minWidth: 100, fontWeight: 900 }}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}