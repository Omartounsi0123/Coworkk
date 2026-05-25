import React, { useMemo } from "react";
export default function ExploreFilters({ spaces, filters, setFilters }) {
  // Build unique dropdown options from the spaces list
  const cities = useMemo(
    () => ["All", ...Array.from(new Set(spaces.map(s => s.city).filter(Boolean)))],
    [spaces]
  );

  const types = useMemo(
    () => ["All", ...Array.from(new Set(spaces.map(s => s.type).filter(Boolean)))],
    [spaces]
  );

  // Helper to update only one part of the filters object
  const update = (patch) => setFilters((prev) => ({ ...prev, ...patch }));

  return (
    <div
      style={{
        padding: 14,
        border: "1px solid var(--border)",
        borderRadius: 14,
        background: "var(--bg-card)",
        display: "grid",
        gap: 10
      }}
    >
      {/* Row 1: Search + dropdown filters */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr .8fr .8fr .8fr", gap: 10 }}>
        <input
          value={filters.q}
          onChange={(e) => update({ q: e.target.value })}
          placeholder="Search name, city, type…"
          style={{ padding: 10, borderRadius: 10 }}
        />

        <select
          value={filters.city}
          onChange={(e) => update({ city: e.target.value })}
          style={{ padding: 10, borderRadius: 10 }}
        >
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          value={filters.type}
          onChange={(e) => update({ type: e.target.value })}
          style={{ padding: 10, borderRadius: 10 }}
        >
          {types.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>

        <select
          value={filters.status}
          onChange={(e) => update({ status: e.target.value })}
          style={{ padding: 10, borderRadius: 10 }}
        >
          <option value="All">All</option>
          <option value="Disponible">Disponible</option>
          <option value="Complet">Complet</option>
        </select>
      </div>

      {/* Row 2: Price slider + sort + reset */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, alignItems: "center" }}>
        <div style={{ display: "grid", gap: 6 }}>
          <div style={{ color: "var(--muted)", fontSize: 12 }}>Max price (DT/jour)</div>
          <input
            type="range"
            min={0}
            max={200}
            step={5}
            value={filters.maxPrice}
            onChange={(e) => update({ maxPrice: Number(e.target.value) })}
          />
          <div style={{ color: "var(--cream)", fontWeight: 800 }}>{filters.maxPrice} DT</div>
        </div>

        <select
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
          style={{ padding: 10, borderRadius: 10 }}
        >
          <option value="recommended">Recommended</option>
          <option value="price_asc">Price: low → high</option>
          <option value="price_desc">Price: high → low</option>
          <option value="name_asc">Name: A → Z</option>
        </select>

        <button
          onClick={() => setFilters({ q: "", city: "All", type: "All", status: "All", maxPrice: 200, sort: "recommended" })}
          style={{
            padding: 10,
            borderRadius: 12,
            cursor: "pointer",
            border: "1px solid var(--border)",
            background: "transparent",
            color: "var(--cream)",
            fontWeight: 800
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}