"use client";

const EXPERIENCES = [
  { icon: "💼", title: "Investor Matchmaking", desc: "Curated 1:1 meetings between startups, scale-ups, and active fintech investors. Maximum ROI, zero wasted time.", tag: "Exclusive" },
  { icon: "🎤", title: "Startup Pitch Access", desc: "Selected startups pitch live to a room of investors, bankers, and enterprise buyers. The spotlight you deserve.", tag: "Competitive" },
  { icon: "🌟", title: "VIP Networking Lounge", desc: "An exclusive lounge for verified CXOs and senior delegates. Conversations that don't happen at regular conferences.", tag: "VIP Only" },
  { icon: "🏆", title: "Awards & Recognition", desc: "BANKSPACE Awards celebrate the year's most impactful innovators, banks, and fintech leaders across India.", tag: "Prestigious" },
  { icon: "🍸", title: "Cocktail Networking", desc: "Premium cocktail dinner with India's most influential banking and fintech minds. Relationships built over great conversations.", tag: "Premium" },
  { icon: "🔒", title: "Closed-Door Roundtables", desc: "Intimate, off-the-record discussions on regulation, digital banking strategy, and the future of Indian finance.", tag: "Invite Only" },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      style={{
        padding: "100px 24px",
        background: "var(--dark-accent)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative orbs */}
      <div style={{ position: "absolute", top: "-100px", left: "-100px", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(255,91,0,0.07) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-50px", right: "5%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(0,30,108,0.25) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label section-label-white">
            <span>✨</span> The Experience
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
            This Is Not Just a Conference.{" "}
            <span className="gradient-text">It&apos;s an Experience.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "17px", maxWidth: "560px", margin: "0 auto" }}>
            Every touchpoint is designed for one thing — creating exceptional value for every delegate.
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
          {EXPERIENCES.map((exp, i) => (
            <div
              key={exp.title}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "36px 28px",
                transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = i % 3 === 0
                  ? "rgba(255,91,0,0.1)"
                  : i % 3 === 1
                  ? "rgba(0,30,108,0.3)"
                  : "rgba(255,91,0,0.08)";
                el.style.borderColor = i % 2 === 0 ? "#FF5B00" : "rgba(0,47,160,0.8)";
                el.style.transform = "translateY(-8px)";
                el.style.boxShadow = i % 2 === 0
                  ? "0 24px 60px rgba(255,91,0,0.15), 0 0 0 1px rgba(255,91,0,0.2)"
                  : "0 24px 60px rgba(0,30,108,0.3)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.background = "rgba(255,255,255,0.04)";
                el.style.borderColor = "rgba(255,255,255,0.08)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Tag */}
              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  background: i % 2 === 0 ? "rgba(255,91,0,0.15)" : "rgba(0,47,160,0.3)",
                  border: `1px solid ${i % 2 === 0 ? "rgba(255,91,0,0.3)" : "rgba(0,47,160,0.5)"}`,
                  borderRadius: "100px",
                  padding: "3px 12px",
                  fontSize: "11px",
                  fontWeight: 700,
                  color: i % 2 === 0 ? "#FF5B00" : "#6B9FD4",
                  letterSpacing: "0.5px",
                }}
              >
                {exp.tag}
              </div>

              {/* Icon */}
              <div style={{ fontSize: "44px", marginBottom: "20px" }}>{exp.icon}</div>

              <h3
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: "20px",
                  color: "white",
                  marginBottom: "12px",
                  lineHeight: 1.3,
                }}
              >
                {exp.title}
              </h3>

              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "15px", lineHeight: 1.7 }}>
                {exp.desc}
              </p>

              {/* Bottom accent line */}
              <div
                style={{
                  marginTop: "24px",
                  height: "2px",
                  background: i % 2 === 0
                    ? "linear-gradient(90deg, #FF5B00, transparent)"
                    : "linear-gradient(90deg, #002FA0, transparent)",
                  borderRadius: "2px",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
