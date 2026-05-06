"use client";

const PILLARS = [
  {
    icon: "🏦",
    title: "Banking Transformation",
    desc: "A new era of banking is here. From branch-first to digital-first, institutions are rebuilding from the core — powered by data, AI, and customer obsession.",
  },
  {
    icon: "🤖",
    title: "AI-Driven Finance",
    desc: "Artificial intelligence is no longer optional. It&apos;s the engine behind risk, compliance, personalization, and next-gen credit decisioning.",
  },
  {
    icon: "💡",
    title: "FinTech Innovation",
    desc: "Challengers. Disruptors. Enablers. The fintech ecosystem is evolving from competition to collaboration — and creating unprecedented value.",
  },
  {
    icon: "🤝",
    title: "Collaboration Ecosystem",
    desc: "The future belongs to those who build together. Banks, fintechs, regulators, and investors must co-create the architecture of tomorrow&apos;s finance.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        padding: "100px 24px",
        background: "white",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left content */}
          <div className="reveal-left">
            <div className="section-label">
              <span>🌐</span> About The Event
            </div>

            <h2
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(30px, 4vw, 52px)",
                color: "var(--blue-primary)",
                lineHeight: 1.1,
                marginBottom: "24px",
              }}
            >
              India&apos;s Most Exclusive{" "}
              <span className="gradient-text">Banking & FinTech</span> Summit
            </h2>

            <div className="divider-orange" />

            <p
              style={{
                color: "var(--gray-600)",
                fontSize: "17px",
                lineHeight: 1.8,
                marginBottom: "20px",
              }}
            >
              BANKSPACE INDIA 2026 is a curated, invite-only leadership summit
              designed for the financial industry&apos;s most forward-thinking minds.
              It&apos;s not just a conference — it&apos;s a decision-making room for
              India&apos;s financial future.
            </p>

            <p
              style={{
                color: "var(--gray-600)",
                fontSize: "17px",
                lineHeight: 1.8,
                marginBottom: "36px",
              }}
            >
              With handpicked delegates spanning C-suite banking executives,
              fintech disruptors, institutional investors, and regulatory
              leaders — every conversation at BANKSPACE creates real impact.
            </p>

            <div
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <a href="#register" className="btn-primary">
                Apply To Attend →
              </a>
              <a href="https://wa.me/917300515769?text=Please%20send%20the%20agenda" className="btn-dark">
                View Agenda
              </a>
            </div>
          </div>

          {/* Right: Pillar cards */}
          <div
            className="reveal-right"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.title}
                style={{
                  background:
                    i % 2 === 0
                      ? "linear-gradient(135deg, #001E6C, #002FA0)"
                      : "white",
                  border: i % 2 === 0
                    ? "none"
                    : "1px solid rgba(0,30,108,0.1)",
                  borderRadius: "20px",
                  padding: "28px 22px",
                  transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  if (i % 2 === 0) {
                    el.style.background =
                      "linear-gradient(135deg, #FF5B00, #FF7A30)";
                    el.style.transform = "translateY(-6px)";
                    el.style.boxShadow = "0 20px 40px rgba(255,91,0,0.3)";
                  } else {
                    el.style.background = "var(--light-gray)";
                    el.style.borderColor = "#FF5B00";
                    el.style.transform = "translateY(-6px)";
                    el.style.boxShadow = "0 20px 40px rgba(255,91,0,0.1)";
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  if (i % 2 === 0) {
                    el.style.background =
                      "linear-gradient(135deg, #001E6C, #002FA0)";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  } else {
                    el.style.background = "white";
                    el.style.borderColor = "rgba(0,30,108,0.1)";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }
                }}
              >
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>
                  {pillar.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: "16px",
                    color: i % 2 === 0 ? "white" : "var(--blue-primary)",
                    marginBottom: "10px",
                    lineHeight: 1.3,
                  }}
                >
                  {pillar.title}
                </h3>
                <p
                  style={{
                    color: i % 2 === 0 ? "rgba(255,255,255,0.75)" : "var(--gray-600)",
                    fontSize: "13px",
                    lineHeight: 1.6,
                  }}
                  dangerouslySetInnerHTML={{ __html: pillar.desc }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 50px !important; }
        }
      `}</style>
    </section>
  );
}
