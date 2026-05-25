import React, { useState } from "react";
import { api, setToken, setUser } from "./api";

export default function Login({ onSuccess }) {
  const [role, setRole] = useState("client"); // "client" | "worker"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Set true to login without backend
  const MOCK_LOGIN = true;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let data;

      if (MOCK_LOGIN) {
        // Separate demo accounts
        const okClient =
          role === "client" && email.trim() === "client@demo.com" && password === "1234";
        const okWorker =
          role === "worker" && email.trim() === "pro@demo.com" && password === "1234";

        if (!okClient && !okWorker) {
          throw new Error(
            "Invalid credentials. Try client@demo.com/1234 or pro@demo.com/1234"
          );
        }

        data = {
          token: `mock-token-${role}`,
          user: {
            id: okClient ? "u_client" : "u_worker",
            role,
            email: email.trim(),
          },
        };
      } else {
        // Real backend login
        data = await api("login", {
          method: "POST",
          body: { email, password, role },
        });
      }

      if (!data?.token) throw new Error("Token not returned from API.");

      setToken(data.token);
      setUser(data.user);

      onSuccess?.(data.user);
    } catch (err) {
      setError(err?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 18,
      }}
    >
      <div className="glass" style={{ width: "min(980px, 100%)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr" }}>
          {/* Left brand panel */}
          <div style={{ padding: 28 }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: 30, color: "var(--amber)" }}>
              CoWork<span style={{ color: "var(--cream)" }}>Hub</span>
            </div>

            <p className="sub" style={{ marginTop: 10, maxWidth: 380 }}>
              Connecte-toi pour gérer tes réservations, discuter avec les espaces, et suivre ton activité.
            </p>

            <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
              <div className="card" style={{ padding: 14 }}>
                <div style={{ fontWeight: 900 }}>Client</div>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>
                  Explorer, réserver, discuter.
                </div>
              </div>
              <div className="card" style={{ padding: 14 }}>
                <div style={{ fontWeight: 900 }}>Pro</div>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>
                  Gérer espace, messages, demandes.
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14, color: "var(--muted)", fontSize: 12 }}>
              Demo:
              <br /> Client: <span style={{ color: "var(--cream)" }}>client@demo.com</span> / 1234
              <br /> Pro: <span style={{ color: "var(--cream)" }}>pro@demo.com</span> / 1234
            </div>
          </div>

          {/* Right form panel */}
          <div style={{ padding: 28, borderLeft: "1px solid var(--border)" }}>
            <h2 className="h1" style={{ fontSize: 34, marginBottom: 4 }}>
              Connexion
            </h2>
            <p className="sub">Accède à ton dashboard en 1 minute.</p>

            {/* role toggle */}
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button
                type="button"
                className={`pill ${role === "client" ? "active" : ""}`}
                onClick={() => setRole("client")}
              >
                Client
              </button>
              <button
                type="button"
                className={`pill ${role === "worker" ? "active" : ""}`}
                onClick={() => setRole("worker")}
              >
                Pro
              </button>
            </div>

            <form onSubmit={submit} style={{ marginTop: 16, display: "grid", gap: 12 }}>
              <label style={{ display: "grid", gap: 6 }}>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>Email</span>
                <input
                  className="input"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                />
              </label>

              <label style={{ display: "grid", gap: 6 }}>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>Mot de passe</span>
                <input
                  className="input"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </label>

              {error && (
                <div style={{ color: "#ff6b6b", fontSize: 13, marginTop: 2 }}>
                  {error}
                </div>
              )}

              <button
                className="btn"
                type="submit"
                disabled={loading}
                style={{ fontWeight: 900, marginTop: 6 }}
              >
                {loading ? "Connexion..." : "Se connecter"}
              </button>
            </form>

            <div style={{ marginTop: 14, color: "var(--muted)", fontSize: 12 }}>
              Astuce: en dev, tu peux faire un login “mock” si l’API n’est pas prête.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}