"use client";

const PARTNERS = [
  "HDFC Bank",
  "ICICI Bank",
  "Kotak Mahindra",
  "SBI",
  "Axis Bank",
  "RazorPay",
  "PhonePe",
  "Paytm",
  "Zerodha",
  "PolicyBazaar",
  "BankBazaar",
  "Pine Labs",
];

export default function TrustSection() {
  return (
    <section
      id="trust"
      style={{
        padding: "80px 24px",
        background: "var(--light-gray)",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          className="reveal"
          style={{ textAlign: "center", marginBottom: "50px" }}
        >
          <div className="section-label section-label-blue">
            <span>⭐</span> Powered By Leaders
          </div>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(26px, 4vw, 42px)",
              color: "var(--blue-primary)",
              lineHeight: 1.2,
            }}
          >
            Powered by Leaders Across{" "}
            <span className="gradient-text">Banking & FinTech</span>
          </h2>
        </div>

        {/* Ticker */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Fade masks */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: "120px",
              background:
                "linear-gradient(90deg, var(--light-gray), transparent)",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "120px",
              background:
                "linear-gradient(-90deg, var(--light-gray), transparent)",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              display: "flex",
              gap: "32px",
              animation: "scrollTicker 30s linear infinite",
              width: "max-content",
            }}
          >
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: "160px",
                  height: "70px",
                  background: "white",
                  border: "1px solid rgba(0,30,108,0.1)",
                  borderRadius: "12px",
                  padding: "12px 24px",
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "var(--blue-primary)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  transition: "all 0.3s",
                  whiteSpace: "nowrap",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "#FF5B00";
                  el.style.boxShadow = "0 4px 20px rgba(255,91,0,0.15)";
                  el.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(0,30,108,0.1)";
                  el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)";
                  el.style.transform = "translateY(0)";
                }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "24px",
            marginTop: "60px",
          }}
        >
          {[
            { num: "200+", label: "Industry Delegates", icon: "👥" },
            { num: "20+", label: "World-Class Speakers", icon: "🎤" },
            { num: "10+", label: "Power Sessions", icon: "⚡" },
            { num: "₹50Cr+", label: "Investment Potential", icon: "💰" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "28px 24px",
                textAlign: "center",
                border: "1px solid rgba(0,30,108,0.08)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "#FF5B00";
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = "0 12px 40px rgba(255,91,0,0.12)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(0,30,108,0.08)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.04)";
              }}
            >
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>
                {stat.icon}
              </div>
              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 900,
                  fontSize: "36px",
                  color: "var(--blue-primary)",
                  lineHeight: 1,
                  marginBottom: "8px",
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  color: "var(--gray-600)",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scrollTicker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
