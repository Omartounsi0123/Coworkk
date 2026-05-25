import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import Chat from "./chat";
import Bookings from "./Bookings.jsx";
import ExploreFilters from "./ExploreFilters.jsx";
import Login from "./Login";
import Articles from "./Articles";
import ClientShowcase from "./ClientShowcase";
import DeadlinesCalendar from "./DeadlinesCalendar";
import { api, getUser, logout } from "./api";
import "./index.css";

const App = () => {
  // Auth
  const [user, setUser] = useState(() => getUser()); // null or {id,email,role}
  const role = user?.role; // "client" | "worker"

  // Navigation
  const [activeTab, setActiveTab] = useState("jobs");

  //Data
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);

  //  Filters for coworking spaces (used in Calendar -> Coworking section)
  const [filters, setFilters] = useState({
    q: "",
    city: "All",
    type: "All",
    status: "All",
    maxPrice: 200,
    sort: "recommended",
  });

  // If not logged in, show Login page
  if (!user) {
    return <Login onSuccess={(u) => setUser(u)} />;
  }

  // Block restricted tabs for client accounts
  useEffect(() => {
    if (role === "client" && ["worker", "employer", "expert"].includes(activeTab)) {
      setActiveTab("jobs");
    }
  }, [role, activeTab]);

  //Fetch spaces from PHP
  useEffect(() => {
    setLoading(true);

    api("spaces")
      .then((data) => {
        setSpaces(data.spaces || []);
      })
      .catch((error) => {
        console.error("Erreur de connexion API:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  //Derived list: filtered + sorted spaces
  const filteredSpaces = useMemo(() => {
    const q = filters.q.trim().toLowerCase();

    let list = spaces.filter((s) => {
      const priceNum = Number(s.price) || 0;

      const matchQ =
        !q ||
        (s.name || "").toLowerCase().includes(q) ||
        (s.city || "").toLowerCase().includes(q) ||
        (s.type || "").toLowerCase().includes(q);

      const matchCity = filters.city === "All" || s.city === filters.city;
      const matchType = filters.type === "All" || s.type === filters.type;
      const matchStatus = filters.status === "All" || s.status === filters.status;
      const matchPrice = priceNum <= filters.maxPrice;

      return matchQ && matchCity && matchType && matchStatus && matchPrice;
    });

    switch (filters.sort) {
      case "price_asc":
        list = [...list].sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
        break;
      case "price_desc":
        list = [...list].sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
        break;
      case "name_asc":
        list = [...list].sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
      default:
        break;
    }

    return list;
  }, [spaces, filters]);

  const onLogout = () => {
    logout();
    setUser(null);
    setActiveTab("jobs");
  };

  const title =
    (activeTab === "jobs" && "Jobs") ||
    (activeTab === "client" && "Client") ||
    (activeTab === "employer" && "Employer") ||
    (activeTab === "worker" && "Worker") ||
    (activeTab === "expert" && "Expert Zone") ||
    (activeTab === "chat" && "Chat") ||
    (activeTab === "calendar" && "Calendrier") ||
    "Dashboard";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-main)" }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={role} />

      <main className="custom-scrollbar" style={{ flex: 1, padding: "40px 60px", overflowY: "auto" }}>
        <header
          style={{
            marginBottom: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "32px", color: "var(--cream)" }}>
            {title}
          </h1>

          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <span className="pill active">{role === "worker" ? "Pro" : "Client"}</span>
            <span style={{ color: "var(--muted)", fontSize: 13 }}>{user.email}</span>
            <button className="pill" onClick={onLogout}>
              Logout
            </button>
          </div>
        </header>

        {/* ---------------- JOBS TAB ---------------- */}
        {activeTab === "jobs" && <Articles />}

        {/* ---------------- CLIENT TAB (Freelancers showcase) ---------------- */}
        {activeTab === "client" && <ClientShowcase />}

        {/* ---------------- EMPLOYER TAB ---------------- */}
        {activeTab === "employer" &&
          (role === "worker" ? (
            <div className="glass" style={{ padding: 16 }}>
              <h3 style={{ margin: 0, color: "var(--cream)" }}>Employer</h3>
              <p style={{ color: "var(--muted)" }}>Zone employeur: poster des jobs, gérer les candidatures, etc.</p>
            </div>
          ) : (
            <div className="glass" style={{ padding: 16 }}>
              <h3 style={{ margin: 0, color: "var(--cream)" }}>Accès refusé</h3>
              <p style={{ color: "var(--muted)" }}>Connecte-toi avec un compte Pro pour accéder à Employer.</p>
            </div>
          ))}

        {/* ---------------- WORKER TAB ---------------- */}
        {activeTab === "worker" &&
          (role === "worker" ? (
            <div style={{ display: "grid", gap: "16px" }}>
              <div className="glass" style={{ padding: "16px" }}>
                <h3 style={{ margin: 0, color: "var(--cream)" }}>Worker</h3>
                <p style={{ color: "var(--muted)" }}>Espace worker: profil, missions, disponibilités, etc.</p>
              </div>
              <Chat role="worker" />
            </div>
          ) : (
            <div className="glass" style={{ padding: 16 }}>
              <h3 style={{ margin: 0, color: "var(--cream)" }}>Accès refusé</h3>
              <p style={{ color: "var(--muted)" }}>
                Tu es connecté en Client. Connecte-toi avec un compte Pro pour accéder à Worker.
              </p>
            </div>
          ))}

        {/* ---------------- EXPERT TAB ---------------- */}
        {activeTab === "expert" &&
          (role === "worker" ? (
            <div className="glass" style={{ padding: 16 }}>
              <h3 style={{ margin: 0, color: "var(--cream)" }}>Expert Zone</h3>
              <p style={{ color: "var(--muted)" }}>Contenu premium / conseils / mentoring (à construire).</p>
            </div>
          ) : (
            <div className="glass" style={{ padding: 16 }}>
              <h3 style={{ margin: 0, color: "var(--cream)" }}>Accès refusé</h3>
              <p style={{ color: "var(--muted)" }}>Connecte-toi en Pro pour accéder à Expert Zone.</p>
            </div>
          ))}

        {/* ---------------- CHAT TAB ---------------- */}
        {activeTab === "chat" && <Chat role={role} />}

        {/* ---------------- CALENDAR TAB (2 sections) ---------------- */}
        {activeTab === "calendar" && (
          <div style={{ display: "grid", gap: 28 }}>
            {/* Calendar 1: Deadlines */}
            <div style={{ display: "grid", gap: 12 }}>
              <div className="glass" style={{ padding: 16 }}>
                <h3 style={{ margin: 0, color: "var(--cream)" }}>Deadlines (Jobs)</h3>
                <p style={{ marginTop: 6, color: "var(--muted)" }}>
                  Deadlines des missions pour le worker/dev.
                </p>
              </div>
              <DeadlinesCalendar />
            </div>

            {/* separator / margin */}
            <div style={{ height: 1, background: "var(--border)", opacity: 0.8 }} />

            {/* Calendar 2: Coworking */}
            <div style={{ display: "grid", gap: 12 }}>
              <div className="glass" style={{ padding: 16 }}>
                <h3 style={{ margin: 0, color: "var(--cream)" }}>Coworking (Spaces + Bookings)</h3>
                <p style={{ marginTop: 6, color: "var(--muted)" }}>
                  Filtre les espaces et gère les réservations.
                </p>
              </div>

              {loading ? (
                <p>Chargement des espaces depuis PHP...</p>
              ) : (
                <>
                  <ExploreFilters spaces={spaces} filters={filters} setFilters={setFilters} />
                  <div style={{ height: 14 }} />

                  <div style={{ color: "var(--muted)", marginBottom: 12 }}>
                    {filteredSpaces.length} espace(s) trouvé(s)
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                      gap: "30px",
                    }}
                  >
                    {filteredSpaces.map((space) => (
                      <div key={space.id} className="card" style={{ padding: "24px", transition: "0.3s" }}>
                        <div style={{ color: "#d97706", fontSize: "12px", fontWeight: "bold", marginBottom: "10px" }}>
                          ● {space.status?.toUpperCase() || "DISPONIBLE"}
                        </div>

                        <h3 style={{ margin: "0 0 8px 0", fontFamily: "var(--font-serif)", color: "var(--cream)" }}>
                          {space.name}
                        </h3>

                        <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "20px" }}>
                          {space.city || "Tunis"} · {space.type || "Coworking"}
                        </p>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: "18px", fontWeight: "bold", color: "var(--cream)" }}>
                            {space.price} /jour
                          </span>

                          <button className="btn" onClick={() => alert(`Book: ${space.name}`)}>
                            Réserver
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <Bookings role={role} spaces={spaces} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;