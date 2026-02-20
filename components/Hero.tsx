"use client";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      {/* ── Background video ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      >
        <source src="/knife-sharpening.mp4" type="video/mp4" />
      </video>

      {/* ── Dark overlay — keeps text readable over video ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0.3) 100%)",
          zIndex: 1,
        }}
      />

      {/* ── Subtle grid texture on top of overlay ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* ── Desktop accent line ── */}
      <div className="hero-line" style={{ zIndex: 3 }} />

      {/* ── Hero content ── */}
      <div
        className="sec inner"
        style={{
          position: "relative",
          zIndex: 4,
          paddingTop: 120,
          width: "100%",
        }}
      >
        {/* Eyebrow */}
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 28,
            fontWeight: 600,
          }}
        >
          Staten Island · Est. 2024
        </p>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(52px, 12vw, 160px)",
            lineHeight: 0.9,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            color: "var(--text)",
            marginBottom: 40,
          }}
        >
          Razor
          <br />
          <span style={{ color: "var(--accent)" }}>Sharp</span>
          <br />
          Results.
        </h1>

        {/* Divider */}
        <div
          style={{
            width: 48,
            height: 2,
            backgroundColor: "rgba(255,255,255,0.25)",
            marginBottom: 24,
          }}
        />

        {/* Sub */}
        <p
          style={{
            fontSize: "clamp(14px, 2vw, 17px)",
            color: "rgba(255,255,255,0.65)",
            marginBottom: 40,
            maxWidth: 480,
            lineHeight: 1.65,
          }}
        >
          Professional knife &amp; tool sharpening — picked up and delivered
          right to your door. Every time.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingBottom: 80 }}>
          <a
            href="#contact"
            style={{
              display: "inline-block",
              backgroundColor: "var(--accent)",
              color: "#000",
              fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(13px, 2vw, 15px)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "13px 28px",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Book a Pickup
          </a>
          <a
            href="#pricing"
            style={{
              display: "inline-block",
              backgroundColor: "transparent",
              color: "#fff",
              fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(13px, 2vw, 15px)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "13px 28px",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.35)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.7)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)")}
          >
            See Pricing
          </a>
        </div>
      </div>

      {/* ── Scroll indicator — desktop only ── */}
      <div className="scroll-indicator" style={{ zIndex: 4 }}>
        <span
          style={{
            fontSize: 10,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.3)",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
        <div style={{ width: 1, height: 60, backgroundColor: "rgba(255,255,255,0.15)" }} />
      </div>
    </section>
  );
}
