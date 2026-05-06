"use client";

import { useState } from "react";

const SESSIONS = [
  {
    time: "4:00 PM",
    title: "Opening Ceremony",
    type: "ceremony",
    desc: "Grand welcome by the Founding Team and Conference Host. Setting the stage for India's financial future.",
    speaker: "Conference Host",
    duration: "45 min",
  },
  {
    time: "4:45 PM",
    title: "Keynote: Banking 2030",
    type: "keynote",
    desc: "Where is banking headed in the next decade? An bold, data-driven vision of the bank of the future.",
    speaker: "Keynote Speaker TBA",
    duration: "30 min",
  },
  {
    time: "5:15 PM",
    title: "Banks vs FinTech vs BigTech",
    type: "panel",
    desc: "The power struggle for the financial services customer is intensifying. Who will win? Industry leaders debate.",
    speaker: "Panel Discussion",
    duration: "45 min",
  },
  {
    time: "6:00 PM",
    title: "Human + Digital Customer Experience",
    type: "talk",
    desc: "How do you deliver warmth at scale? A masterclass in building emotional loyalty through digital channels.",
    speaker: "CX Innovation Leader",
    duration: "30 min",
  },
  {
    time: "6:30 PM",
    title: "AI Cybersecurity & Fraud Prevention",
    type: "talk",
    desc: "Next-gen threat landscapes, deepfake fraud, and real-time AI defense mechanisms in modern banking.",
    speaker: "Cybersecurity Expert",
    duration: "45 min",
  },
  {
    time: "7:15 PM",
    title: "AI + Workforce Transformation",
    type: "panel",
    desc: "How banks are reskilling 100,000+ employees for the AI era. The talent blueprint every CHRO needs.",
    speaker: "HR & AI Leaders",
    duration: "30 min",
  },
  {
    time: "7:45 PM",
    title: "Banking + InsurTech Ecosystems",
    type: "talk",
    desc: "The convergence of financial protection and banking creating the next generation of financial wellness.",
    speaker: "InsurTech Innovator",
    duration: "15 min",
  },
  {
    time: "8:00 PM",
    title: "Open Banking & Embedded Finance",
    type: "panel",
    desc: "API-first strategies, UPI 3.0 possibilities, and how embedded finance is rewriting every industry.",
    speaker: "FinTech Panel",
    duration: "30 min",
  },
  {
    time: "8:30 PM",
    title: "Wealth & Capital Markets Innovation",
    type: "talk",
    desc: "Democratizing investments through AI-driven WealthTech — from robo-advisors to fractional assets.",
    speaker: "WealthTech Pioneer",
    duration: "30 min",
  },
  {
    time: "9:00 PM",
    title: "Dinner + Cocktail Networking",
    type: "networking",
    desc: "The real conversations happen here. Connect with 100+ CXOs, investors, and fintech founders in an exclusive setting.",
    speaker: "All Delegates",
    duration: "Open",
  },
];

const TYPE_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  ceremony: { bg: "rgba(255,91,0,0.15)", text: "#FF5B00", label: "Opening" },
  keynote:  { bg: "rgba(255,91,0,0.15)", text: "#FF5B00", label: "Keynote" },
  panel:    { bg: "rgba(0,47,160,0.15)", text: "#4A7FD4", label: "Panel" },
  talk:     { bg: "rgba(0,30,108,0.12)", text: "#6B9FD4", label: "Session" },
  networking: { bg: "rgba(34,197,94,0.12)", text: "#22C55E", label: "Networking" },
};

