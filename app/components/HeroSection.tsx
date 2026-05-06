"use client";

import { useEffect, useRef, useState } from "react";

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(36px, 5vw, 64px)",
          color: "white",
          lineHeight: 1,
          textShadow: "0 0 30px rgba(255,91,0,0.5)",
          minWidth: "80px",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "12px",
          padding: "16px 20px",
          backdropFilter: "blur(10px)",
        }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <div
        style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "2px",
          textTransform: "uppercase",
          marginTop: "10px",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function Particle({
  style,
}: {
  style: React.CSSProperties;
}) {
  return <div className="particle" style={style} />;
}

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Countdown to June 6, 2026 4PM IST
  useEffect(() => {
    const target = new Date("2026-06-06T16:00:00+05:30").getTime();

    const tick = () => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      color: string;
    }[] = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -Math.random() * 0.8 - 0.2,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.6 + 0.2,
        color: Math.random() > 0.5 ? "#FF5B00" : "#4A90D9",
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          p.color === "#FF5B00"
            ? `rgba(255,91,0,${p.alpha})`
            : `rgba(74,144,217,${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      });

      // Draw connecting lines
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((q) => {
          const dist = Math.sqrt((p.x - q.x) ** 2 + (p.y - q.y) ** 2);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(255,255,255,${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #000A20 0%, #001240 30%, #001E6C 60%, #0A1F3F 100%)",
        overflow: "hidden",
      }}
    >
      {/* Canvas particles */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          zIndex: 1,
        }}
      />

      {/* Orange glow orb */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(255,91,0,0.15) 0%, transparent 70%)",
          zIndex: 1,
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(0,47,160,0.2) 0%, transparent 70%)",
          zIndex: 1,
          borderRadius: "50%",
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "140px 24px 80px",
          width: "100%",
        }}
      >
        {/* Event badge */}
        <div
          className="animate-fadeInUp"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "rgba(255,91,0,0.1)",
            border: "1px solid rgba(255,91,0,0.4)",
            borderRadius: "100px",
            padding: "8px 20px",
            marginBottom: "28px",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              background: "#FF5B00",
              borderRadius: "50%",
              display: "inline-block",
              animation: "pulse-glow 2s ease infinite",
            }}
          />
          <span
            style={{
              color: "#FF5B00",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            June 6, 2026 · New Delhi, India
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="animate-fadeInUp"
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(36px, 6vw, 88px)",
            color: "white",
            lineHeight: 1.05,
            marginBottom: "24px",
            maxWidth: "900px",
            animationDelay: "0.1s",
          }}
        >
          Where India&apos;s{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #FF5B00, #FF9A50)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Financial Future
          </span>{" "}
          is Decided
        </h1>

        {/* Tagline */}
        <p
          className="animate-fadeInUp"
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 600,
            fontSize: "clamp(20px, 3vw, 32px)",
            color: "rgba(255,255,255,0.7)",
            marginBottom: "8px",
            letterSpacing: "0.5px",
            animationDelay: "0.15s",
          }}
        >
          Idea. Innovation. Impact.
        </p>

        {/* Description */}
        <p
          className="animate-fadeInUp"
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "clamp(15px, 2vw, 18px)",
            lineHeight: 1.7,
            maxWidth: "680px",
            marginBottom: "40px",
            animationDelay: "0.2s",
          }}
        >
          BANKSPACE INDIA 2026 brings together banking leaders, fintech
          innovators, investors, and decision-makers shaping the next era of
          finance.
        </p>

        {/* Event Meta */}
        <div
          className="animate-fadeInUp"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "40px",
            animationDelay: "0.25s",
          }}
        >
          {[
            { icon: "📅", text: "6 June 2026" },
            { icon: "📍", text: "New Delhi, India" },
            { icon: "🕓", text: "4 PM Onwards" },
          ].map((item) => (
            <div
              key={item.text}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "rgba(255,255,255,0.85)",
                fontSize: "15px",
                fontWeight: 500,
              }}
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div
          className="animate-fadeInUp"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "60px",
            animationDelay: "0.3s",
          }}
        >
          <a href="#register" className="btn-primary" style={{ fontSize: "16px", padding: "16px 36px" }}>
            Apply To Attend →
          </a>
          <a href="#sponsors" className="btn-secondary" style={{ fontSize: "16px", padding: "16px 36px" }}>
            Become A Sponsor
          </a>
        </div>

        {/* Stats */}
        <div
          className="animate-fadeInUp"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            marginBottom: "70px",
            animationDelay: "0.35s",
          }}
        >
          {[
            { num: "100+", label: "Delegates" },
            { num: "20+", label: "Speakers" },
            { num: "10+", label: "Sessions" },
            { num: "CXOs", label: "· FinTech · Investors" },
          ].map((stat) => (
            <div
              key={stat.num}
              style={{
                borderLeft: "3px solid #FF5B00",
                paddingLeft: "16px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 800,
                  fontSize: "28px",
                  color: "white",
                  lineHeight: 1,
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "13px",
                  fontWeight: 500,
                  marginTop: "4px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Countdown */}
        <div className="animate-fadeInUp" style={{ animationDelay: "0.4s" }}>
          <div
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Event Starts In
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <CountdownUnit value={timeLeft.days} label="Days" />
            <div
              style={{
                color: "#FF5B00",
                fontSize: "40px",
                fontWeight: 800,
                alignSelf: "center",
                lineHeight: 1,
              }}
            >
              :
            </div>
            <CountdownUnit value={timeLeft.hours} label="Hours" />
            <div
              style={{
                color: "#FF5B00",
                fontSize: "40px",
                fontWeight: 800,
                alignSelf: "center",
                lineHeight: 1,
              }}
            >
              :
            </div>
            <CountdownUnit value={timeLeft.minutes} label="Minutes" />
            <div
              style={{
                color: "#FF5B00",
                fontSize: "40px",
                fontWeight: 800,
                alignSelf: "center",
                lineHeight: 1,
              }}
            >
              :
            </div>
            <CountdownUnit value={timeLeft.seconds} label="Seconds" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          animation: "float 3s ease-in-out infinite",
        }}
      >
        <div
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </div>
        <div
          style={{
            width: "24px",
            height: "40px",
            border: "2px solid rgba(255,255,255,0.2)",
            borderRadius: "12px",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "4px",
              height: "8px",
              background: "#FF5B00",
              borderRadius: "2px",
              position: "absolute",
              top: "6px",
              left: "50%",
              transform: "translateX(-50%)",
              animation: "float 1.5s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
