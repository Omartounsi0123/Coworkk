import React from "react";

export default function Sidebar({ activeTab, setActiveTab, role }) {
  const items = [
    { id: "jobs", label: "Jobs" },
    { id: "client", label: "Client" },
    { id: "employer", label: "Employer", proOnly: true },
    { id: "worker", label: "Worker", proOnly: true },
    { id: "expert", label: "Expert Zone", proOnly: true },
    { id: "chat", label: "Chat" },
    { id: "calendar", label: "Calendrier" },
  ];

  return (
    <aside
      className="custom-scrollbar"
      style={{
        width: 280,
        padding: 18,
        borderRight: "1px solid var(--border)",
        background: "var(--bg-main)",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
      }}
    >
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: "var(--font-serif)", fontSize: 26, color: "var(--amber)" }}>
          CoWork<span style={{ color: "var(--cream)" }}>Hub</span>
        </div>
        <div style={{ color: "var(--muted)", fontSize: 12, marginTop: 6 }}>
          Freelance / Cowork platform
        </div>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {items.map((it) => {
          const isActive = activeTab === it.id;
          const isLocked = it.proOnly && role !== "worker"; // only Pro can open

          return (
            <button
              key={it.id}
              onClick={() => {
                if (!isLocked) setActiveTab(it.id);
              }}
              title={isLocked ? "Pro only" : ""}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "12px 14px",
                borderRadius: 12,
                border: "1px solid var(--border)",
                background: isActive ? "rgba(232,160,32,.18)" : "transparent",
                color: isLocked ? "rgba(255,255,255,.35)" : isActive ? "var(--cream)" : "var(--muted)",
                cursor: isLocked ? "not-allowed" : "pointer",
                fontWeight: 800,
                opacity: isLocked ? 0.65 : 1,
              }}
            >
              {it.label} {isLocked ? " (Pro)" : ""}
            </button>
          );
        })}
      </div>
    </aside>
  );
}