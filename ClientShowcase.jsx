import React, { useMemo, useState } from "react";
import { FREELANCERS } from "./freelancersData";

export default function ClientShowcase() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("All");
  const [selected, setSelected] = useState(null);

  const tags = useMemo(() => {
    const s = new Set(["All"]);
    FREELANCERS.forEach((f) => (f.tags || []).forEach((t) => s.add(t)));
    return Array.from(s);
  }, []);

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();

    return FREELANCERS.filter((f) => {
      const matchQ =
        !query ||
        `${f.name} ${f.title} ${f.bio} ${(f.tags || []).join(" ")}`
          .toLowerCase()
          .includes(query);

      const matchTag = tag === "All" || (f.tags || []).includes(tag);
      return matchQ && matchTag;
    });
  }, [q, tag]);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      {/* header */}
      <div className="glass" style={{ padding: 16 }}>
        <h3 style={{ margin: 0, color: "var(--cream)" }}>Freelancers</h3>
        <p style={{ marginTop: 6, color: "var(--muted)" }}>
          Découvrez des profils + projets pour choisir qui va travailler sur votre mission.
        </p>
      </div>

      {/* filter bar */}
      <div className="glass" style={{ padding: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr auto", gap: 10 }}>
          <input
            className="input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, skill, title..."
          />

          <select className="input" value={tag} onChange={(e) => setTag(e.target.value)}>
            {tags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <button className="pill" onClick={() => { setQ(""); setTag("All"); }}>
            Reset
          </button>
        </div>

        <div style={{ marginTop: 10, color: "var(--muted)", fontSize: 13 }}>
          {list.length} freelancer(s) found
        </div>
      </div>

      {/* cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 14 }}>
        {list.map((f) => (
          <article key={f.id} className="card" style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
              <div>
                <h4 style={{ margin: 0, color: "var(--cream)" }}>{f.name}</h4>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>{f.title}</div>
              </div>
              <span className="pill active" style={{ fontWeight: 900 }}>{f.rate}</span>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
              {f.level && <span className="pill">{f.level}</span>}
              {f.place && <span className="pill">{f.place}</span>}
              {(f.tags || []).slice(0, 4).map((t) => (
                <span key={t} className="pill">{t}</span>
              ))}
            </div>

            <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.55 }}>
              {f.bio}
            </p>

            <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button className="pill" onClick={() => setSelected(f)}>
                Details
              </button>
              <button className="btn" onClick={() => alert(`Message ${f.name}`)}>
                Contact
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* details modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.55)",
            display: "grid",
            placeItems: "center",
            padding: 16,
            zIndex: 9999,
          }}
        >
          <div
            className="glass"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(860px, 100%)",
              padding: 18,
              border: "1px solid var(--border)",
              maxHeight: "85vh",
              overflow: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
              <div>
                <h3 style={{ margin: 0, color: "var(--cream)" }}>{selected.name}</h3>
                <div style={{ color: "var(--muted)", marginTop: 6 }}>{selected.title}</div>
                <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {selected.rate && <span className="pill active">{selected.rate}</span>}
                  {selected.level && <span className="pill">{selected.level}</span>}
                  {selected.place && <span className="pill">{selected.place}</span>}
                  {(selected.tags || []).map((t) => (
                    <span key={t} className="pill">{t}</span>
                  ))}
                </div>
              </div>

              <button className="pill" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>

            <div style={{ marginTop: 14, color: "var(--muted)", lineHeight: 1.6 }}>
              <p style={{ marginTop: 0 }}>
                <strong style={{ color: "var(--cream)" }}>Bio:</strong> {selected.bio}
              </p>

              <div>
                <strong style={{ color: "var(--cream)" }}>Works / Portfolio:</strong>
                <div style={{ marginTop: 8, display: "grid", gap: 10 }}>
                  {(selected.works || []).map((w, idx) => (
                    <div key={idx} className="card" style={{ padding: 12 }}>
                      <div style={{ color: "var(--cream)", fontWeight: 900 }}>{w.name}</div>
                      <div style={{ color: "var(--muted)", marginTop: 4 }}>{w.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button className="pill" onClick={() => setSelected(null)}>
                Back
              </button>
              <button className="btn" onClick={() => alert(`Hire ${selected.name}`)}>
                Hire
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}