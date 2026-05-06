"use client";

const THEMES = [
  {
    icon: "🤖",
    title: "AI-First Banking",
    desc: "Generative AI, machine learning, and intelligent automation reshaping credit, compliance, and customer engagement.",
    color: "#FF5B00",
  },
  {
    icon: "🔗",
    title: "Open Banking & Embedded Finance",
    desc: "API-driven ecosystems enabling finance at the point of need — from super apps to B2B platforms.",
    color: "#001E6C",
  },
  {
    icon: "🛡️",
    title: "Cybersecurity & Fraud Prevention",
    desc: "Real-time threat intelligence, deepfake fraud detection, and zero-trust architecture in financial services.",
    color: "#FF5B00",
  },
  {
    icon: "✨",
    title: "Human + Digital CX",
    desc: "Blending empathy with technology to create hyper-personalized, contextual banking experiences.",
    color: "#001E6C",
  },
  {
    icon: "⚔️",
    title: "FinTech vs BigTech",
    desc: "The battle for financial services supremacy — who will own the customer relationship in 2030?",
    color: "#FF5B00",
  },
  {
    icon: "📈",
    title: "WealthTech & Investment Innovation",
    desc: "Democratizing wealth management through robo-advisory, fractional investing, and AI portfolio management.",
    color: "#001E6C",
  },
  {
    icon: "🏥",
    title: "Banking + InsurTech Ecosystems",
    desc: "Cross-industry collaboration creating seamless protection and financial wellness platforms.",
    color: "#FF5B00",
  },
  {
    icon: "🚀",
    title: "Future Workforce Transformation",
    desc: "Reskilling, AI-augmented teams, and the new talent architecture for banks of the future.",
    color: "#001E6C",
  },
];

export default function ThemesSection() {
  return (
    <section
      id="themes"
      style={{
        padding: "100px 24px",
        background: "var(--dark-accent)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "800px",
          background:
            "radial-gradient(ellipse, rgba(0,30,108,0.4) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: "10%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(255,91,0,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label section-label-white">
            <span>💡</span> Key Themes
          </div>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(28px, 4vw, 50px)",
              color: "white",
              lineHeight: 1.15,
              marginBottom: "16px",
            }}
          >
            The Conversations That Will{" "}
            <span className="gradient-text">Shape Finance</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: "17px",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Eight power-packed themes. One room. Unlimited possibilities.
          </p>
        </div>

        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {THEMES.map((theme) => (
            <div
              key={theme.title}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "32px 28px",
                transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                const isOrange = theme.color === "#FF5B00";
                el.style.background = isOrange
                  ? "rgba(255,91,0,0.1)"
                  : "rgba(0,30,108,0.3)";
                el.style.borderColor = theme.color;
                el.style.transform = "translateY(-8px)";
                el.style.boxShadow = isOrange
                  ? "0 20px 50px rgba(255,91,0,0.2), 0 0 0 1px rgba(255,91,0,0.3)"
                  : "0 20px 50px rgba(0,30,108,0.3), 0 0 0 1px rgba(0,47,160,0.3)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = "rgba(255,255,255,0.04)";
                el.style.borderColor = "rgba(255,255,255,0.08)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Glow corner */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "80px",
                  height: "80px",
                  background: `radial-gradient(circle at top right, ${theme.color}20, transparent 70%)`,
                  borderRadius: "0 20px 0 0",
                }}
              />
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>
                {theme.icon}
              </div>
              <h3
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  color: "white",
                  marginBottom: "12px",
                  lineHeight: 1.3,
                }}
              >
                {theme.title}
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.55)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                }}
              >
                {theme.desc}
              </p>
              <div
                style={{
                  marginTop: "20px",
                  height: "3px",
                  background: theme.color,
                  borderRadius: "2px",
                  width: "40px",
                  opacity: 0.7,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
