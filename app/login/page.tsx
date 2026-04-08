"use client";

import { useState, FormEvent } from "react";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? "";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const body = new URLSearchParams({ username, password });
      const res = await fetch(`${BACKEND_URL}/dashboard/login`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        credentials: "include",
        body: body.toString(),
      });

      if (res.ok) {
        window.location.href = `${BACKEND_URL}/dashboard`;
      } else {
        setError(res.status === 401 || res.status === 422
          ? "Ungültige Anmeldedaten."
          : "Ein Fehler ist aufgetreten. Bitte erneut versuchen."
        );
      }
    } catch {
      setError("Verbindungsfehler. Bitte erneut versuchen.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 font-sans"
      style={{ background: "#08070E" }}
    >
      <div
        className="w-full flex flex-col items-center"
        style={{ maxWidth: 420 }}
      >
        {/* Logo */}
        <a href="/" style={{ textDecoration: "none", marginBottom: 40, display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "#00C9A7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontWeight: 700, fontSize: 17 }}>J</span>
          </div>
          <span className="font-serif" style={{ color: "#FFFFFF", fontSize: 22, letterSpacing: "-0.01em" }}>
            jana
          </span>
        </a>

        {/* Card */}
        <div
          className="w-full"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: "40px 36px",
          }}
        >
          {/* Heading */}
          <h1
            className="font-serif"
            style={{ color: "#FFFFFF", fontSize: 28, lineHeight: 1.2, marginBottom: 6, letterSpacing: "-0.01em" }}
          >
            Kundenbereich
          </h1>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, marginBottom: 32 }}>
            Client area — sign in to your dashboard
          </p>

          {/* Error */}
          {error && (
            <div
              style={{
                background: "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.25)",
                borderRadius: 10,
                padding: "10px 14px",
                marginBottom: 20,
                color: "#FCA5A5",
                fontSize: 14,
              }}
            >
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            <div style={{ marginBottom: 16 }}>
              <label
                htmlFor="username"
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.45)",
                  marginBottom: 8,
                }}
              >
                Benutzername
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                required
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10,
                  padding: "12px 14px",
                  color: "#FFFFFF",
                  fontSize: 15,
                  outline: "none",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                  transition: "border-color 0.15s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#00C9A7")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>

            <div style={{ marginBottom: 28 }}>
              <label
                htmlFor="password"
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.45)",
                  marginBottom: 8,
                }}
              >
                Passwort
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10,
                  padding: "12px 14px",
                  color: "#FFFFFF",
                  fontSize: 15,
                  outline: "none",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                  transition: "border-color 0.15s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#00C9A7")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "13px 20px",
                background: loading ? "rgba(0,201,167,0.6)" : "#00C9A7",
                color: "#08070E",
                border: "none",
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "inherit",
                letterSpacing: "0.01em",
                transition: "background 0.15s, transform 0.1s",
              }}
              onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = "#00b396"; }}
              onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = "#00C9A7"; }}
            >
              {loading ? "…" : "Anmelden"}
            </button>
          </form>
        </div>

        {/* Back link */}
        <a
          href="/"
          style={{
            marginTop: 24,
            fontSize: 13,
            color: "rgba(255,255,255,0.35)",
            textDecoration: "none",
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
        >
          ← Zurück zur Startseite
        </a>
      </div>
    </main>
  );
}