export default function AgendaSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section
      id="agenda"
      style={{ padding: "100px 24px", background: "var(--light-gray)" }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label section-label-blue">
            <span>📅</span> Event Agenda
          </div>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(28px, 4vw, 50px)",
              color: "var(--blue-primary)",
              lineHeight: 1.15,
              marginBottom: "16px",
            }}
          >
            June 6, 2026 —{" "}
            <span className="gradient-text">Full Day Schedule</span>
          </h2>
          <p style={{ color: "var(--gray-600)", fontSize: "17px" }}>
            New Delhi · 4 PM Onwards · Invite Only
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "24px",
              top: 0,
              bottom: 0,
              width: "2px",
              background:
                "linear-gradient(180deg, #FF5B00 0%, #001E6C 50%, #FF5B00 100%)",
              borderRadius: "2px",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {SESSIONS.map((session, i) => {
              const typeStyle = TYPE_COLORS[session.type];
              const isOpen = expanded === i;

              return (
                <div
                  key={i}
                  className="reveal"
                  style={{ paddingLeft: "60px", position: "relative" }}
                >
                  {/* Timeline dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "16px",
                      top: "28px",
                      width: "18px",
                      height: "18px",
                      background: session.type === "networking" || session.type === "keynote"
                        ? "#FF5B00"
                        : "white",
                      border: "3px solid #FF5B00",
                      borderRadius: "50%",
                      boxShadow: "0 0 12px rgba(255,91,0,0.4)",
                      zIndex: 1,
                    }}
                  />

                  {/* Card */}
                  <div
                    onClick={() => setExpanded(isOpen ? null : i)}
                    style={{
                      background: "white",
                      border: `1px solid ${isOpen ? "#FF5B00" : "rgba(0,30,108,0.1)"}`,
                      borderRadius: "16px",
                      padding: "20px 24px",
                      cursor: "pointer",
                      transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
                      boxShadow: isOpen
                        ? "0 8px 32px rgba(255,91,0,0.12)"
                        : "0 2px 12px rgba(0,0,0,0.04)",
                    }}
                    onMouseEnter={(e) => {
                      if (!isOpen) {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,91,0,0.4)";
                        (e.currentTarget as HTMLDivElement).style.transform = "translateX(4px)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isOpen) {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,30,108,0.1)";
                        (e.currentTarget as HTMLDivElement).style.transform = "translateX(0)";
                      }
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "16px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "16px", flex: 1 }}>
                        {/* Time */}
                        <div
                          style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 800,
                            fontSize: "15px",
                            color: "#FF5B00",
                            whiteSpace: "nowrap",
                            minWidth: "70px",
                          }}
                        >
                          {session.time}
                        </div>

                        {/* Type badge */}
                        <span
                          style={{
                            padding: "3px 12px",
                            background: typeStyle.bg,
                            color: typeStyle.text,
                            borderRadius: "100px",
                            fontSize: "11px",
                            fontWeight: 700,
                            letterSpacing: "0.5px",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {typeStyle.label}
                        </span>

                        {/* Title */}
                        <h3
                          style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 700,
                            fontSize: "16px",
                            color: "var(--blue-primary)",
                            lineHeight: 1.3,
                            flex: 1,
                          }}
                        >
                          {session.title}
                        </h3>
                      </div>

                      {/* Expand toggle */}
                      <div
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          background: isOpen
                            ? "#FF5B00"
                            : "rgba(0,30,108,0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: isOpen ? "white" : "var(--blue-primary)",
                          fontSize: "16px",
                          fontWeight: 700,
                          transition: "all 0.3s",
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                          flexShrink: 0,
                        }}
                      >
                        +
                      </div>
                    </div>

                    {/* Expanded content */}
                    {isOpen && (
                      <div
                        style={{
                          marginTop: "16px",
                          paddingTop: "16px",
                          borderTop: "1px solid rgba(0,30,108,0.08)",
                        }}
                      >
                        <p
                          style={{
                            color: "var(--gray-600)",
                            fontSize: "15px",
                            lineHeight: 1.7,
                            marginBottom: "12px",
                          }}
                        >
                          {session.desc}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            gap: "20px",
                            flexWrap: "wrap",
                          }}
                        >
                          <span style={{ color: "var(--gray-400)", fontSize: "13px" }}>
                            👤 {session.speaker}
                          </span>
                          <span style={{ color: "var(--gray-400)", fontSize: "13px" }}>
                            ⏱ {session.duration}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
