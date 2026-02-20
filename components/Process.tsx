"use client";

const steps = [
  {
    num: "01",
    title: "Book a Pickup",
    description:
      "Fill out the form with your address and what needs sharpening. We confirm a pickup window within hours.",
  },
  {
    num: "02",
    title: "We Sharpen",
    description:
      "Blades are sharpened by hand using professional whetstones — the same methods used by master craftsmen.",
  },
  {
    num: "03",
    title: "Delivered Back",
    description:
      "Within 24–48 hours, your knives are returned razor-sharp, wrapped safely, at your door.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="sec"
      style={{
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="inner">
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
            marginBottom: 64,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 11,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 16,
                fontWeight: 600,
              }}
            >
              Simple Process
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 6vw, 72px)",
                textTransform: "uppercase",
                color: "var(--text)",
                lineHeight: 0.95,
                letterSpacing: "-0.01em",
              }}
            >
              How It
              <br />
              Works.
            </h2>
          </div>
          <a
            href="#contact"
            style={{
              display: "inline-block",
              backgroundColor: "var(--accent)",
              color: "#000",
              fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "12px 24px",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            Get Started
          </a>
        </div>

        {/* Steps */}
        <div className="grid-steps">
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                padding: "40px 0",
                paddingRight: 32,
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                  fontSize: "clamp(64px, 10vw, 100px)",
                  fontWeight: 800,
                  color: "var(--accent)",
                  lineHeight: 1,
                  marginBottom: 20,
                  opacity: 0.25,
                }}
              >
                {step.num}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                  fontSize: "clamp(20px, 3vw, 28px)",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "var(--text)",
                  marginBottom: 14,
                }}
              >
                {step.title}
              </h3>
              <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.7 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
