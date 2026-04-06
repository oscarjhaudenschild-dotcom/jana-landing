"use client";

import { useState, useEffect, useRef } from "react";

type Lang = "de" | "en";

interface Props {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

const labels = {
  de: {
    title: "Jana kennenlernen",
    subtitle: "Wir zeigen Ihnen Jana in 20 Minuten. Kostenlos. Unverbindlich.",
    name: "Ihr Name *",
    praxis: "Praxisname *",
    email: "E-Mail-Adresse *",
    phone: "Telefonnummer",
    message: "Nachricht (optional)",
    submit: "Demo anfragen",
    submitting: "Wird gesendet…",
    successTitle: "Vielen Dank!",
    successBody: "Wir melden uns innerhalb von 24 Stunden. Wir freuen uns, Ihnen Jana zu zeigen.",
    privacy: "Ihre Daten werden gemäss nDSG verarbeitet und nicht weitergegeben.",
    errorRequired: "Pflichtfeld",
    errorEmail: "Bitte gültige E-Mail-Adresse eingeben",
  },
  en: {
    title: "Meet Jana",
    subtitle: "We'll show you Jana in 20 minutes. Free. No commitment.",
    name: "Your name *",
    praxis: "Practice name *",
    email: "Email address *",
    phone: "Phone number",
    message: "Message (optional)",
    submit: "Request a demo",
    submitting: "Sending…",
    successTitle: "Thank you!",
    successBody: "We'll be in touch within 24 hours. We look forward to showing you Jana.",
    privacy: "Your data is processed in accordance with Swiss law (nDSG) and not shared with third parties.",
    errorRequired: "Required",
    errorEmail: "Please enter a valid email address",
  },
};

export default function DemoModal({ open, onClose, lang }: Props) {
  const l = labels[lang];
  const [name, setName] = useState("");
  const [praxis, setPraxis] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    setTimeout(() => firstInputRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  function reset() {
    setName(""); setPraxis(""); setEmail(""); setPhone(""); setMessage("");
    setErrors({}); setStatus("idle");
  }

  function handleClose() { reset(); onClose(); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = l.errorRequired;
    if (!praxis.trim()) newErrors.praxis = l.errorRequired;
    if (!email.trim()) newErrors.email = l.errorRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = l.errorEmail;
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, praxis, email, phone, message, lang }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
    } catch {
      setStatus("idle");
      alert(lang === "de" ? "Senden fehlgeschlagen. Bitte versuche es erneut." : "Send failed. Please try again.");
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
      onClick={handleClose}
    >
      <div
        className="w-full relative"
        style={{ maxWidth: 480, background: "#ffffff", borderRadius: 16, padding: "40px 36px", boxShadow: "0 24px 80px rgba(0,0,0,0.22)", maxHeight: "92vh", overflowY: "auto" }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5"
          style={{ color: "#6B7280", lineHeight: 1 }}
          aria-label="Schließen"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        {status === "success" ? (
          <div className="flex flex-col items-center text-center py-6">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mb-6">
              <circle cx="24" cy="24" r="22" fill="rgba(29,158,117,0.1)" stroke="#1D9E75" strokeWidth="1.5" />
              <path d="M14 24l7 7 13-14" stroke="#1D9E75" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h2 className="font-serif mb-3" style={{ fontSize: "1.5rem", letterSpacing: "-0.015em", color: "#171717" }}>{l.successTitle}</h2>
            <p style={{ fontSize: "15px", lineHeight: 1.7, color: "#6B7280" }}>{l.successBody}</p>
          </div>
        ) : (
          <>
            <h2 className="font-serif mb-2" style={{ fontSize: "1.4rem", letterSpacing: "-0.015em", color: "#171717", paddingRight: 28 }}>{l.title}</h2>
            <p style={{ fontSize: "15px", lineHeight: 1.65, color: "#6B7280", marginBottom: 24 }}>{l.subtitle}</p>

            <form onSubmit={handleSubmit} noValidate>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <Field label={l.name} error={errors.name}>
                  <input ref={firstInputRef} type="text" value={name} onChange={e => setName(e.target.value)} style={inputStyle(!!errors.name)} />
                </Field>
                <Field label={l.praxis} error={errors.praxis}>
                  <input type="text" value={praxis} onChange={e => setPraxis(e.target.value)} style={inputStyle(!!errors.praxis)} />
                </Field>
                <Field label={l.email} error={errors.email}>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle(!!errors.email)} />
                </Field>
                <Field label={l.phone}>
                  <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} style={inputStyle(false)} />
                </Field>
                <Field label={l.message}>
                  <textarea
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    rows={3}
                    style={{ ...inputStyle(false), resize: "none" }}
                  />
                </Field>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                style={{
                  width: "100%", marginTop: 24, padding: "14px", borderRadius: 8, border: "none",
                  background: status === "loading" ? "#6B7280" : "#1D9E75", color: "#fff",
                  fontSize: 16, fontWeight: 600, cursor: status === "loading" ? "not-allowed" : "pointer",
                  fontFamily: "inherit", transition: "background 150ms ease",
                }}
              >
                {status === "loading" ? l.submitting : l.submit}
              </button>
            </form>

            <div className="flex items-start gap-2 mt-4">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginTop: 1, flexShrink: 0 }}>
                <path d="M7 1L1.5 3.2V7c0 3.1 2.2 5.4 5.5 6.3C10.3 12.4 12.5 10.1 12.5 7V3.2L7 1z" stroke="#6B7280" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              <p style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.6 }}>{l.privacy}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#1C1C1E", marginBottom: 4 }}>{label}</label>
      {children}
      {error && <p style={{ fontSize: 12, color: "#DC2626", marginTop: 3 }}>{error}</p>}
    </div>
  );
}

function inputStyle(hasError: boolean): React.CSSProperties {
  return {
    width: "100%", padding: "10px 14px", borderRadius: 8, fontSize: 15, color: "#1C1C1E",
    border: `1.5px solid ${hasError ? "#DC2626" : "#E5E7EB"}`,
    outline: "none", fontFamily: "inherit", boxSizing: "border-box",
    background: "#fff",
  };
}
