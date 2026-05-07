"use client";

const PERKS = [
  { icon: "💺", title: "Only 100 Seats", desc: "This is an intimate, curated event. Once it's full — it's full." },
  { icon: "🐦", title: "Early Bird Access", desc: "First confirmed attendees get priority seating & exclusive pre-event roundtable access." },
  { icon: "📋", title: "Application-Based Entry", desc: "Every delegate is reviewed to maintain the quality of conversations and networking." },
];

export default function RegistrationSection() {
  return (
    <section
      id="register"
      style={{
        padding: "100px 24px",
        background: "linear-gradient(135deg, #000A20 0%, #001240 40%, #001E6C 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background elements */}
      <div style={{ position: "absolute", top: "-100px", right: "-100px", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(255,91,0,0.12) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-80px", left: "5%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(0,47,160,0.3) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

      {/* Background grid */}
      <div
        style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1, textAlign: "center" }}>
        {/* Badge */}
        <div
          className="reveal"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "rgba(255,91,0,0.15)",
            border: "1px solid rgba(255,91,0,0.4)",
            borderRadius: "100px",
            padding: "8px 24px",
            marginBottom: "32px",
          }}
        >
          <span style={{ width: "8px", height: "8px", background: "#FF5B00", borderRadius: "50%", display: "inline-block", animation: "pulse-glow 2s ease infinite" }} />
          <span style={{ color: "#FF5B00", fontSize: "12px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>
            Limited Invite-Only Access
          </span>
        </div>

        <h2
          className="reveal"
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(32px, 5vw, 64px)",
            color: "white",
            lineHeight: 1.05,
            marginBottom: "20px",
          }}
        >
          Secure Your Seat at{" "}
          <span className="gradient-text">India&apos;s Most Exclusive</span>{" "}
          Fintech Summit
        </h2>

        <p
          className="reveal"
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "18px",
            lineHeight: 1.7,
            marginBottom: "50px",
            maxWidth: "620px",
            margin: "0 auto 50px",
          }}
        >
          Applications are reviewed on a first-come basis. Only 100 seats available for India&apos;s most impactful banking and fintech event of 2026.
        </p>

        {/* Perks */}
        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginBottom: "50px",
          }}
        >
          {PERKS.map((perk) => (
            <div
              key={perk.title}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                padding: "28px 24px",
                backdropFilter: "blur(10px)",
                transition: "all 0.3s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(255,91,0,0.4)";
                el.style.background = "rgba(255,91,0,0.08)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(255,255,255,0.1)";
                el.style.background = "rgba(255,255,255,0.05)";
                el.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "36px", marginBottom: "12px" }}>{perk.icon}</div>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "17px", color: "white", marginBottom: "8px" }}>
                {perk.title}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", lineHeight: 1.6 }}>
                {perk.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Urgency indicator */}
        <div
          className="reveal"
          style={{
            background: "rgba(255,91,0,0.1)",
            border: "1px solid rgba(255,91,0,0.25)",
            borderRadius: "12px",
            padding: "16px 28px",
            marginBottom: "36px",
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ color: "#FF5B00", fontSize: "20px" }}>⚡</span>
          <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", fontWeight: 600 }}>
            Seats filling fast — applications reviewed within 48 hours
          </span>
        </div>

        {/* CTA buttons */}
        <div
          className="reveal"
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
        >
          <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    window.open(
      "https://www.tkthive.com/events/bankspace-india-2026-2026-06-05",
      "_blank",
      "width=1100,height=700,top=100,left=200,resizable=yes,scrollbars=yes"
    );
  }}
  className="btn-primary"
  style={{ fontSize: "17px", padding: "18px 48px" }}
>
  Apply Now →
</a>
          {/* <a
            href="mailto:attend@bankspaceindia.com?subject=Reserve My Spot – BANKSPACE INDIA 2026"
            className="btn-secondary"
            style={{ fontSize: "17px", padding: "18px 48px" }}
          >
            Reserve Your Spot
          </a> */}
        </div>

        {/* Footnote */}
        <p
          className="reveal"
          style={{ color: "rgba(255,255,255,0.35)", fontSize: "13px", marginTop: "24px" }}
        >
          Applications are free. Entry is curated and invite-based. June 6, 2026 · New Delhi
        </p>
      </div>
    </section>
  );
}
