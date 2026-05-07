"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const sponsors = [
  { name: "Founder Connect", tier: "Delegate", logo: "/sponsor/founderConnect.png", objectFit: `contain` },
  { name: "Aarambh", tier: "Networking", logo: "/sponsor/aarambh-Photoroom.png", objectFit: `contain` },
  { name: "Tkthive", tier: "Ticketing", logo: "/sponsor/tkthive.png", objectFit: `contain`, color: "#fff" },
//   { name: "Sequoia Capital", tier: "Silver", logo: "SEQ", bg: "#001E6C", color: "#fff" },
//   { name: "ICICI Bank", tier: "Silver", logo: "ICICI", bg: "#FF5B00", color: "#fff" },
//   { name: "Kotak Mahindra", tier: "Bronze", logo: "KMB", bg: "#c8102e", color: "#fff" },
  
];

const tierConfig: Record<string, { badgeBg: string; badgeText: string; badgeBorder: string }> = {
  Delegate: {
    badgeBg: "rgba(0,30,108,0.08)",
    badgeText: "#001E6C",
    badgeBorder: "rgba(0,30,108,0.2)",
  },
  Networking: {
    badgeBg: "rgba(255,91,0,0.08)",
    badgeText: "#FF5B00",
    badgeBorder: "rgba(255,91,0,0.25)",
  },
  Ticketing: {
    badgeBg: "rgba(255,91,0,0.08)",
    badgeText: "#FF5B00",
    badgeBorder: "rgba(255,91,0,0.25)",
  },
  Silver: {
    badgeBg: "rgba(107,114,128,0.08)",
    badgeText: "#6b7280",
    badgeBorder: "rgba(107,114,128,0.2)",
  },
  Bronze: {
    badgeBg: "rgba(180,83,9,0.08)",
    badgeText: "#b45309",
    badgeBorder: "rgba(180,83,9,0.2)",
  },
};

function SponsorCard({ sponsor, index }: { sponsor: (typeof sponsors)[0]; index: number }) {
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
        transform: visible ? (hovered ? "translateY(-6px)" : "translateY(0)") : "translateY(14px)",
        transition: "opacity 0.5s ease, transform 0.35s cubic-bezier(0.16,1,0.3,1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1px",
        cursor: "default",
      }}
    >
      {/* Logo */}
      {/* Logo */}
      <div
        style={{
          width: 150,
          height: 100,
          borderRadius: 18,
        //   background: sponsor.bg,
        //   color: sponsor.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        //   boxShadow: hovered
        //     ? `0 12px 28px ${sponsor.bg}55`
        //     : `0 4px 12px ${sponsor.bg}30`,
          transition: "box-shadow 0.3s ease",
          border: "3px solid white",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {sponsor.logo.startsWith("/") ? (
          <Image
            src={sponsor.logo}
            alt={sponsor.name}
            fill
            style={{
              objectFit: sponsor.objectFit as any,
            //   padding: "10px",
            }}
          />
        ) : (
          <span>{sponsor.logo}</span>
        )}
      </div>

      {/* Name */}
      {/* <span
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
      </span> */}

      {/* Tier badge below name */}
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

      {/* All sponsor cards flat — no tier section dividers */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 36,
        }}
      >
        {sponsors.map((s, i) => (
          <SponsorCard key={s.name} sponsor={s} index={i} />
        ))}
      </div>
    </div>
  );
}