import React, { useMemo, useState } from "react";
import { ARTICLES } from "./articlesData";

export default function DeadlinesCalendar() {
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    const query = q.trim().toLowerCase();

    return ARTICLES
      .filter((a) => a.deadline)
      .filter((a) => {
        if (!query) return true;
        const text = `${a.title || ""} ${a.employerName || ""} ${a.place || ""}`.toLowerCase();
        return text.includes(query);
      })
      .sort((a, b) => (a.deadline || "").localeCompare(b.deadline || ""));
  }, [q]);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div className="glass" style={{ padding: 14 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <input
            className="input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search job / employer / place..."
            style={{ flex: 1, minWidth: 260 }}
          />
          <div style={{ color: "var(--muted)", fontSize: 13 }}>{items.length} deadline(s)</div>
        </div>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {items.map((a) => (
          <div key={a.id} className="card" style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <div style={{ color: "var(--muted)", fontSize: 12, marginBottom: 6 }}>
                  Deadline:{" "}
                  <span style={{ color: "var(--cream)", fontWeight: 800 }}>{a.deadline}</span>
                </div>
                <div style={{ color: "var(--cream)", fontWeight: 900 }}>{a.title}</div>
                <div style={{ color: "var(--muted)", marginTop: 6 }}>
                  {a.employerName ? `${a.employerName} · ` : ""}
                  {a.place || ""}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                {a.tag && <span className="pill active">{a.tag}</span>}
                {a.type && <span className="pill">{a.type}</span>}
                {a.level && <span className="pill">{a.level}</span>}
                {a.exactPrice != null && (
                  <span className="pill active" style={{ fontWeight: 900 }}>
                    {a.exactPrice} {a.currency || ""}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="glass" style={{ padding: 16, color: "var(--muted)" }}>
            No deadlines found.
          </div>
        )}
      </div>
    </div>
  );
}