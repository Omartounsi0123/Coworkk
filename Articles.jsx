import React, { useMemo, useState } from "react";
import { ARTICLES } from "./articlesData";

function formatPrice(job) {
  if (job?.exactPrice == null) return "";
  const cur = job.currency || "";
  if (typeof job.exactPrice === "number") return `${job.exactPrice} ${cur}`.trim();
  return `${job.exactPrice} ${cur}`.trim();
}

function parseBudgetRange(range) {
  // expects like "250–400 DT" or "250-400 DT"
  if (!range) return { min: null, max: null, currency: "" };
  const currency = (range.match(/[A-Za-z]+|DT|\$/g)?.slice(-1)?.[0] ?? "").trim();
  const nums = range.replace(",", ".").match(/(\d+(\.\d+)?)/g);
  if (!nums || nums.length === 0) return { min: null, max: null, currency };
  const min = Number(nums[0]);
  const max = nums.length > 1 ? Number(nums[1]) : min;
  return { min: Number.isFinite(min) ? min : null, max: Number.isFinite(max) ? max : null, currency };
}

export default function Articles() {
  const [selected, setSelected] = useState(null);

  // Filters (like client ExploreFilters but for jobs)
  const [filters, setFilters] = useState({
    q: "",
    tag: "All",
    place: "All",
    type: "All",
    level: "All",
    maxPrice: 1000, // DT (used for exactPrice or max range)
    sort: "recent", // recent | price_asc | price_desc
  });

  const options = useMemo(() => {
    const uniq = (arr) => Array.from(new Set(arr.filter(Boolean)));
    return {
      tags: ["All", ...uniq(ARTICLES.map((a) => a.tag))],
      places: ["All", ...uniq(ARTICLES.map((a) => a.place))],
      types: ["All", ...uniq(ARTICLES.map((a) => a.type))],
      levels: ["All", ...uniq(ARTICLES.map((a) => a.level))],
    };
  }, []);

  const filteredJobs = useMemo(() => {
    const q = filters.q.trim().toLowerCase();

    let list = ARTICLES.filter((a) => {
      const text = `${a.title || ""} ${a.excerpt || ""} ${a.details || ""} ${a.employerName || ""}`.toLowerCase();
      const matchQ = !q || text.includes(q);

      const matchTag = filters.tag === "All" || a.tag === filters.tag;
      const matchPlace = filters.place === "All" || a.place === filters.place;
      const matchType = filters.type === "All" || a.type === filters.type;
      const matchLevel = filters.level === "All" || a.level === filters.level;

      // price filter:
      // - if exactPrice exists => compare exactPrice <= maxPrice
      // - else if budgetRange exists => compare range.min <= maxPrice (or range.max <= maxPrice if you prefer)
      let priceOk = true;
      if (filters.maxPrice != null) {
        if (a.exactPrice != null) {
          priceOk = Number(a.exactPrice) <= Number(filters.maxPrice);
        } else if (a.budgetRange) {
          const r = parseBudgetRange(a.budgetRange);
          // using max of range; you can change to r.min if you want
          const value = r.max ?? r.min;
          priceOk = value == null ? true : value <= Number(filters.maxPrice);
        }
      }

      return matchQ && matchTag && matchPlace && matchType && matchLevel && priceOk;
    });

    // Sorting
    switch (filters.sort) {
      case "price_asc":
        list = [...list].sort((a, b) => {
          const pa = a.exactPrice ?? parseBudgetRange(a.budgetRange).max ?? 0;
          const pb = b.exactPrice ?? parseBudgetRange(b.budgetRange).max ?? 0;
          return Number(pa) - Number(pb);
        });
        break;
      case "price_desc":
        list = [...list].sort((a, b) => {
          const pa = a.exactPrice ?? parseBudgetRange(a.budgetRange).max ?? 0;
          const pb = b.exactPrice ?? parseBudgetRange(b.budgetRange).max ?? 0;
          return Number(pb) - Number(pa);
        });
        break;
      case "recent":
      default:
        // recent by date string (YYYY-MM-DD) descending
        list = [...list].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
        break;
    }

    return list;
  }, [filters]);

  return (
    <div style={{ display: "grid", gap: 14 }}>
      {/* Header */}
      <div className="glass" style={{ padding: 16 }}>
        <h3 style={{ margin: 0, color: "var(--cream)" }}>Freelance Jobs</h3>
        <p style={{ marginTop: 6, color: "var(--muted)" }}>
          Filtre par tech, lieu, niveau, type et budget.
        </p>
      </div>

      {/* Filter bar */}
      <div className="glass" style={{ padding: 14 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 1fr 1fr 1fr 1fr 1fr 1fr",
            gap: 10,
            alignItems: "end",
          }}
        >
          {/* Search */}
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Search</span>
            <input
              className="input"
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              placeholder="React, PHP, API, employer..."
            />
          </label>

          {/* Tag */}
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Tag</span>
            <select
              className="input"
              value={filters.tag}
              onChange={(e) => setFilters((f) => ({ ...f, tag: e.target.value }))}
            >
              {options.tags.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          {/* Place */}
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Place</span>
            <select
              className="input"
              value={filters.place}
              onChange={(e) => setFilters((f) => ({ ...f, place: e.target.value }))}
            >
              {options.places.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>

          {/* Type */}
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Type</span>
            <select
              className="input"
              value={filters.type}
              onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}
            >
              {options.types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          {/* Level */}
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Level</span>
            <select
              className="input"
              value={filters.level}
              onChange={(e) => setFilters((f) => ({ ...f, level: e.target.value }))}
            >
              {options.levels.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>

          {/* Max price */}
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Max (DT)</span>
            <input
              className="input"
              type="number"
              min={0}
              value={filters.maxPrice}
              onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value || 0) }))}
            />
          </label>

          {/* Sort */}
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Sort</span>
            <select
              className="input"
              value={filters.sort}
              onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
            >
              <option value="recent">Most recent</option>
              <option value="price_asc">Price ↑</option>
              <option value="price_desc">Price ↓</option>
            </select>
          </label>
        </div>

        <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          <div style={{ color: "var(--muted)", fontSize: 13 }}>
            {filteredJobs.length} job(s) found
          </div>

          <button
            className="pill"
            type="button"
            onClick={() =>
              setFilters({
                q: "",
                tag: "All",
                place: "All",
                type: "All",
                level: "All",
                maxPrice: 1000,
                sort: "recent",
              })
            }
          >
            Reset
          </button>
        </div>
      </div>

      {/* Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 14 }}>
        {filteredJobs.map((a) => (
          <article key={a.id} className="card" style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <span className="pill active">{a.tag}</span>

                {(a.exactPrice != null || a.budgetRange) && (
                  <span
                    className="pill active"
                    style={{
                      background: "rgba(232,160,32,.16)",
                      borderColor: "rgba(232,160,32,.45)",
                      color: "var(--cream)",
                      fontWeight: 900,
                    }}
                  >
                    {a.exactPrice != null ? formatPrice(a) : a.budgetRange}
                  </span>
                )}
              </div>

              <span style={{ color: "var(--muted)", fontSize: 12 }}>{a.duration || ""}</span>
            </div>

            <h4 style={{ margin: "0 0 8px 0", color: "var(--cream)", lineHeight: 1.2 }}>{a.title}</h4>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
              {a.employerName && <span className="pill">{a.employerName}</span>}
              {a.place && <span className="pill">{a.place}</span>}
              {a.type && <span className="pill">{a.type}</span>}
              {a.level && <span className="pill">{a.level}</span>}
              {a.deadline && <span className="pill">Deadline: {a.deadline}</span>}
            </div>

            <p style={{ margin: 0, color: "var(--muted)", fontSize: 13, lineHeight: 1.55 }}>{a.excerpt}</p>

            <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button className="pill" type="button" onClick={() => setSelected(a)}>
                Details
              </button>
              <button className="btn" type="button" onClick={() => alert(`Apply to: ${a.title}`)} style={{ padding: "8px 12px" }}>
                Apply
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Details modal */}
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
                <h3 style={{ margin: 0, color: "var(--cream)" }}>{selected.title}</h3>
                <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {selected.tag && <span className="pill active">{selected.tag}</span>}
                  {selected.employerName && <span className="pill">{selected.employerName}</span>}
                  {selected.place && <span className="pill">{selected.place}</span>}
                  {selected.type && <span className="pill">{selected.type}</span>}
                  {selected.level && <span className="pill">{selected.level}</span>}
                  {selected.date && <span className="pill">Posted: {selected.date}</span>}
                  {selected.deadline && <span className="pill">Deadline: {selected.deadline}</span>}
                </div>
              </div>

              <button className="pill" type="button" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>

            <div style={{ marginTop: 14, display: "grid", gap: 10, color: "var(--muted)", lineHeight: 1.6 }}>
              {(selected.exactPrice != null || selected.budgetRange) && (
                <div>
                  <strong style={{ color: "var(--cream)" }}>Price:</strong>{" "}
                  {selected.exactPrice != null ? formatPrice(selected) : selected.budgetRange}
                </div>
              )}

              {selected.duration && (
                <div>
                  <strong style={{ color: "var(--cream)" }}>Duration:</strong> {selected.duration}
                </div>
              )}

              <div>
                <strong style={{ color: "var(--cream)" }}>Description:</strong>
                <div style={{ marginTop: 6, whiteSpace: "pre-line" }}>
                  {selected.details || selected.excerpt || "No details provided."}
                </div>
              </div>

              {selected.skills && (
                <div>
                  <strong style={{ color: "var(--cream)" }}>Skills:</strong>{" "}
                  {Array.isArray(selected.skills) ? selected.skills.join(", ") : selected.skills}
                </div>
              )}
            </div>

            <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button className="pill" type="button" onClick={() => setSelected(null)}>
                Back
              </button>
              <button className="btn" type="button" onClick={() => alert(`Apply to: ${selected.title}`)}>
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}