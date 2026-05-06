"use client";

const REASONS = [
  { icon: "🤝", title: "Exclusive Networking", desc: "Connect face-to-face with 100+ handpicked CXOs, founders, investors, and regulators in a curated, intimate setting." },
  { icon: "👑", title: "CXO-Level Access", desc: "Rare access to C-suite banking executives who rarely attend general conferences. Every conversation counts." },
  { icon: "💰", title: "Investment Opportunities", desc: "Meet active investors and VCs seeking the next fintech breakthrough. Pitch, connect, and close deals." },
  { icon: "🧠", title: "Industry Insights", desc: "Gain exclusive, forward-looking intelligence on regulatory shifts, technology trends, and market movements." },
  { icon: "🌐", title: "Collaboration Opportunities", desc: "Find your next enterprise partner, technology vendor, or distribution alliance in one high-trust environment." },
  { icon: "🚀", title: "Career Growth", desc: "Visibility among India's most influential financial leaders. One connection here can change your career trajectory." },
  { icon: "🔮", title: "Future Banking Trends", desc: "Leave with a clear roadmap of where banking and finance is headed — before your competitors even know." },
];

export default function WhyAttendSection() {
  return (
    <section
      id="why-attend"
      style={{ padding: "100px 24px", background: "var(--light-gray)" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label section-label-blue">
            <span>🎯</span> Why Attend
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
            7 Reasons You Cannot{" "}
            <span className="gradient-text">Miss This</span>
          </h2>
          <p style={{ color: "var(--gray-600)", fontSize: "17px", maxWidth: "540px", margin: "0 auto" }}>
            BANKSPACE INDIA 2026 is not just an event. It&apos;s a career-defining moment.
          </p>
        </div>

        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {REASONS.map((reason, i) => (
            <div
              key={reason.title}
              style={{
                background: "white",
                borderRadius: "20px",
                padding: "32px 28px",
                border: "1px solid rgba(0,30,108,0.08)",
                transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
                cursor: "default",
                display: "flex",
                gap: "20px",
                alignItems: "flex-start",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "#FF5B00";
                el.style.transform = "translateY(-6px)";
                el.style.boxShadow = "0 20px 50px rgba(255,91,0,0.1)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(0,30,108,0.08)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: i % 2 === 0
                    ? "linear-gradient(135deg, #001E6C, #002FA0)"
                    : "linear-gradient(135deg, #FF5B00, #FF7A30)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  flexShrink: 0,
                  boxShadow: i % 2 === 0
                    ? "0 8px 20px rgba(0,30,108,0.2)"
                    : "0 8px 20px rgba(255,91,0,0.2)",
                }}
              >
                {reason.icon}
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: "17px",
                    color: "var(--blue-primary)",
                    marginBottom: "8px",
                    lineHeight: 1.3,
                  }}
                >
                  {reason.title}
                </h3>
                <p style={{ color: "var(--gray-600)", fontSize: "14px", lineHeight: 1.7 }}>
                  {reason.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div
          className="reveal"
          style={{
            marginTop: "60px",
            textAlign: "center",
          }}
        >
          <a href="#register" className="btn-primary" style={{ fontSize: "16px", padding: "18px 48px" }}>
            Secure My Seat →
          </a>
        </div>
      </div>
    </section>
  );
}
