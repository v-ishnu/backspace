"use client";
import SponsorTitleLogo from "./SponsorTitle";

const SPEAKERS = [
  { name: "Arun Sharma", title: "Chief Digital Officer", company: "State Bank of India", initials: "AS", color: "#001E6C" },
  { name: "Priya Mehta", title: "Founder & CEO", company: "FinTech Unicorn", initials: "PM", color: "#FF5B00" },
  { name: "Rajesh Kumar", title: "Managing Director", company: "HDFC Bank", initials: "RK", color: "#001E6C" },
  { name: "Sneha Iyer", title: "Head of AI & Innovation", company: "ICICI Bank", initials: "SI", color: "#FF5B00" },
  { name: "Vikram Nair", title: "Partner", company: "Sequoia Capital India", initials: "VN", color: "#001E6C" },
  { name: "Ananya Rao", title: "Chief Risk Officer", company: "Axis Bank", initials: "AR", color: "#FF5B00" },
  { name: "Mohit Jain", title: "VP – Open Banking", company: "RazorPay", initials: "MJ", color: "#001E6C" },
  { name: "Kavita Sood", title: "Director – Digital Assets", company: "Kotak Mahindra", initials: "KS", color: "#FF5B00" },
];

export default function SpeakersSection() {
  return (
    <section
      id="speakers"
      style={{ padding: "100px 24px", background: "white" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="section-label section-label-blue">
            <span>🎤</span> Speakers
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
            Voices That Shape{" "}
            <span className="gradient-text">India&apos;s Finance Future</span>
          </h2>
          <p style={{ color: "var(--gray-600)", fontSize: "17px", maxWidth: "520px", margin: "0 auto" }}>
            Industry-defining leaders, innovators, and investors — all in one room.
          </p>
        </div>

        {/* Speaker grid */}
        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "24px",
            marginBottom: "50px",
          }}
        >
          {SPEAKERS.map((speaker) => (
            <div
              key={speaker.name}
              style={{
                background: "white",
                border: "1px solid rgba(0,30,108,0.1)",
                borderRadius: "20px",
                padding: "32px 24px",
                textAlign: "center",
                transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = "translateY(-8px)";
                el.style.borderColor = "#FF5B00";
                el.style.boxShadow = "0 20px 50px rgba(255,91,0,0.12)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = "translateY(0)";
                el.style.borderColor = "rgba(0,30,108,0.1)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Background gradient accent */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "80px",
                  background: `linear-gradient(135deg, ${speaker.color}15, transparent)`,
                }}
              />

              {/* Avatar */}
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${speaker.color}, ${speaker.color}BB)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  fontSize: "24px",
                  color: "white",
                  border: "4px solid white",
                  boxShadow: `0 8px 24px ${speaker.color}40`,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {speaker.initials}
              </div>

              <h3
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: "17px",
                  color: "var(--blue-primary)",
                  marginBottom: "6px",
                }}
              >
                {speaker.name}
              </h3>
              <p
                style={{
                  color: "#FF5B00",
                  fontSize: "13px",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
              >
                {speaker.title}
              </p>
              <p
                style={{
                  color: "var(--gray-600)",
                  fontSize: "13px",
                  fontWeight: 500,
                  marginBottom: "16px",
                }}
              >
                {speaker.company}
              </p>

              {/* LinkedIn */}
              <a
                href="#"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 16px",
                  background: "rgba(0,30,108,0.06)",
                  borderRadius: "100px",
                  color: "var(--blue-primary)",
                  fontSize: "12px",
                  fontWeight: 700,
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "var(--blue-primary)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "white";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,30,108,0.06)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--blue-primary)";
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
                LinkedIn
              </a>
            </div>
          ))}
        </div>

        {/* Coming soon banner */}
        <div
          className="reveal"
          style={{
            background: "linear-gradient(135deg, #001E6C, #002FA0)",
            borderRadius: "20px",
            padding: "40px",
            textAlign: "center",
            border: "1px solid rgba(255,91,0,0.2)",
          }}
        >
          <div style={{ fontSize: "40px", marginBottom: "12px" }}>🔮</div>
          <h3
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 800,
              fontSize: "24px",
              color: "white",
              marginBottom: "8px",
            }}
          >
            More Speakers Being Announced
          </h3>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "16px", marginBottom: "24px" }}>
            We are curating India&apos;s finest banking and fintech thought leaders. Stay tuned.
          </p>
          <a href="#register" className="btn-primary">
            Get Speaker Updates →
          </a>
        </div>

        <div className="reveal">
          <SponsorTitleLogo />
        </div>

      </div>
      
    </section>
  );
}
