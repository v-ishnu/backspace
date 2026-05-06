"use client";

import { useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TrustSection from "./components/TrustSection";
import AboutSection from "./components/AboutSection";
import ThemesSection from "./components/ThemesSection";
import AgendaSection from "./components/AgendaSection";
import SpeakersSection from "./components/SpeakersSection";
import WhyAttendSection from "./components/WhyAttendSection";
import ExperienceSection from "./components/ExperienceSection";
import SponsorshipSection from "./components/SponsorshipSection";
import RegistrationSection from "./components/RegistrationSection";
import Footer from "./components/Footer";

export default function Home() {
  // Scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    const targets = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Navbar />
      <HeroSection />
      <TrustSection />
      <AboutSection />
      <ThemesSection />
      {/* <AgendaSection /> */}
      <SpeakersSection />
      <WhyAttendSection />
      <ExperienceSection />
      <SponsorshipSection />
      <RegistrationSection />
      <Footer />

      {/* Sticky floating CTA */}
      <div
        id="sticky-cta"
        style={{
          position: "fixed",
          bottom: "28px",
          right: "28px",
          zIndex: 999,
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "flex-end",
        }}
      >
        <a
          href="#register"
          className="btn-primary animate-pulse-glow"
          style={{
            fontSize: "14px",
            padding: "12px 24px",
            borderRadius: "50px",
            boxShadow: "0 8px 32px rgba(255,91,0,0.4)",
          }}
        >
          🎟️ Apply Now
        </a>
        <a
          href="#sponsors"
          style={{
            fontSize: "12px",
            padding: "8px 18px",
            borderRadius: "50px",
            background: "rgba(0,10,35,0.9)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "rgba(255,255,255,0.8)",
            textDecoration: "none",
            backdropFilter: "blur(12px)",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600,
            transition: "all 0.3s",
            display: "inline-block",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = "#FF5B00";
            (e.currentTarget as HTMLAnchorElement).style.color = "#FF5B00";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.15)";
            (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.8)";
          }}
        >
          Sponsor Deck
        </a>
      </div>
    </main>
  );
}
