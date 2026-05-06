"use client";

import { useEffect, useRef, useState } from "react";

const sponsors = [
  { name: "State Bank of India", tier: "Platinum", logo: "SBI", bg: "#001E6C", color: "#fff" },
  { name: "HDFC Bank", tier: "Gold", logo: "HDFC", bg: "#004C8F", color: "#fff" },
  { name: "RazorPay", tier: "Gold", logo: "RZP", bg: "#FF5B00", color: "#fff" },
  { name: "Sequoia Capital", tier: "Silver", logo: "SEQ", bg: "#001E6C", color: "#fff" },
  { name: "ICICI Bank", tier: "Silver", logo: "ICICI", bg: "#FF5B00", color: "#fff" },
  { name: "Kotak Mahindra", tier: "Bronze", logo: "KMB", bg: "#c8102e", color: "#fff" },
];

const tierConfig: Record<
  string,
  { label: string; dividerColor: string; badgeBg: string; badgeText: string; badgeBorder: string }
> = {
  Platinum: {
    label: "Platinum Sponsors",
    dividerColor: "#001E6C",
    badgeBg: "rgba(0,30,108,0.08)",
    badgeText: "#001E6C",
    badgeBorder: "rgba(0,30,108,0.2)",
  },
  Gold: {
    label: "Gold Sponsors",
    dividerColor: "#FF5B00",
    badgeBg: "rgba(255,91,0,0.08)",
    badgeText: "#FF5B00",
    badgeBorder: "rgba(255,91,0,0.25)",
  },
  Silver: {
    label: "Silver Sponsors",
    dividerColor: "#6b7280",
    badgeBg: "rgba(107,114,128,0.08)",
    badgeText: "#6b7280",
    badgeBorder: "rgba(107,114,128,0.2)",
  },
  Bronze: {
    label: "Bronze Sponsors",
    dividerColor: "#b45309",
    badgeBg: "rgba(180,83,9,0.08)",
    badgeText: "#b45309",
    badgeBorder: "rgba(180,83,9,0.2)",
  },
};

function SponsorCard({
  sponsor,
  index,
}: {
  sponsor: (typeof sponsors)[0];
  index: number;
}) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), index * 80 + 100);
    return () => clearTimeout(timer);
  }, [index]);

  const tier = tierConfig[sponsor.tier];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? hovered
            ? "translateY(-6px)"
            : "translateY(0)"
          : "translateY(14px)",
        transition: "opacity 0.5s ease, transform 0.35s cubic-bezier(0.16,1,0.3,1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        cursor: "default",
      }}
    >
      {/* Logo pill */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 18,
          background: sponsor.bg,
          color: sponsor.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800,
          fontSize: 14,
          letterSpacing: "0.04em",
          boxShadow: hovered
            ? `0 12px 28px ${sponsor.bg}55`
            : `0 4px 12px ${sponsor.bg}30`,
          transition: "box-shadow 0.3s ease",
          border: "3px solid white",
        }}
      >
        {sponsor.logo}
      </div>

      {/* Name */}
      <span
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 600,
          fontSize: 13,
          color: "#001E6C",
          textAlign: "center",
          maxWidth: 90,
          lineHeight: 1.3,
        }}
      >
        {sponsor.name}
      </span>

      {/* Tier badge */}
      <span
        style={{
          padding: "3px 10px",
          borderRadius: 100,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "'Outfit', sans-serif",
          background: tier.badgeBg,
          color: tier.badgeText,
          border: `1px solid ${tier.badgeBorder}`,
        }}
      >
        {sponsor.tier}
      </span>
    </div>
  );
}

export default function SponsorTitleLogo() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const grouped = ["Platinum", "Gold", "Silver", "Bronze"].map((tier) => ({
    tier,
    sponsors: sponsors.filter((s) => s.tier === tier),
    cfg: tierConfig[tier],
  }));

  return (
    <div
      style={{
        marginTop: "60px",
        borderTop: "1px solid rgba(0,30,108,0.08)",
        paddingTop: "60px",
        opacity: mounted ? 1 : 0,
        transition: "opacity 0.8s ease 0.2s",
      }}
    >
      {/* Section heading */}
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600,
            fontSize: 11,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#FF5B00",
            marginBottom: 10,
          }}
        >
          🏆 Proudly Supported By
        </p>
        <h3
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(22px, 3vw, 36px)",
            color: "#001E6C",
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          Our{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #FF5B00, #FF8C42)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Sponsors
          </span>
        </h3>
      </div>

      {/* Tiers */}
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        {grouped.map(({ tier, sponsors: tierSponsors, cfg }) => {
          if (!tierSponsors.length) return null;
          return (
            <div key={tier} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
              {/* Tier divider */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, width: "100%", maxWidth: 560 }}>
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background: `linear-gradient(90deg, transparent, ${cfg.dividerColor}30)`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 700,
                    fontSize: 11,
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: cfg.dividerColor,
                    opacity: 0.7,
                  }}
                >
                  {cfg.label}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background: `linear-gradient(90deg, ${cfg.dividerColor}30, transparent)`,
                  }}
                />
              </div>

              {/* Cards */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 28,
                }}
              >
                {tierSponsors.map((s, i) => (
                  <SponsorCard key={s.name} sponsor={s} index={i} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div style={{ textAlign: "center", marginTop: 48 }}>
        <div
          style={{
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(0,30,108,0.12), transparent)",
            marginBottom: 24,
          }}
        />
        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            color: "#9ca3af",
            fontSize: 13,
            marginBottom: 14,
            fontWeight: 500,
          }}
        >
          Interested in sponsoring this event?
        </p>
        <a
          href="#contact"
          style={{
            display: "inline-block",
            padding: "10px 24px",
            borderRadius: 100,
            background: "linear-gradient(135deg, #001E6C, #002FA0)",
            color: "white",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: "0.05em",
            textDecoration: "none",
            boxShadow: "0 4px 16px rgba(0,30,108,0.2)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.boxShadow =
              "0 8px 24px rgba(0,30,108,0.35)";
            (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.boxShadow =
              "0 4px 16px rgba(0,30,108,0.2)";
            (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
          }}
        >
          Become a Sponsor →
        </a>
      </div>
    </div>
  );
}