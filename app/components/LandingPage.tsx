"use client";

import { useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DemoModal from "./DemoModal";
import {
  Phone, GitBranch, MessageSquare,
  RefreshCw, Clock, CalendarCheck, AlertTriangle, Shield, Bell,
  ListOrdered, LayoutDashboard, Server, ShieldOff, FileCheck,
  Calendar, Settings, Zap, PhoneIncoming,
  Menu, X as XIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Copy                                                                */
/* ------------------------------------------------------------------ */

const copy = {
  en: {
    nav: { howItWorks: "How it works", features: "Functions", pricing: "Pricing", faq: "FAQ", demo: "Request a demo" },
    hero: {
      headline: "Your phone is ringing.\nNo one picks up.",
      subtext: "Jana answers every call, books appointments and relieves your reception — around the clock.",
      cta1: "Request a demo",
      cta2: "How Jana works ↓",
      trust: "Setup in 24h · No annual commitment · Data protection under Swiss law",
    },
    kernfunktionen: {
      pill: "What Jana handles",
      heading: "Jana solves three problems at once.",
      subtext: "Everything that holds up your reception — handled automatically.",
      cards: [
        {
          title: "Never miss a call again",
          desc: "Jana answers every call — 24 hours a day, 7 days a week, including holidays. Your reception never has to choose between a patient and the phone.",
          link: "See how it works →",
          scrollTo: "how-it-works",
        },
        {
          title: "Smart routing",
          desc: "Simple questions like opening hours, prices, or insurance queries Jana answers itself. Complex requests are routed directly to your team.",
          link: "See the functions →",
          scrollTo: "functions",
        },
        {
          title: "Patients text instead of calling",
          desc: "After every call, the patient receives an SMS with a personal link. Rebook, cancel, ask questions — all without calling back.",
          link: "Learn more →",
          scrollTo: "functions",
        },
      ],
    },
    problems: {
      pill: "The problem",
      heading: "Sound familiar?",
      cards: [
        {
          title: "Your phone rings unanswered",
          desc: "While you're treating patients, the phone rings — and no one picks up. Every unanswered call is a patient who goes to a competitor.",
        },
        {
          title: "The same questions. Every single day.",
          desc: "Opening hours, directions, prices, insurance questions — 4 in 5 calls are routine. Your team answers them daily while patients wait.",
        },
        {
          title: "Patients want flexibility. Your reception can't always deliver.",
          desc: "Anyone who wants to rebook or cancel outside opening hours reaches an answering machine — and books with the next dentist.",
        },
      ],
    },
    solution: {
      pill: "The solution",
      heading: "Your digital receptionist",
      subtext: "Jana answers every call — books appointments, answers questions, triages emergencies, and handles insurance. Automatically. Around the clock.",
      points: [
        { title: "Answers in under 2 seconds, 24 hours a day", desc: "No queue, no missed calls." },
        { title: "Books directly into your existing calendar", desc: "Direct sync, no double bookings." },
        { title: "Instantly escalates emergencies to your on-call dentist", desc: "Immediate routing for real emergencies." },
      ],
      integrations: "Compatible with",
      dashboard: {
        title: "jana — Today, 5 calls handled",
        stats: ["5", "100%", "3"],
        statLabels: ["Calls today", "Answered", "Booked"],
        calls: [
          { status: "booked", label: "Appointment booked", name: "Ms. Müller", time: "09:32" },
          { status: "answered", label: "Question answered", name: "Mr. Schulz", time: "09:18" },
          { status: "rebooked", label: "Rebooked", name: "Ms. Bauer", time: "08:55" },
          { status: "emergency", label: "Emergency routed", name: "Mr. Weber", time: "08:41" },
          { status: "booked", label: "Appointment booked", name: "Ms. Fischer", time: "08:30" },
        ],
      },
    },
    stats: {
      pill: "The numbers",
      heading: "What unanswered calls cost.",
      subtext: "Industry data for Swiss dental practices.",
      items: [
        { num: "62%", label: "Calls missed", desc: "Dental practices miss more than half of all incoming calls on average" },
        { num: "CHF 180", label: "Avg. per new patient", desc: "Average revenue from a first appointment in German-speaking Switzerland" },
        { num: "45 min.", label: "Saved daily", desc: "Time reclaimed through automatic appointment booking and routine questions" },
        { num: "<2 sec.", label: "Jana's response time", desc: "Jana answers before the patient hangs up or switches to a competitor" },
      ],
    },
    callFlow: {
      pill: "A call with Jana",
      heading: "One call. Fully handled.",
      steps: [
        { num: "1", title: "Patient calls", desc: "Jana picks up in under 2 seconds — day or night, no queue." },
        { num: "2", title: "Understands the request", desc: "Appointment, question, or emergency — Jana handles each differently." },
        { num: "3", title: "Acts immediately", desc: "Books into your calendar, answers, or routes to your on-call dentist." },
        { num: "4", title: "Patient confirmed", desc: "Patient gets an SMS with a personal link. You see everything in the dashboard." },
      ],
    },
    setup: {
      pill: "How it works",
      heading: "Live in 3 steps.",
      steps: [
        { num: "1", title: "Book a demo", desc: "Choose a time — the call takes 30 minutes. We answer every question." },
        { num: "2", title: "Jana is configured", desc: "We set up Jana for your practice. No technical knowledge needed." },
        { num: "3", title: "Jana goes live", desc: "From this moment, Jana answers every call — including at night." },
      ],
    },
    functions: {
      pill: "Functions",
      heading: "Six things Jana does for you",
      chat: {
        title: "Patient Messaging System",
        desc: "Patients book, reschedule, and cancel through a simple conversation. Jana manages the full thread: confirmations, rebooking requests, cancellations. No phone tag. One clean thread per patient.",
        tag: "Cancellations · Rebooking · Confirmations · Reminders",
      },
      items: [
        { title: "24/7 Call Handling", outcome: "→ 0 missed calls per month", desc: "Jana picks up every call — whether your front desk is with a patient, on lunch, or it's 2am." },
        { title: "Appointment Booking", outcome: "→ saves ~45 min / day", desc: "Patients book directly in the call. Jana syncs with your calendar — no double bookings, ever." },
        { title: "Emergency Triage", outcome: "→ patients always in safe hands", desc: "Jana recognises genuine emergencies and routes them to your on-call dentist immediately." },
        { title: "Insurance Verification", outcome: "→ 10+ min saved per call", desc: "Jana handles coverage questions, card numbers, and network status — your team never sits on hold." },
        { title: "Patient Reminders", outcome: "→ reduces no-shows significantly", desc: "Automatic reminders reach patients the day before, in each patient's preferred language." },
      ],
    },
    sms: {
      pill: "Beyond the call",
      heading: "Texts and a dashboard that work for you.",
      items: [
        { icon: "sms", title: "Magic-link SMS", desc: "After every call, the patient gets a text with a personal link — to rebook or cancel without calling back. No app, no login." },
        { icon: "waitlist", title: "Automatic waitlist", desc: "Cancellation? Jana fills the slot from your waitlist automatically — no gaps in the schedule, no manual follow-up." },
        { icon: "dashboard", title: "Admin dashboard", desc: "Today's calls, your calendar, the waitlist — all in one view. Designed for mobile, so you always have an overview." },
      ],
    },
    trust: {
      pill: "Privacy & security",
      heading: "Your patient data stays in Switzerland",
      cards: [
        { icon: "server", title: "Swiss servers only", desc: "All call data is processed and stored exclusively on servers in Switzerland. Your patient conversations never leave the country." },
        { icon: "shield-off", title: "No AI training on your data", desc: "Your calls are never used to train AI models — ours or anyone else's. Patient conversations are yours alone." },
        { icon: "file-check", title: "AVV & nDSG compliant", desc: "We sign a data processing agreement (AVV) with every practice. Fully compliant with Swiss data protection law (nDSG) and GDPR." },
      ],
    },
    compare: {
      pill: "Why Jana",
      heading: "Jana vs. the alternatives",
      recommended: "Recommended",
      cols: ["Jana", "Voicemail", "Receptionist"],
      rows: [
        { label: "Answers 24/7", vals: ["✓", "✓", "✗"] },
        { label: "Books appointments", vals: ["✓", "✗", "✓"] },
        { label: "Natural conversation", vals: ["✓", "✗", "✓"] },
        { label: "Emergency triage", vals: ["✓", "✗", "✓"] },
        { label: "Multilingual", vals: ["✓", "✗", "Limited"] },
        { label: "Monthly cost", vals: ["CHF 399", "Free", "CHF 4\u2019000+"] },
      ],
    },
    faq: {
      pill: "FAQ",
      heading: "Common questions",
      items: [
        { q: "How exactly does Jana work?", a: "Jana is an AI voice assistant connected to your practice's phone number. When a patient calls, Jana answers, understands the request using natural language, and responds — booking appointments, answering questions, or routing emergencies. Everything is logged and synced with your calendar in real time." },
        { q: "Do I need to change my phone number?", a: "No. Jana works with your existing number. We set up call forwarding so Jana answers when your front desk doesn't pick up — or all the time, if you prefer. Setup takes less than a day." },
        { q: "How long does setup take?", a: "Most practices are fully live within 1–2 business days. The onboarding includes configuring Jana with your specific services, pricing, FAQs, and calendar system." },
        { q: "Is Jana GDPR-compliant?", a: "Yes. All data is processed and stored in Switzerland or the EU. Jana is fully compliant with Swiss data protection law (nDSG) and GDPR. We sign a data processing agreement with every customer." },
        { q: "What happens in a real emergency?", a: "Jana is trained to recognise genuine dental emergencies — severe pain, swelling, trauma. When detected, the call is immediately escalated to your on-call dentist via live transfer or urgent callback." },
        { q: "Can Jana understand Swiss German dialects?", a: "Yes. Jana understands standard German, Swiss German dialects, French and Italian. It responds in the language the patient speaks." },
        { q: "What is the exact cost?", a: "CHF 1\u2019000 one-time setup fee, then CHF 399 per month. No hidden fees. All prices exclude VAT." },
        { q: "Is there a minimum contract term?", a: "No. Jana is month-to-month. You can cancel at any time with 30 days notice. No penalties, no lock-in." },
        { q: "What if Jana doesn't understand a patient?", a: "Jana politely asks the patient to repeat their request. If Jana is still unsure after two attempts, it transfers the call directly to your team — no patient is left unserved." },
        { q: "Can I listen to call recordings?", a: "Yes. All conversations are stored on Swiss servers and accessible in your analytics dashboard. Data is automatically deleted after 90 days unless you request longer retention." },
        { q: "What if my team wants to answer the call themselves?", a: "Jana is fully configurable: you can set it to answer only when your reception is busy (forwarding mode) or always (full mode). In forwarding mode, your phone rings first — Jana only picks up if no one answers." },
      ],
    },
    pricing: {
      pill: "Pricing",
      heading: "Transparent. No surprises.",
      roiTitle: "Estimate your potential benefit",
      roiNote: "* Model calculation based on industry averages — no guarantee of results.",
      missedLabel: "Missed calls per month:",
      recoveredLabel: "Recovered revenue/month",
      costLabel: "Jana cost year 1",
      roiLabel: "Net ROI year 1",
      price: "399",
      currency: "CHF",
      period: "/month",
      setup: "CHF 1\u2019000 setup fee (one-time)",
      planLabel: "Monthly plan",
      cta: "Request a demo",
      includesLabel: "What\u2019s included",
      includes: [
        "Unlimited patient calls",
        "All 6 AI functions",
        "Calendar integration",
        "Emergency routing",
        "Multilingual (DE / CH-DE / FR / IT)",
        "Analytics dashboard",
        "Priority support",
        "Monthly performance reports",
      ],
      badges: [
        "No minimum contract term",
        "All prices excl. VAT",
        "Cancel monthly — 30-day notice",
      ],
    },
    finalCta: {
      heading: "Ready to stop missing calls?",
      subtext: "Book a 30-minute demo. We'll show you Jana live and answer every question.",
      trust: "No commitment · No credit card · Built for Swiss practices",
      cta: "Request a demo",
      formNote: "Fill a short form — we\u2019ll get back to you within 24h.",
      emailPlaceholder: "Your email address",
      send: "Send",
      successTitle: "Thanks! We'll be in touch soon.",
      successSub: "Check your inbox for more details.",
      infoNote: "We\u2019ll send you our product sheet + pricing summary (1 email, no spam).",
      or: "or write to us at",
      email: "hallo@jana.ch",
    },
    footer: {
      tagline: "AI receptionist for dental practices",
      links: [
        { label: "Home", href: "#" },
        { label: "Functions", href: "#functions" },
        { label: "Pricing", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
        { label: "Impressum", href: "/impressum" },
        { label: "Datenschutz", href: "/datenschutz" },
      ],
      founder: "\uD83C\uDDE8\uD83C\uDDED Built in Switzerland",
      rights: "© 2026 Jana. All rights reserved.",
    },
  },

  de: {
    nav: { howItWorks: "Ablauf", features: "Funktionen", pricing: "Preise", faq: "FAQ", demo: "Demo anfragen" },
    hero: {
      headline: "Ihr Empfang klingelt.\nNiemand hebt ab.",
      subtext: "Jana beantwortet jeden Anruf, bucht Termine und entlastet Ihren Empfang — rund um die Uhr.",
      cta1: "Demo anfragen",
      cta2: "Wie Jana funktioniert ↓",
      trust: "Setup in 24h · Keine Jahresbindung · Datenschutz nach Schweizer Recht",
    },
    kernfunktionen: {
      pill: "Was Jana erledigt",
      heading: "Jana löst drei Probleme auf einmal.",
      subtext: "Alles was Ihren Empfang täglich aufhält — automatisch gelöst.",
      cards: [
        {
          title: "Kein Anruf mehr verpasst",
          desc: "Jana nimmt jeden Anruf ab — 24 Stunden am Tag, 7 Tage die Woche, auch an Feiertagen. Ihr Empfang muss nie wieder zwischen Patient und Telefon wählen.",
          link: "So funktioniert es →",
          scrollTo: "how-it-works",
        },
        {
          title: "Intelligent weiterleiten",
          desc: "Einfache Fragen wie Öffnungszeiten, Preise oder Versicherungsabklärungen beantwortet Jana selbst. Komplexe Anliegen leitet Jana direkt an Ihr Team weiter.",
          link: "Funktionen ansehen →",
          scrollTo: "functions",
        },
        {
          title: "Patienten schreiben statt anrufen",
          desc: "Nach jedem Anruf erhält der Patient eine SMS mit einem persönlichen Link. Umbuchen, absagen, Fragen stellen — alles ohne erneut anzurufen.",
          link: "Mehr erfahren →",
          scrollTo: "functions",
        },
      ],
    },
    problems: {
      pill: "Das Problem",
      heading: "Kennen Sie das?",
      cards: [
        {
          title: "Ihr Telefon klingelt ins Leere",
          desc: "Während Sie behandeln, klingelt das Telefon — und niemand hebt ab. Jeder Anruf ohne Antwort ist ein Patient, der zur Konkurrenz geht.",
        },
        {
          title: "Dieselben Fragen. Immer wieder.",
          desc: "Öffnungszeiten, Anfahrt, Preise, Versicherungsfragen — 4 von 5 Anrufen sind Routinefragen. Ihr Team beantwortet sie täglich, während Patienten warten.",
        },
        {
          title: "Patienten wollen flexibel sein. Ihr Empfang kann nicht immer.",
          desc: "Wer ausserhalb der Öffnungszeiten umbuchen oder absagen möchte, landet auf dem Anrufbeantworter — und bucht beim nächsten Zahnarzt.",
        },
      ],
    },
    solution: {
      pill: "Die Lösung",
      heading: "Ihre digitale Assistentin",
      subtext: "Jana beantwortet jeden Anruf — bucht Termine, beantwortet Fragen, triagiert Notfälle und klärt Versicherungsfragen. Automatisch. Rund um die Uhr.",
      points: [
        { title: "Antwortet in unter 2 Sekunden, 24 Stunden am Tag", desc: "Keine Warteschleife, keine verpassten Anrufe." },
        { title: "Bucht direkt in Ihren bestehenden Kalender — keine Doppelbuchungen", desc: "Direkte Synchronisation, immer aktuell." },
        { title: "Leitet Notfälle sofort an Ihren Notfallarzt weiter", desc: "Sofortige Weiterleitung bei echten Notfällen." },
      ],
      integrations: "Kompatibel mit",
      dashboard: {
        title: "jana — Heute, 5 Anrufe bearbeitet",
        stats: ["5", "100%", "3"],
        statLabels: ["Anrufe heute", "Beantwortet", "Gebucht"],
        calls: [
          { status: "booked", label: "Termin gebucht", name: "Frau Müller", time: "09:32" },
          { status: "answered", label: "Frage beantwortet", name: "Hr. Schulz", time: "09:18" },
          { status: "rebooked", label: "Umbuchung", name: "Frau Bauer", time: "08:55" },
          { status: "emergency", label: "Notfall weitergeleitet", name: "Hr. Weber", time: "08:41" },
          { status: "booked", label: "Termin gebucht", name: "Frau Fischer", time: "08:30" },
        ],
      },
    },
    stats: {
      pill: "Die Zahlen",
      heading: "Was unbeantworte Anrufe kosten.",
      subtext: "Branchendaten für Schweizer Zahnarztpraxen.",
      items: [
        { num: "62%", label: "Anrufe verpasst", desc: "Zahnarztpraxen verpassen durchschnittlich mehr als die Hälfte aller eingehenden Anrufe" },
        { num: "CHF 180", label: "Ø pro Neupatienten-Termin", desc: "Durchschnittlicher Umsatz eines Erstgesprächs in der Deutschschweiz" },
        { num: "45 Min.", label: "Täglich gespart", desc: "Zeit, die Empfangsteams durch automatische Terminbuchung und Routinefragen zurückgewinnen" },
        { num: "<2 Sek.", label: "Reaktionszeit von Jana", desc: "Jana nimmt ab, bevor der Patient auflegt oder zur Konkurrenz wechselt" },
      ],
    },
    callFlow: {
      pill: "Ein Anruf mit Jana",
      heading: "Ein Anruf. Vollständig erledigt.",
      steps: [
        { num: "1", title: "Patient ruft an", desc: "Jana nimmt in unter 2 Sekunden ab — Tag und Nacht, keine Warteschleife." },
        { num: "2", title: "Versteht das Anliegen", desc: "Termin, Frage oder Notfall — Jana reagiert auf jedes anders." },
        { num: "3", title: "Handelt sofort", desc: "Bucht in Ihren Kalender, beantwortet oder leitet an Ihren Notfallarzt weiter." },
        { num: "4", title: "Patient bestätigt", desc: "Der Patient erhält eine SMS mit persönlichem Link. Sie sehen alles im Dashboard." },
      ],
    },
    setup: {
      pill: "So funktioniert es",
      heading: "Einsatzbereit in 3 Schritten.",
      steps: [
        { num: "1", title: "Demo buchen", desc: "Wählen Sie einen Termin — das Gespräch dauert 30 Minuten." },
        { num: "2", title: "Jana wird eingerichtet", desc: "Wir konfigurieren Jana für Ihre Praxis. Keine IT-Kenntnisse nötig." },
        { num: "3", title: "Jana geht live", desc: "Ab diesem Moment beantwortet Jana jeden Anruf — auch nachts." },
      ],
    },
    functions: {
      pill: "Funktionen",
      heading: "Sechs Dinge, die Jana für Sie erledigt",
      chat: {
        title: "Patienten-Messaging-System",
        desc: "Patienten buchen, verschieben und stornieren über ein einfaches Gespräch. Jana verwaltet den kompletten Nachrichtenfluss: Bestätigungen, Umbuchungsanfragen, Absagen. Kein Telefon-Ping-Pong.",
        tag: "Absagen · Umbuchungen · Bestätigungen · Erinnerungen",
      },
      items: [
        { title: "Anrufbearbeitung 24/7", outcome: "→ 0 verpasste Anrufe pro Monat", desc: "Jana nimmt jeden Anruf ab — ob Ihr Empfang beim Patienten ist, Pause hat oder es 2 Uhr nachts ist." },
        { title: "Terminbuchung", outcome: "→ spart ~45 Min. pro Tag", desc: "Patienten buchen direkt im Gespräch. Jana synchronisiert mit Ihrem Kalender — keine Doppelbuchungen." },
        { title: "Notfall-Triage", outcome: "→ Patienten immer in sicheren Händen", desc: "Jana erkennt echte Notfälle und leitet sie sofort an Ihren Notfallarzt weiter." },
        { title: "Versicherungsverifizierung", outcome: "→ 10+ Min. pro Anruf gespart", desc: "Jana übernimmt Deckungsfragen, Kartennummern und Kassenstatus — Ihr Team hängt nie mehr in der Warteschleife." },
        { title: "Patientenerinnerungen", outcome: "→ reduziert No-Shows deutlich", desc: "Automatische Erinnerungen erreichen Patienten am Vortag — in ihrer bevorzugten Sprache." },
      ],
    },
    sms: {
      pill: "Über den Anruf hinaus",
      heading: "SMS und ein Dashboard, die für Sie arbeiten.",
      items: [
        { icon: "sms", title: "Magic-Link SMS", desc: "Nach jedem Anruf erhält der Patient eine SMS mit persönlichem Link — zum Umbuchen oder Stornieren, ohne erneut anzurufen. Keine App, kein Login." },
        { icon: "waitlist", title: "Automatische Warteliste", desc: "Absage? Jana füllt den freien Slot automatisch aus der Warteliste auf. Kein leerer Platz, kein manueller Aufwand." },
        { icon: "dashboard", title: "Admin-Dashboard", desc: "Heutige Anrufe, Ihr Kalender und die Warteliste — alles auf einen Blick. Optimiert für das Handy." },
      ],
    },
    trust: {
      pill: "Datenschutz & Sicherheit",
      heading: "Ihre Patientendaten bleiben in der Schweiz",
      cards: [
        { icon: "server", title: "Nur Schweizer Server", desc: "Alle Gesprächsdaten werden ausschliesslich auf Servern in der Schweiz verarbeitet und gespeichert. Ihre Patientengespräche verlassen das Land nicht." },
        { icon: "shield-off", title: "Kein KI-Training mit Patientendaten", desc: "Ihre Anrufe werden niemals zum Training von KI-Modellen genutzt — weder von uns noch von Dritten. Patientengespräche gehören Ihnen." },
        { icon: "file-check", title: "AVV- & nDSG-konform", desc: "Wir schliessen mit jeder Praxis einen Auftragsverarbeitungsvertrag (AVV) ab. Vollständig konform mit dem Schweizer Datenschutzgesetz (nDSG) und der DSGVO." },
      ],
    },
    compare: {
      pill: "Warum Jana",
      heading: "Jana vs. die Alternativen",
      recommended: "Empfohlen",
      cols: ["Jana", "Sprachbox", "Empfangskraft"],
      rows: [
        { label: "Antwortet 24/7", vals: ["\u2713", "\u2713", "\u2717"] },
        { label: "Bucht Termine", vals: ["\u2713", "\u2717", "\u2713"] },
        { label: "Natürliche Sprache", vals: ["\u2713", "\u2717", "\u2713"] },
        { label: "Notfall-Triage", vals: ["\u2713", "\u2717", "\u2713"] },
        { label: "Mehrsprachig", vals: ["\u2713", "\u2717", "Begrenzt"] },
        { label: "Monatliche Kosten", vals: ["CHF 399", "Gratis", "CHF 4\u2019000+"] },
      ],
    },
    faq: {
      pill: "FAQ",
      heading: "Häufige Fragen",
      items: [
        { q: "Wie funktioniert Jana genau?", a: "Jana ist eine KI-Sprachassistentin, die mit der Telefonnummer Ihrer Praxis verbunden ist. Wenn ein Patient anruft, nimmt Jana ab, versteht die Anfrage mittels natürlicher Sprachverarbeitung und antwortet — bucht Termine, beantwortet Fragen oder leitet Notfälle weiter." },
        { q: "Muss ich meine Telefonnummer wechseln?", a: "Nein. Jana funktioniert mit Ihrer bestehenden Nummer. Wir richten eine Rufumleitung ein, sodass Jana antwortet, wenn Ihr Empfang nicht abnimmt — oder immer, wenn Sie das bevorzugen. Die Einrichtung dauert weniger als einen Tag." },
        { q: "Wie lange dauert die Einrichtung?", a: "Die meisten Praxen sind innerhalb von 1–2 Werktagen vollständig live. Das Onboarding umfasst die Konfiguration von Jana mit Ihren Leistungen, Preisen, FAQs und Ihrem Kalendersystem." },
        { q: "Ist Jana DSGVO-konform?", a: "Ja. Alle Daten werden in der Schweiz oder der EU verarbeitet. Jana ist vollständig konform mit dem Schweizer Datenschutzgesetz (nDSG) und der DSGVO. Wir schliessen mit jedem Kunden einen Auftragsverarbeitungsvertrag ab." },
        { q: "Was passiert bei einem echten Notfall?", a: "Jana ist darauf trainiert, echte zahnärztliche Notfälle zu erkennen — starke Schmerzen, Schwellungen, Traumata. Bei Erkennung wird der Anruf sofort per Live-Transfer oder dringendem Rückruf an Ihren Notfallarzt weitergeleitet." },
        { q: "Versteht Jana Schweizerdeutsch?", a: "Ja. Jana versteht Hochdeutsch, Schweizerdeutsche Dialekte, Französisch und Italienisch. Sie antwortet in der Sprache, die der Patient spricht." },
        { q: "Was kostet Jana genau?", a: "CHF 1\u2019000 einmalige Einrichtungsgebühr, dann CHF 399 pro Monat. Keine versteckten Gebühren. Alle Preise exkl. MwSt." },
        { q: "Gibt es eine Mindestvertragslaufzeit?", a: "Nein. Jana ist monatlich kündbar. Sie können jederzeit mit 30 Tagen Kündigungsfrist kündigen. Keine Strafen, keine Bindung." },
        { q: "Was passiert, wenn Jana einen Patienten nicht versteht?", a: "Jana bittet den Patienten höflich, seine Anfrage zu wiederholen. Wenn Jana nach zwei Versuchen unsicher ist, leitet sie den Anruf direkt an Ihr Team weiter — kein Patient bleibt unversorgt." },
        { q: "Kann ich die Anrufaufzeichnungen nachhören?", a: "Ja. Alle Gespräche werden auf Schweizer Servern gespeichert und sind in Ihrem Analyse-Dashboard abrufbar. Daten werden nach 90 Tagen automatisch gelöscht." },
        { q: "Was passiert, wenn mein Team den Anruf lieber selbst entgegennehmen möchte?", a: "Jana ist flexibel konfigurierbar: Sie können Jana so einstellen, dass sie nur dann abnimmt, wenn Ihr Empfang besetzt ist (Weiterleitungsmodus) — oder immer (Vollmodus)." },
      ],
    },
    pricing: {
      pill: "Preise",
      heading: "Transparent. Keine Überraschungen.",
      roiTitle: "Schätzen Sie Ihren potenziellen Nutzen",
      roiNote: "* Modellrechnung auf Basis von Branchendurchschnittswerten — keine Erfolgsgarantie.",
      missedLabel: "Verpasste Anrufe pro Monat:",
      recoveredLabel: "Zurückgewonnene Einnahmen/Monat",
      costLabel: "Jana-Kosten im 1. Jahr",
      roiLabel: "Netto-ROI Jahr 1",
      price: "399",
      currency: "CHF",
      period: "/Monat",
      setup: "CHF 1\u2019000 Einrichtung (einmalig)",
      planLabel: "Monatlicher Plan",
      cta: "Demo anfragen",
      includesLabel: "Im Paket enthalten",
      includes: [
        "Unbegrenzte Patientenanrufe",
        "Alle 6 KI-Funktionen",
        "Kalenderintegration",
        "Notfall-Weiterleitung",
        "Mehrsprachig (DE / CH-DE / FR / IT)",
        "Analyse-Dashboard",
        "Prioritäts-Support",
        "Monatliche Performance-Berichte",
      ],
      badges: [
        "Keine Mindestvertragslaufzeit",
        "Alle Preise exkl. MwSt.",
        "Monatlich kündbar — 30 Tage Frist",
      ],
    },
    finalCta: {
      heading: "Bereit, keine Anrufe mehr zu verpassen?",
      subtext: "Buchen Sie eine 30-minütige Demo. Wir zeigen Ihnen Jana live und beantworten alle Ihre Fragen.",
      trust: "Unverbindlich · Keine Kreditkarte nötig · Für Schweizer Praxen",
      cta: "Demo anfragen",
      formNote: "Sie füllen ein kurzes Formular aus — wir melden uns innerhalb von 24h.",
      emailPlaceholder: "Ihre E-Mail-Adresse",
      send: "Senden",
      successTitle: "Danke! Wir melden uns bald.",
      successSub: "Prüfen Sie Ihr Postfach für weitere Infos.",
      infoNote: "Wir schicken Ihnen unser Produktblatt + Preisübersicht (1 E-Mail, kein Spam).",
      or: "oder schreiben Sie uns an",
      email: "hallo@jana.ch",
    },
    footer: {
      tagline: "Digitale Assistentin für Zahnarztpraxen",
      links: [
        { label: "Startseite", href: "#" },
        { label: "Funktionen", href: "#functions" },
        { label: "Preise", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
        { label: "Kontakt", href: "#contact" },
        { label: "Impressum", href: "/impressum" },
        { label: "Datenschutz", href: "/datenschutz" },
      ],
      founder: "\uD83C\uDDE8\uD83C\uDDED Entwickelt in der Schweiz",
      rights: "© 2026 Jana. Alle Rechte vorbehalten.",
    },
  },
} as const;

type Lang = keyof typeof copy;

/* ------------------------------------------------------------------ */
/*  Design helpers                                                      */
/* ------------------------------------------------------------------ */

const CARD = {
  background: "#ffffff",
  borderRadius: 16,
  border: "1px solid #E5E7EB",
  boxShadow: "0 2px 20px rgba(0,0,0,0.07)",
} as const;

const DARK_CARD = {
  background: "rgba(255,255,255,0.06)",
  borderRadius: 16,
  border: "1px solid rgba(255,255,255,0.1)",
} as const;

/* ------------------------------------------------------------------ */
/*  SectionPill                                                         */
/* ------------------------------------------------------------------ */

function SectionPill({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className="section-pill"
      style={dark ? { background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" } : undefined}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  IconBox                                                             */
/* ------------------------------------------------------------------ */

function IconBox({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      className="flex items-center justify-center shrink-0"
      style={{
        width: 44,
        height: 44,
        borderRadius: 10,
        background: dark ? "rgba(0,201,167,0.15)" : "#E6FBF7",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FadeIn                                                              */
/* ------------------------------------------------------------------ */

function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQItem                                                             */
/* ------------------------------------------------------------------ */

function FAQItem({ q, a, initialOpen = false }: { q: string; a: string; initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  return (
    <div
      className="cursor-pointer"
      style={{ borderBottom: "1px solid #E5E7EB" }}
      onClick={() => setOpen(o => !o)}
    >
      <div className="flex items-center justify-between py-5 gap-6">
        <p className="font-semibold text-[#1A1A1A] leading-snug" style={{ fontSize: 16 }}>{q}</p>
        <div
          className="shrink-0 flex items-center justify-center"
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: open ? "#00C9A7" : "#F0F0F0",
            transition: "background 0.2s",
          }}
        >
          <span style={{ color: open ? "white" : "#6B7280", fontSize: 18, lineHeight: 1, fontWeight: 300 }}>
            {open ? "−" : "+"}
          </span>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <p className="pb-5" style={{ fontSize: 15, lineHeight: 1.7, color: "#6B7280" }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HeroMockup — WNI-style product UI card                             */
/* ------------------------------------------------------------------ */

function HeroMockup({ lang }: { lang: Lang }) {
  const isDE = lang === "de";
  return (
    <div
      style={{
        width: 420,
        borderRadius: 16,
        overflow: "hidden",
        background: "white",
        boxShadow: "0 32px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.2)",
      }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4"
        style={{ height: 40, background: "#1A1A2E" }}
      >
        <div className="flex items-center gap-2">
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00C9A7" }} />
          <span style={{ color: "white", fontSize: 12, fontWeight: 500 }}>Jana · Live</span>
        </div>
        <div className="flex items-center gap-1.5">
          {["#FF5F57", "#FFBD2E", "#28C840"].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.7 }} />
          ))}
        </div>
      </div>
      {/* Status row */}
      <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid #F3F4F6" }}>
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: "50%", background: "#00C9A7" }}>
            <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>J</span>
          </div>
          <div>
            <p style={{ fontWeight: 600, fontSize: 13, color: "#1A1A1A", lineHeight: 1.2 }}>Jana</p>
            <p style={{ fontSize: 11, color: "#00C9A7" }}>● Online</p>
          </div>
        </div>
        <span style={{ background: "#E6FBF7", color: "#00C9A7", borderRadius: 999, padding: "3px 10px", fontSize: 11, fontWeight: 500 }}>
          Aktiv · 24/7
        </span>
      </div>
      {/* Incoming call */}
      <div className="flex items-center justify-between px-4 py-3" style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
        <div className="flex items-center gap-2.5">
          <PhoneIncoming size={15} style={{ color: "#00C9A7" }} />
          <div>
            <p style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.2 }}>{isDE ? "Eingehender Anruf" : "Incoming call"}</p>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>{isDE ? "Frau Müller · +41 44 123 45 67" : "Ms. Müller · +41 44 123 45 67"}</p>
          </div>
        </div>
        <span style={{ fontSize: 11, color: "#9CA3AF" }}>09:32</span>
      </div>
      {/* Chat area */}
      <div className="px-4 py-4 flex flex-col gap-2.5" style={{ background: "white" }}>
        {/* Patient bubble */}
        <div className="flex justify-end">
          <div style={{ background: "#F3F4F6", borderRadius: "16px 16px 4px 16px", padding: "10px 14px", fontSize: 13, color: "#1A1A1A", maxWidth: "82%" }}>
            {isDE ? "Ich brauche einen Termin für nächste Woche." : "I need an appointment for next week."}
          </div>
        </div>
        {/* Jana bubble */}
        <div className="flex justify-start">
          <div style={{ background: "#00C9A7", borderRadius: "16px 16px 16px 4px", padding: "10px 14px", fontSize: 13, color: "white", maxWidth: "82%" }}>
            {isDE ? "Gerne! Dienstag, 7. April um 10:00 Uhr wäre frei. Soll ich buchen?" : "Sure! Tuesday April 7th at 10:00 AM is available. Shall I book it?"}
          </div>
        </div>
        {/* Confirmation chip */}
        <div className="flex justify-center pt-1">
          <div
            className="inline-flex items-center gap-1.5"
            style={{ background: "#E6FBF7", border: "1px solid #00C9A7", borderRadius: 999, padding: "5px 14px" }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6l2.5 2.5 5.5-5" stroke="#00C9A7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: 12, color: "#00C9A7", fontWeight: 500 }}>
              {isDE ? "Termin gebucht · Di, 7. April · 10:00" : "Booked · Tue Apr 7 · 10:00"}
            </span>
          </div>
        </div>
      </div>
      {/* Stats bar */}
      <div className="grid grid-cols-3" style={{ borderTop: "1px solid #F3F4F6", background: "#F9FAFB" }}>
        {[
          { val: "5", label: isDE ? "Heute" : "Today" },
          { val: "100%", label: isDE ? "Beantwortet" : "Answered" },
          { val: "<2s", label: isDE ? "Reaktion" : "Response" },
        ].map((s, i) => (
          <div key={i} className="flex flex-col items-center py-3" style={{ borderRight: i < 2 ? "1px solid #F3F4F6" : "none" }}>
            <p style={{ fontSize: 18, fontWeight: 700, color: "#1A1A1A", lineHeight: 1 }}>{s.val}</p>
            <p style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  JanaDashboard (solution section)                                   */
/* ------------------------------------------------------------------ */

function JanaDashboard({ lang }: { lang: Lang }) {
  const d = copy[lang].solution.dashboard;
  return (
    <div style={{ filter: "drop-shadow(0 0 40px rgba(0,201,167,0.12))" }}>
      <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid #E5E7EB", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }}>
        <div className="flex items-center gap-1.5 px-4 py-3" style={{ background: "#1a1a1a" }}>
          {["#ff5f57", "#ffbd2e", "#28c840"].map(c => <div key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
          <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, marginLeft: 8 }}>{d.title}</span>
        </div>
        <div className="grid grid-cols-3" style={{ borderBottom: "1px solid #F3F4F6", background: "white" }}>
          {d.stats.map((val, i) => (
            <div key={i} className="py-4 text-center" style={{ borderRight: i < 2 ? "1px solid #F3F4F6" : "none" }}>
              <p className="font-serif" style={{ fontSize: 20, color: i === 1 ? "#00C9A7" : "#1A1A1A" }}>{val}</p>
              <p style={{ fontSize: 11, marginTop: 2, color: "#9CA3AF" }}>{d.statLabels[i]}</p>
            </div>
          ))}
        </div>
        <div style={{ background: "#F9FAFB" }}>
          {d.calls.map((call, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-3" style={{ borderBottom: i < d.calls.length - 1 ? "1px solid #F3F4F6" : "none" }}>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center" style={{ width: 24, height: 24, borderRadius: "50%", background: call.status === "emergency" ? "rgba(239,68,68,0.1)" : "rgba(0,201,167,0.1)", color: call.status === "emergency" ? "#ef4444" : "#00C9A7", fontSize: 12, fontWeight: 700 }}>
                  {call.status === "emergency" ? "!" : "✓"}
                </div>
                <div>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#1A1A1A" }}>{call.label}</p>
                  <p style={{ fontSize: 11, color: "#9CA3AF" }}>{call.name}</p>
                </div>
              </div>
              <span style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "monospace" }}>{call.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ChatMockup                                                          */
/* ------------------------------------------------------------------ */

function ChatMockup({ lang }: { lang: Lang }) {
  const msgs = lang === "de"
    ? [
        { from: "p", text: "Ich möchte meinen Termin absagen." },
        { from: "j", text: "Kein Problem. Möchten Sie umbuchen?" },
        { from: "p", text: "Ja, nächste Woche Dienstag bitte." },
        { from: "j", text: "✓ Termin umgebucht auf Di, 31. März, 14:00.", confirm: true },
      ]
    : [
        { from: "p", text: "I need to cancel my appointment." },
        { from: "j", text: "Of course. Would you like to rebook?" },
        { from: "p", text: "Yes, next Tuesday please." },
        { from: "j", text: "✓ Rebooked to Tue, Mar 31 at 2:00 PM.", confirm: true },
      ];
  return (
    <div className="flex flex-col gap-2">
      {msgs.map((m, i) => (
        <div key={i} className={`flex ${m.from === "p" ? "justify-end" : "justify-start"}`}>
          <div
            style={{
              padding: "8px 12px",
              borderRadius: 16,
              fontSize: 13,
              lineHeight: 1.4,
              ...(m.from === "p"
                ? { background: "rgba(0,0,0,0.06)", color: "#1A1A1A" }
                : (m as { confirm?: boolean }).confirm
                ? { background: "#00C9A7", color: "white", fontWeight: 500 }
                : { background: "white", color: "#1A1A1A", border: "1px solid #E5E7EB" }),
            }}
          >
            {m.text}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Problem SVG graphics                                                */
/* ------------------------------------------------------------------ */

function ProblemSVG1() {
  return (
    <div style={{ borderRadius: 16, overflow: "hidden", background: "#1A1A2E", padding: "16px 20px 14px", boxShadow: "0 4px 20px rgba(0,0,0,0.18)" }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>09:41</span>
        <div style={{ width: 14, height: 7, borderRadius: 2, border: "1px solid rgba(255,255,255,0.3)", position: "relative" }}>
          <div style={{ position: "absolute", left: 1, top: 1, bottom: 1, width: "60%", background: "rgba(255,255,255,0.3)", borderRadius: 1 }} />
        </div>
      </div>
      <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M16.5 1L21 5.5M21 1L16.5 5.5" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: "white", lineHeight: 1.2 }}>Praxis Müller</p>
          <p style={{ fontSize: 11, color: "#EF4444", fontWeight: 500 }}>Verpasst · 3× heute</p>
        </div>
      </div>
      <div className="flex gap-2">
        <div style={{ flex: 1, background: "rgba(255,255,255,0.08)", borderRadius: 8, padding: "7px 0", textAlign: "center" }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>Nachricht</span>
        </div>
        <div style={{ flex: 1, background: "rgba(29,158,117,0.2)", borderRadius: 8, padding: "7px 0", textAlign: "center" }}>
          <span style={{ fontSize: 11, color: "#1D9E75", fontWeight: 600 }}>Rückruf</span>
        </div>
      </div>
    </div>
  );
}

function ProblemSVG2() {
  const rows = [
    { q: "Wann haben Sie geöffnet?", a: "08:00–17:00 Uhr" },
    { q: "Wann haben Sie geöffnet?", a: "08:00–17:00 Uhr" },
    { q: "Wann haben Sie geöffnet?", a: "08:00–17:00 Uhr" },
  ];
  return (
    <div style={{ background: "#F9FAFB", borderRadius: 16, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
      {rows.map((row, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4, opacity: i === 0 ? 1 : i === 1 ? 0.55 : 0.25 }}>
          <div style={{ alignSelf: "flex-end", background: "#E5E7EB", borderRadius: "12px 12px 4px 12px", padding: "5px 10px", fontSize: 11, color: "#374151" }}>
            {row.q}
          </div>
          <div style={{ alignSelf: "flex-start", background: "#1D9E75", borderRadius: "12px 12px 12px 4px", padding: "5px 10px", fontSize: 11, color: "white" }}>
            {row.a}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProblemSVG3() {
  const days = ["Mo", "Di", "Mi", "Do", "Fr"];
  const slots = [0, 1, 2];
  return (
    <div style={{ background: "#F9FAFB", borderRadius: 16, padding: "14px 16px", position: "relative", overflow: "hidden" }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>April 2026</span>
        <span style={{ fontSize: 10, color: "#9CA3AF" }}>KW 15</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4, marginBottom: 4 }}>
        {days.map(d => (
          <div key={d} style={{ textAlign: "center", fontSize: 10, color: "#9CA3AF", fontWeight: 500 }}>{d}</div>
        ))}
      </div>
      {slots.map(ri => (
        <div key={ri} style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4, marginBottom: 4 }}>
          {days.map((_, ci) => (
            <div key={ci} style={{ height: 20, borderRadius: 4, background: "#FEE2E2", border: "1px solid #FECACA" }} />
          ))}
        </div>
      ))}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(249,250,251,0.75)", backdropFilter: "blur(2px)" }}>
        <div style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: "6px 14px", boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#EF4444" }}>Kein freier Termin</span>
        </div>
      </div>
    </div>
  );
}

const PROBLEM_SVGS = [ProblemSVG1, ProblemSVG2, ProblemSVG3];

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [scrolled, setScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [missedCalls, setMissedCalls] = useState(50);
  const [emailValue, setEmailValue] = useState("");
  const [emailStatus, setEmailStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    if (sessionStorage.getItem("barDismissed") === "true") setBannerDismissed(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "de" ? "de" : "en";
  }, [lang]);

  useEffect(() => {
    if (drawerOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const t = copy[lang];

  function scrollTo(id: string) {
    setDrawerOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u2019");

  return (
    <>
      <div className="flex flex-col flex-1 font-sans" style={{ background: "white" }}>

        {/* ── Announcement banner ────────────────────────────────── */}
        {!bannerDismissed && (
          <div className="w-full text-white py-2 px-4 text-xs font-medium relative flex items-center justify-center gap-3" style={{ background: "#00C9A7" }}>
            <span style={{ opacity: 0.95 }}>
              {lang === "de" ? "🇨🇭 Speziell für Schweizer Zahnarztpraxen — Einsatzbereit in 24h — kein IT-Aufwand, keine Bindung" : "🇨🇭 Built for Swiss dental practices — Live in 24h, no IT required, no lock-in"}
            </span>
            <button onClick={() => setModalOpen(true)} className="underline underline-offset-2 hover:no-underline font-semibold shrink-0">
              {lang === "de" ? "Demo anfragen →" : "Request demo →"}
            </button>
            <button
              onClick={() => { setBannerDismissed(true); sessionStorage.setItem("barDismissed", "true"); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
              aria-label="Schließen"
            >
              <XIcon size={13} stroke="white" />
            </button>
          </div>
        )}

        {/* ── Nav ──────────────────────────────────────────────────── */}
        <nav
          className="sticky top-0 z-40 flex items-center justify-between px-6 md:px-10"
          style={{
            height: 64,
            background: scrolled ? "rgba(255,255,255,0.95)" : "white",
            borderBottom: scrolled ? "1px solid #E5E7EB" : "1px solid rgba(0,0,0,0.04)",
            backdropFilter: scrolled ? "blur(12px)" : "none",
            transition: "all 0.3s",
          }}
        >
          <button onClick={() => setDrawerOpen(true)} className="flex flex-col gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition-colors" aria-label="Menu">
            <div style={{ width: 20, height: 2, borderRadius: 2, background: "#1A1A1A" }} />
            <div style={{ width: 20, height: 2, borderRadius: 2, background: "#1A1A1A" }} />
            <div style={{ width: 20, height: 2, borderRadius: 2, background: "#1A1A1A" }} />
          </button>
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 select-none">
            <div className="flex items-center justify-center" style={{ width: 28, height: 28, borderRadius: 8, background: "#00C9A7" }}>
              <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>J</span>
            </div>
            <span className="font-serif text-lg tracking-tight" style={{ color: "#1A1A1A" }}>jana</span>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="btn-primary text-white font-semibold rounded-lg"
            style={{ background: "#00C9A7", fontSize: 14, padding: "9px 18px" }}
          >
            {t.nav.demo}
          </button>
        </nav>

        {/* ── Drawer ─────────────────────────────────────────────── */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                className="drawer-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
              />
              <motion.div
                className="nav-drawer flex flex-col"
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center" style={{ width: 28, height: 28, borderRadius: 8, background: "#00C9A7" }}>
                      <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>J</span>
                    </div>
                    <span className="font-serif text-lg" style={{ color: "#1A1A1A" }}>jana</span>
                  </div>
                  <button onClick={() => setDrawerOpen(false)} className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
                    <XIcon size={18} style={{ color: "#6B7280" }} />
                  </button>
                </div>
                <div className="flex flex-col gap-1 flex-1">
                  {[
                    { label: t.nav.howItWorks, id: "how-it-works" },
                    { label: t.nav.features, id: "functions" },
                    { label: t.nav.pricing, id: "pricing" },
                    { label: t.nav.faq, id: "faq" },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => scrollTo(item.id)}
                      className="text-left px-3 py-3 rounded-lg transition-colors hover:bg-gray-50"
                      style={{ fontSize: 15, fontWeight: 400, color: "#374151" }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="pt-5" style={{ borderTop: "1px solid #E5E7EB" }}>
                  <div className="flex items-center gap-2 mb-4">
                    <button
                      onClick={() => setLang("de")}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                      style={{ background: lang === "de" ? "#00C9A7" : "transparent", color: lang === "de" ? "white" : "#6B7280" }}
                    >DE</button>
                    <button
                      onClick={() => setLang("en")}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                      style={{ background: lang === "en" ? "#00C9A7" : "transparent", color: lang === "en" ? "white" : "#6B7280" }}
                    >EN</button>
                  </div>
                  <button
                    onClick={() => { setDrawerOpen(false); setModalOpen(true); }}
                    className="w-full py-3 rounded-xl text-white font-semibold"
                    style={{ background: "#00C9A7", fontSize: 15 }}
                  >
                    {t.nav.demo}
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section
          id="hero"
          className="relative overflow-hidden"
          style={{ minHeight: "100vh", background: "#08070E", display: "flex", alignItems: "center" }}
        >
          <div className="w-full max-w-[1100px] mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            >
              {[
                <h1
                  key="h"
                  className="font-serif whitespace-pre-line"
                  style={{ fontSize: "clamp(2.8rem, 5.5vw, 4rem)", lineHeight: 1.08, letterSpacing: "-0.025em", color: "white" }}
                >
                  {t.hero.headline}
                </h1>,
                <p key="p" style={{ fontSize: 18, lineHeight: 1.7, color: "rgba(255,255,255,0.6)", maxWidth: 420 }}>
                  {t.hero.subtext}
                </p>,
                <div key="btns" className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="btn-primary font-semibold rounded-xl"
                    style={{ background: "#00C9A7", color: "white", fontSize: 15, padding: "13px 28px" }}
                  >
                    {t.hero.cta1}
                  </button>
                  <button
                    onClick={() => scrollTo("how-it-works")}
                    className="btn-secondary font-medium rounded-xl"
                    style={{ border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.85)", background: "transparent", fontSize: 15, padding: "13px 28px" }}
                  >
                    {t.hero.cta2}
                  </button>
                </div>,
                <p key="trust" style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{t.hero.trust}</p>,
              ].map((el, i) => (
                <motion.div
                  key={i}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0, 0, 0.2, 1] } } }}
                  style={{ marginBottom: i < 3 ? 24 : 0 }}
                >
                  {el}
                </motion.div>
              ))}
            </motion.div>
            {/* Right — hero mockup */}
            <motion.div
              className="hidden lg:flex justify-end items-start"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
              style={{ marginRight: -60 }}
            >
              <HeroMockup lang={lang} />
            </motion.div>
          </div>
        </section>

        {/* ── 3 Kernfunktionen ───────────────────────────────────── */}
        <section style={{ background: "white", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.kernfunktionen.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 12 }}>
                {t.kernfunktionen.heading}
              </h2>
              <p style={{ fontSize: 16, color: "#6B7280", lineHeight: 1.6, marginBottom: 48, maxWidth: 520 }}>
                {t.kernfunktionen.subtext}
              </p>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.kernfunktionen.cards.map((card, i) => {
                const icons = [
                  <Phone size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <GitBranch size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <MessageSquare size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                ];
                return (
                  <FadeIn key={card.title} delay={i * 80}>
                    <div className="card-hover flex flex-col h-full p-7" style={CARD}>
                      <IconBox>{icons[i]}</IconBox>
                      <h3 style={{ fontSize: 17, fontWeight: 600, color: "#1A1A1A", margin: "16px 0 8px" }}>{card.title}</h3>
                      <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.65, flex: 1 }}>{card.desc}</p>
                      <button
                        onClick={() => scrollTo(card.scrollTo)}
                        style={{ marginTop: 20, fontSize: 13, fontWeight: 500, color: "#00C9A7", background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0 }}
                      >
                        {card.link}
                      </button>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Problems ─────────────────────────────────────────────── */}
        <section id="problem" style={{ background: "#F5F5F5", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.problems.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 48 }}>
                {t.problems.heading}
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.problems.cards.map((card, i) => {
                const SVG = PROBLEM_SVGS[i];
                return (
                  <FadeIn key={card.title} delay={i * 80}>
                    <motion.div
                      className="card-hover flex flex-col p-6 h-full"
                      style={CARD}
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    >
                      <div className="mb-5"><SVG /></div>
                      <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1A1A1A", marginBottom: 8 }}>{card.title}</h3>
                      <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.65 }}>{card.desc}</p>
                    </motion.div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Call Flow — dark, horizontal ─────────────────────────── */}
        <section id="how-it-works" style={{ background: "#08070E", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill dark>{t.callFlow.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "white", marginBottom: 56 }}>
                {t.callFlow.heading}
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.callFlow.steps.map((step, i) => (
                <FadeIn key={step.num} delay={i * 80}>
                  <div style={DARK_CARD} className="p-6 h-full">
                    <div
                      className="flex items-center justify-center mb-5"
                      style={{ width: 36, height: 36, borderRadius: "50%", background: "#00C9A7" }}
                    >
                      <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>{step.num}</span>
                    </div>
                    <h3 style={{ fontSize: 15, fontWeight: 600, color: "white", marginBottom: 8 }}>{step.title}</h3>
                    <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{step.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Solution ─────────────────────────────────────────────── */}
        <section id="solution" style={{ background: "white", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <SectionPill>{t.solution.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 16 }}>
                {t.solution.heading}
              </h2>
              <p style={{ fontSize: 16, color: "#6B7280", lineHeight: 1.6, marginBottom: 32 }}>{t.solution.subtext}</p>
              <div className="flex flex-col gap-3 mb-8">
                {t.solution.points.map((point, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl transition-all duration-200"
                    style={i === 0
                      ? { background: "white", border: "1px solid #E5E7EB", borderLeft: "3px solid #00C9A7" }
                      : { background: "#FAFAFA", border: "1px solid transparent" }}
                  >
                    <div className="flex items-start gap-3">
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: i === 0 ? "#00C9A7" : "#D1D5DB", marginTop: 7, flexShrink: 0 }} />
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 600, color: i === 0 ? "#1A1A1A" : "#9CA3AF" }}>{point.title}</p>
                        <p style={{ fontSize: 13, color: i === 0 ? "#6B7280" : "#D1D5DB", marginTop: 2 }}>{point.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: 20 }}>
                <p style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
                  {t.solution.integrations}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: "Google Kalender", desc: lang === "de" ? "Kalender" : "Calendar" },
                    { name: "Calendly", desc: lang === "de" ? "Terminbuchung" : "Scheduling" },
                    { name: "Triamed", desc: lang === "de" ? "Praxissoftware" : "Practice software" },
                    { name: "Dental21", desc: lang === "de" ? "Praxissoftware" : "Practice software" },
                    { name: "Dentis", desc: lang === "de" ? "Praxissoftware" : "Practice software" },
                    { name: "Mediware", desc: lang === "de" ? "Praxissoftware" : "Practice software" },
                  ].map(tool => (
                    <span key={tool.name} style={{ background: "#F5F5F5", border: "1px solid #E5E7EB", borderRadius: 8, padding: "5px 10px", fontSize: 12, color: "#6B7280" }}>
                      {tool.name} <span style={{ opacity: 0.55 }}>({tool.desc})</span>
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                style={{ transform: "rotate(-1.5deg)" }}
              >
                <JanaDashboard lang={lang} />
              </motion.div>
            </FadeIn>
          </div>
        </section>

        {/* ── Stats ────────────────────────────────────────────────── */}
        <section style={{ background: "#F5F5F5", padding: "96px 0", borderTop: "1px solid #E5E7EB" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.stats.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 8 }}>
                {t.stats.heading}
              </h2>
              <p style={{ fontSize: 15, color: "#9CA3AF", fontStyle: "italic", marginBottom: 56 }}>{t.stats.subtext}</p>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {t.stats.items.map((stat, i) => (
                <FadeIn key={stat.label} delay={i * 80}>
                  <div>
                    <p style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", fontWeight: 700, color: "#00C9A7", lineHeight: 1, letterSpacing: "-0.02em", marginBottom: 8 }}>
                      {stat.num}
                    </p>
                    <p style={{ fontSize: 15, fontWeight: 600, color: "#1A1A1A", marginBottom: 6 }}>{stat.label}</p>
                    <p style={{ fontSize: 13, color: "#9CA3AF", lineHeight: 1.5 }}>{stat.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Setup Steps ──────────────────────────────────────────── */}
        <section style={{ background: "#F5F5F5", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.setup.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 48 }}>
                {t.setup.heading}
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.setup.steps.map((step, i) => {
                const stepIcons = [
                  <Calendar size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <Settings size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <Zap size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                ];
                return (
                  <FadeIn key={step.num} delay={i * 80}>
                    <div className="card-hover p-8 h-full" style={CARD}>
                      <div className="flex items-center gap-3 mb-5">
                        <span style={{ background: "#00C9A7", color: "white", borderRadius: 999, padding: "3px 12px", fontSize: 12, fontWeight: 600 }}>
                          {lang === "de" ? `Schritt ${step.num}` : `Step ${step.num}`}
                        </span>
                      </div>
                      <IconBox>{stepIcons[i]}</IconBox>
                      <h3 style={{ fontSize: 17, fontWeight: 600, color: "#1A1A1A", margin: "14px 0 8px" }}>{step.title}</h3>
                      <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.65 }}>{step.desc}</p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Features ─────────────────────────────────────────────── */}
        <section id="functions" style={{ background: "white", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.functions.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 48 }}>
                {t.functions.heading}
              </h2>
            </FadeIn>
            {/* Hero feature card */}
            <FadeIn>
              <div
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-6 p-8 lg:p-10"
                style={{ ...CARD, border: "1.5px solid #00C9A7" }}
              >
                <div>
                  <IconBox>
                    <MessageSquare size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />
                  </IconBox>
                  <h3 style={{ fontSize: 20, fontWeight: 600, color: "#1A1A1A", margin: "16px 0 8px" }}>{t.functions.chat.title}</h3>
                  <p style={{ fontSize: 15, color: "#6B7280", lineHeight: 1.6, marginBottom: 12 }}>{t.functions.chat.desc}</p>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#00C9A7", letterSpacing: "0.03em" }}>{t.functions.chat.tag}</p>
                </div>
                <div style={{ background: "#F9FAFB", borderRadius: 12, padding: 20, border: "1px solid #F3F4F6" }}>
                  <div className="flex items-center gap-2 mb-4 pb-3" style={{ borderBottom: "1px solid #F3F4F6" }}>
                    <div className="flex items-center justify-center" style={{ width: 28, height: 28, borderRadius: "50%", background: "#00C9A7" }}>
                      <span style={{ color: "white", fontWeight: 700, fontSize: 12 }}>J</span>
                    </div>
                    <div>
                      <p style={{ fontSize: 12, fontWeight: 600, color: "#1A1A1A" }}>Jana</p>
                      <p style={{ fontSize: 11, color: "#00C9A7" }}>● Online</p>
                    </div>
                  </div>
                  <ChatMockup lang={lang} />
                </div>
              </div>
            </FadeIn>
            {/* 5 uniform cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {t.functions.items.map((fn, i) => {
                const fnIcons = [
                  <Phone size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <CalendarCheck size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <AlertTriangle size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <Shield size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <Bell size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                ];
                return (
                  <FadeIn key={fn.title} delay={i * 55}>
                    <motion.div
                      className="card-hover flex flex-col p-7 h-full"
                      style={CARD}
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    >
                      <IconBox>{fnIcons[i]}</IconBox>
                      <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1A1A1A", margin: "14px 0 4px" }}>{fn.title}</h3>
                      <p style={{ fontSize: 13, fontWeight: 500, color: "#00C9A7", marginBottom: 8 }}>{fn.outcome}</p>
                      <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.65 }}>{fn.desc}</p>
                    </motion.div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── SMS + Dashboard — dark ────────────────────────────────── */}
        <section style={{ background: "#08070E", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill dark>{t.sms.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "white", marginBottom: 48 }}>
                {t.sms.heading}
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.sms.items.map((item, i) => {
                const smsIcons = [
                  <MessageSquare size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <ListOrdered size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <LayoutDashboard size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                ];
                return (
                  <FadeIn key={item.title} delay={i * 80}>
                    <div className="p-7 h-full" style={DARK_CARD}>
                      <IconBox dark>{smsIcons[i]}</IconBox>
                      <h3 style={{ fontSize: 16, fontWeight: 600, color: "white", margin: "16px 0 8px" }}>{item.title}</h3>
                      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{item.desc}</p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Security / Trust ─────────────────────────────────────── */}
        <section style={{ background: "#F5F5F5", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.trust.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 48 }}>
                {t.trust.heading}
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.trust.cards.map((card, i) => {
                const trustIcons = [
                  <Server size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <ShieldOff size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                  <FileCheck size={20} strokeWidth={1.5} style={{ color: "#00C9A7" }} />,
                ];
                return (
                  <FadeIn key={card.title} delay={i * 80}>
                    <div className="card-hover p-8 h-full" style={CARD}>
                      <IconBox>{trustIcons[i]}</IconBox>
                      <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1A1A1A", margin: "16px 0 8px" }}>{card.title}</h3>
                      <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.65 }}>{card.desc}</p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Comparison table ─────────────────────────────────────── */}
        <section style={{ background: "white", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.compare.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 48 }}>
                {t.compare.heading}
              </h2>
            </FadeIn>
            <FadeIn delay={60}>
              {/* Outer card */}
              <div style={{ ...CARD, overflow: "visible", padding: 0, position: "relative" }}>
                {/* "Empfohlen" badge */}
                <div style={{ position: "absolute", top: -14, left: "37.5%", transform: "translateX(-50%)", zIndex: 10 }}>
                  <span style={{ background: "white", color: "#00C9A7", border: "1px solid #00C9A7", borderRadius: 999, padding: "3px 12px", fontSize: 11, fontWeight: 600 }}>
                    {t.compare.recommended}
                  </span>
                </div>
                {/* Floating teal column background */}
                <div style={{
                  position: "absolute",
                  top: -12,
                  bottom: -12,
                  left: "25%",
                  width: "25%",
                  background: "#00C9A7",
                  borderRadius: 16,
                  zIndex: 0,
                }} />
                {/* Table */}
                <div style={{ position: "relative", zIndex: 1, borderRadius: 16, overflow: "hidden" }}>
                  {/* Header */}
                  <div className="grid grid-cols-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
                    <div style={{ padding: "20px 16px", background: "white" }} />
                    {t.compare.cols.map((col, ci) => (
                      <div key={col} className="flex flex-col items-center justify-center" style={{ padding: "20px 8px", background: ci === 0 ? "transparent" : "white", borderLeft: ci > 0 ? "1px solid #F3F4F6" : "none" }}>
                        {ci === 0 ? (
                          <>
                            <div className="flex items-center justify-center mb-1" style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.25)" }}>
                              <span style={{ color: "white", fontWeight: 700, fontSize: 13 }}>J</span>
                            </div>
                            <p style={{ fontWeight: 600, fontSize: 14, color: "white" }}>{col}</p>
                          </>
                        ) : (
                          <p style={{ fontWeight: 500, fontSize: 14, color: "#6B7280" }}>{col}</p>
                        )}
                      </div>
                    ))}
                  </div>
                  {/* Rows */}
                  {t.compare.rows.map((row, ri) => (
                    <div key={row.label} className="grid grid-cols-4" style={{ borderTop: "1px solid #F3F4F6", background: ri % 2 === 0 ? "white" : "#FAFAFA" }}>
                      <div className="flex items-center px-4 py-4" style={{ background: ri % 2 === 0 ? "white" : "#FAFAFA" }}>
                        <p style={{ fontSize: 14, fontWeight: 500, color: "#374151" }}>{row.label}</p>
                      </div>
                      {row.vals.map((val, vi) => (
                        <div key={vi} className="flex items-center justify-center py-4" style={{ borderLeft: vi > 0 ? "1px solid #F3F4F6" : "none", background: vi === 0 ? "transparent" : (ri % 2 === 0 ? "white" : "#FAFAFA") }}>
                          {val === "✓" ? (
                            <div className="flex items-center justify-center" style={{ width: 24, height: 24, borderRadius: "50%", background: vi === 0 ? "rgba(255,255,255,0.25)" : "rgba(0,201,167,0.1)", border: vi === 0 ? "1.5px solid rgba(255,255,255,0.5)" : "none" }}>
                              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 5.5l3 3 5-5" stroke={vi === 0 ? "white" : "#00C9A7"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </div>
                          ) : val === "✗" ? (
                            <div className="flex items-center justify-center" style={{ width: 24, height: 24, borderRadius: "50%", background: "#F3F4F6" }}>
                              <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 1.5l6 6M7.5 1.5l-6 6" stroke="#9CA3AF" strokeWidth="1.4" strokeLinecap="round" /></svg>
                            </div>
                          ) : (
                            <p style={{ fontSize: 13, fontWeight: vi === 0 ? 600 : 400, color: vi === 0 ? "white" : "#9CA3AF" }}>{val}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────── */}
        <section id="faq" style={{ background: "white", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.faq.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 48 }}>
                {t.faq.heading}
              </h2>
            </FadeIn>
            <FadeIn delay={60}>
              <div className="max-w-2xl">
                <div style={{ borderTop: "1px solid #E5E7EB" }}>
                  {t.faq.items.map((item, i) => (
                    <FAQItem key={item.q} q={item.q} a={item.a} initialOpen={i === 0} />
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Pricing ──────────────────────────────────────────────── */}
        <section id="pricing" style={{ background: "#F5F5F5", padding: "96px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6">
            <FadeIn>
              <SectionPill>{t.pricing.pill}</SectionPill>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 48 }}>
                {t.pricing.heading}
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* ROI Calculator */}
              <FadeIn>
                <div className="p-8" style={CARD}>
                  <p style={{ fontSize: 16, fontWeight: 600, color: "#1A1A1A", marginBottom: 4 }}>{t.pricing.roiTitle}</p>
                  <p style={{ fontSize: 13, color: "#9CA3AF", marginBottom: 24, fontStyle: "italic" }}>
                    {t.pricing.roiNote}
                  </p>
                  <div className="flex items-center gap-4 mb-6">
                    <span style={{ fontSize: 13, color: "#6B7280", flexShrink: 0 }}>{t.pricing.missedLabel}</span>
                    <input
                      type="range" min={10} max={150} step={5} value={missedCalls}
                      onChange={e => setMissedCalls(Number(e.target.value))}
                      className="flex-1"
                      style={{ accentColor: "#00C9A7" }}
                    />
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A", width: 32, textAlign: "right" }}>{missedCalls}</span>
                  </div>
                  {(() => {
                    const avgVal = 180, convRate = 0.4;
                    const monthly = Math.round(missedCalls * convRate * avgVal);
                    const annualCost = 399 * 12 + 1000;
                    const netROI = monthly * 12 - annualCost;
                    return (
                      <div className="grid grid-cols-3 gap-4 pt-5" style={{ borderTop: "1px solid #E5E7EB" }}>
                        <div>
                          <p className="font-serif" style={{ fontSize: 22, color: "#00C9A7", lineHeight: 1 }}>CHF {fmt(monthly)}</p>
                          <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 4 }}>{t.pricing.recoveredLabel}</p>
                        </div>
                        <div>
                          <p className="font-serif" style={{ fontSize: 22, color: "#1A1A1A", lineHeight: 1 }}>CHF {fmt(annualCost)}</p>
                          <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 4 }}>{t.pricing.costLabel}</p>
                        </div>
                        <div>
                          <p className="font-serif" style={{ fontSize: 22, color: netROI >= 0 ? "#00C9A7" : "#EF4444", lineHeight: 1 }}>CHF {fmt(netROI)}</p>
                          <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 4 }}>{t.pricing.roiLabel}</p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </FadeIn>
              {/* Pricing card */}
              <FadeIn delay={80}>
                <div style={{ ...CARD, borderTop: "4px solid #00C9A7" }}>
                  <div className="p-8">
                    <p style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>
                      {t.pricing.planLabel}
                    </p>
                    <div style={{ display: "inline-block", background: "#F5F5F5", borderRadius: 8, padding: "6px 12px", fontSize: 13, color: "#6B7280", marginBottom: 16 }}>
                      {t.pricing.setup}
                    </div>
                    <div className="flex items-end gap-1 mb-1">
                      <span style={{ fontSize: 16, color: "#6B7280", fontWeight: 500, marginBottom: 10 }}>{t.pricing.currency}</span>
                      <span className="font-serif" style={{ fontSize: 72, color: "#1A1A1A", lineHeight: 1, letterSpacing: "-0.04em" }}>{t.pricing.price}</span>
                    </div>
                    <p style={{ fontSize: 14, color: "#9CA3AF", marginBottom: 24 }}>{t.pricing.period}</p>
                    <button
                      onClick={() => setModalOpen(true)}
                      className="btn-primary w-full rounded-xl text-white font-semibold"
                      style={{ background: "#00C9A7", fontSize: 15, padding: "14px 0" }}
                    >
                      {t.pricing.cta}
                    </button>
                  </div>
                  <div style={{ borderTop: "1px solid #E5E7EB", padding: "24px 32px" }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>
                      {t.pricing.includesLabel}
                    </p>
                    <ul className="flex flex-col gap-2.5">
                      {t.pricing.includes.map(item => (
                        <li key={item} className="flex items-center gap-2.5">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7l3 3 6-6" stroke="#00C9A7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          <span style={{ fontSize: 13, color: "#374151" }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col gap-2 mt-5 pt-5" style={{ borderTop: "1px solid #F3F4F6" }}>
                      {t.pricing.badges.map(b => (
                        <p key={b} style={{ fontSize: 12, color: "#9CA3AF" }}>✓ {b}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── Final CTA ─────────────────────────────────────────────── */}
        <section id="contact" style={{ background: "#08070E", padding: "96px 0" }}>
          <div className="max-w-[700px] mx-auto px-6 text-center flex flex-col items-center">
            <FadeIn>
              {/* Stats */}
              <div className="flex items-center justify-center gap-12 mb-16">
                {[
                  { val: "24/7", label: lang === "de" ? "Erreichbarkeit" : "Availability" },
                  { val: "<2s", label: lang === "de" ? "Reaktionszeit" : "Response time" },
                  { val: "1 Tag", label: lang === "de" ? "bis Go-live" : "to go live" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <p className="font-sans" style={{ fontSize: "2.2rem", fontWeight: 700, color: "white", lineHeight: 1, letterSpacing: "-0.025em" }}>{s.val}</p>
                    <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{s.label}</p>
                  </div>
                ))}
              </div>
              <h2 className="font-serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.1, letterSpacing: "-0.02em", color: "white", marginBottom: 16 }}>
                {t.finalCta.heading}
              </h2>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: 32, maxWidth: 440 }}>
                {t.finalCta.subtext}
              </p>
              <button
                onClick={() => setModalOpen(true)}
                className="btn-primary font-semibold rounded-xl mb-4"
                style={{ background: "#00C9A7", color: "white", fontSize: 15, padding: "14px 36px" }}
              >
                {t.finalCta.cta}
              </button>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 24 }}>{t.finalCta.formNote}</p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 16 }}>{t.finalCta.trust}</p>
              {emailStatus === "success" ? (
                <div className="flex items-center gap-3 py-4 px-6 rounded-xl max-w-md" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}>
                  <span style={{ color: "#00C9A7", fontSize: 18 }}>✓</span>
                  <div>
                    <p style={{ color: "white", fontWeight: 500, fontSize: 14 }}>{t.finalCta.successTitle}</p>
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 2 }}>{t.finalCta.successSub}</p>
                  </div>
                </div>
              ) : (
                <form
                  className="flex gap-3 w-full max-w-md mb-3"
                  onSubmit={async e => {
                    e.preventDefault();
                    if (!emailValue.includes("@")) return;
                    setEmailStatus("loading");
                    try {
                      const res = await fetch("/api/contact", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ name: emailValue, praxis: "—", email: emailValue, lang }),
                      });
                      if (!res.ok) throw new Error("failed");
                      setEmailStatus("success");
                      setEmailValue("");
                    } catch {
                      setEmailStatus("idle");
                    }
                  }}
                >
                  <input
                    type="email"
                    value={emailValue}
                    onChange={e => setEmailValue(e.target.value)}
                    placeholder={t.finalCta.emailPlaceholder}
                    required
                    className="flex-1 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2"
                    style={{ background: "#1F1F1F", color: "white", border: "1px solid #374151", fontSize: 14 }}
                  />
                  <button
                    type="submit"
                    disabled={emailStatus === "loading"}
                    className="rounded-lg px-5 py-3 text-sm font-semibold text-white shrink-0 transition-colors disabled:opacity-60"
                    style={{ background: "#00C9A7", fontSize: 14 }}
                  >
                    {emailStatus === "loading" ? "..." : t.finalCta.send}
                  </button>
                </form>
              )}
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 8, marginBottom: 8 }}>{t.finalCta.infoNote}</p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                {t.finalCta.or}{" "}
                <a href={`mailto:${t.finalCta.email}`} style={{ color: "rgba(255,255,255,0.6)", textDecoration: "underline" }}>
                  {t.finalCta.email}
                </a>
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────────────── */}
        <footer style={{ background: "#F5F5F5", borderTop: "1px solid #E5E7EB", padding: "32px 0" }}>
          <div className="max-w-[1100px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center" style={{ width: 24, height: 24, borderRadius: 6, background: "#00C9A7" }}>
                <span style={{ color: "white", fontWeight: 700, fontSize: 12 }}>J</span>
              </div>
              <span className="font-serif" style={{ fontSize: 16, color: "#1A1A1A" }}>jana</span>
              <span style={{ fontSize: 12, color: "#9CA3AF", marginLeft: 8 }}>— {t.footer.tagline}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {t.footer.links.map(link => (
                <a key={link.label} href={link.href} style={{ fontSize: 13, color: "#6B7280", textDecoration: "none" }} className="hover:text-gray-900 transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="text-center md:text-right">
              <p style={{ fontSize: 12, color: "#9CA3AF" }}>{t.footer.founder}</p>
              <p style={{ fontSize: 12, color: "#9CA3AF" }}>Zürich, Schweiz</p>
              <p style={{ fontSize: 12, color: "#9CA3AF" }}>{t.footer.rights}</p>
            </div>
          </div>
        </footer>

      </div>

      <DemoModal open={modalOpen} onClose={() => setModalOpen(false)} lang={lang} />
    </>
  );
}
