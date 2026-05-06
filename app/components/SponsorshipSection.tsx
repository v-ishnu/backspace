"use client";

// const TIERS = [
//   {
//     name: "Title Sponsor",
//     badge: "👑",
//     highlight: true,
//     price: "Premium",
//     color: "#FF5B00",
//     perks: [
//       "Exclusive naming rights of the event",
//       "Stage time – 15 min keynote slot",
//       "Logo on all marketing materials",
//       "10 VIP delegate passes",
//       "Full-page profile in event brochure",
//       "Premium exhibitor booth",
//       "Social media campaign co-branding",
//       "Post-event lead database",
//     ],
//   },
//   {
//     name: "Powered By",
//     badge: "⚡",
//     highlight: false,
//     price: "High Value",
//     color: "#001E6C",
//     perks: [
//       "Co-branding on event stage backdrop",
//       "10-min speaking opportunity",
//       "8 VIP delegate passes",
//       "Exhibitor booth (premium location)",
//       "Logo on event website & emails",
//       "Social media mentions (10+ posts)",
//       "Post-event attendee list",
//     ],
//   },
//   {
//     name: "Associate Sponsor",
//     badge: "🌐",
//     highlight: false,
//     price: "Strategic",
//     color: "#001E6C",
//     perks: [
//       "Brand presence at the event",
//       "5 delegate passes",
//       "Standard exhibitor space",
//       "Logo on website & print collateral",
//       "Social media mention (5 posts)",
//       "Networking session access",
//     ],
//   },
//   {
//     name: "Networking Partner",
//     badge: "🤝",
//     highlight: false,
//     price: "Targeted",
//     color: "#FF5B00",
//     perks: [
//       "Brand visibility at networking dinner",
//       "3 delegate passes",
//       "Logo on cocktail networking area",
//       "Social media mention (3 posts)",
//       "Website listing",
//     ],
//   },
// ];

const BENEFITS = [
  { icon: "📡", title: "Brand Exposure", desc: "Reach 100+ CXOs & decision-makers in a single room." },
  { icon: "🎯", title: "Decision-Maker Access", desc: "Direct conversations with banking & fintech leaders." },
  { icon: "📊", title: "Lead Generation", desc: "Qualified leads from your exact target audience." },
  { icon: "🧠", title: "Thought Leadership", desc: "Speaking & content opportunities that build authority." },
  { icon: "🔗", title: "Networking ROI", desc: "One partnership closed here can 10x your investment." },
];

export default function SponsorshipSection() {
  return (
    <section
      id="sponsors"
      style={{ padding: "100px 24px", background: "white", position: "relative", overflow: "hidden" }}
    >
      {/* Decorative gradient */}
      <div style={{ position: "absolute", top: 0, right: 0, width: "500px", height: "500px", background: "radial-gradient(circle at top right, rgba(255,91,0,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "24px" }}>
          <div className="section-label section-label-blue">
            <span>🏆</span> Sponsorship
          </div>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(28px, 4vw, 52px)",
              color: "var(--blue-primary)",
              lineHeight: 1.1,
              marginBottom: "16px",
            }}
          >
            More Than Visibility.{" "}
            <span className="gradient-text">It&apos;s Strategic Positioning.</span>
          </h2>
          <p style={{ color: "var(--gray-600)", fontSize: "17px", maxWidth: "600px", margin: "0 auto 50px" }}>
            Align your brand with India&apos;s premier fintech summit and unlock direct access to the decision-makers shaping the future of finance.
          </p>
        </div>

        {/* Benefits strip */}
        <div
          className="reveal"
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "70px",
          }}
        >
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 24px",
                background: "var(--light-gray)",
                borderRadius: "12px",
                border: "1px solid rgba(0,30,108,0.08)",
                transition: "all 0.3s",
                cursor: "default",
                flex: "1 1 180px",
                maxWidth: "240px",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "#FF5B00";
                el.style.background = "rgba(255,91,0,0.04)";
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(0,30,108,0.08)";
                el.style.background = "var(--light-gray)";
                el.style.transform = "translateY(0)";
              }}
            >
              <span style={{ fontSize: "24px" }}>{b.icon}</span>
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "14px", color: "var(--blue-primary)" }}>{b.title}</div>
                <div style={{ color: "var(--gray-600)", fontSize: "12px", lineHeight: 1.4, marginTop: "2px" }}>{b.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tier cards */}
        {/* <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "24px",
            marginBottom: "60px",
          }}
        >
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              style={{
                background: tier.highlight
                  ? "linear-gradient(135deg, #FF5B00, #FF7A30)"
                  : "white",
                border: tier.highlight
                  ? "none"
                  : "1px solid rgba(0,30,108,0.1)",
                borderRadius: "24px",
                padding: "36px 28px",
                transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
                cursor: "default",
                position: "relative",
                boxShadow: tier.highlight
                  ? "0 20px 60px rgba(255,91,0,0.3)"
                  : "0 4px 20px rgba(0,0,0,0.04)",
                transform: tier.highlight ? "scale(1.03)" : "scale(1)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = tier.highlight ? "scale(1.06)" : "translateY(-8px)";
                if (!tier.highlight) {
                  el.style.borderColor = tier.color;
                  el.style.boxShadow = `0 20px 50px ${tier.color}18`;
                }
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = tier.highlight ? "scale(1.03)" : "translateY(0)";
                if (!tier.highlight) {
                  el.style.borderColor = "rgba(0,30,108,0.1)";
                  el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.04)";
                }
              }}
            >
              {tier.highlight && (
                <div
                  style={{
                    position: "absolute",
                    top: "-12px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "var(--blue-primary)",
                    color: "white",
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "1.5px",
                    padding: "4px 16px",
                    borderRadius: "100px",
                    whiteSpace: "nowrap",
                  }}
                >
                  MOST POPULAR
                </div>
              )}

              <div style={{ fontSize: "36px", marginBottom: "12px" }}>{tier.badge}</div>
              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 900,
                  fontSize: "22px",
                  color: tier.highlight ? "white" : "var(--blue-primary)",
                  marginBottom: "4px",
                }}
              >
                {tier.name}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: tier.highlight ? "rgba(255,255,255,0.7)" : tier.color,
                  marginBottom: "24px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                {tier.price}
              </div>

              <div style={{ height: "1px", background: tier.highlight ? "rgba(255,255,255,0.2)" : "rgba(0,30,108,0.08)", marginBottom: "24px" }} />

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                {tier.perks.map((perk) => (
                  <li
                    key={perk}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      color: tier.highlight ? "rgba(255,255,255,0.9)" : "var(--gray-600)",
                      fontSize: "14px",
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: tier.highlight ? "white" : tier.color, fontWeight: 800, marginTop: "1px", flexShrink: 0 }}>✓</span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div> */}

        {/* CTA */}
        <div className="reveal" style={{ textAlign: "center" }}>
          <p style={{ color: "var(--gray-600)", fontSize: "16px", marginBottom: "24px" }}>
            Ready to position your brand at the forefront of India&apos;s fintech revolution?
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/917300515769?text=Please%20send%20Sponsorship%20Deck!!"
              className="btn-primary"
              style={{ fontSize: "16px", padding: "16px 36px" }}
            >
              Download Sponsorship Deck →
            </a>
            <a
              href="tel:+919355214750"
              className="btn-dark"
              style={{ fontSize: "16px", padding: "16px 36px" }}
            >
              Talk to Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
