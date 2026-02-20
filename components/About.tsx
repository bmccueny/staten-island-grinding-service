export default function About() {
  return (
    <section
      id="about"
      className="sec"
      style={{
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="inner">
        <div className="grid-2col" style={{ alignItems: "center" }}>
          {/* Visual */}
          <div
            style={{
              position: "relative",
              aspectRatio: "4/3",
              backgroundColor: "var(--bg-3)",
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "flex-end",
              padding: 28,
              overflow: "hidden",
            }}
          >
            {/* Grid texture */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
                opacity: 0.4,
              }}
            />
            {/* Orange top bar */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: 4,
                backgroundColor: "var(--accent)",
              }}
            />
            <div style={{ position: "relative" }}>
              <p
                style={{
                  fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                  fontSize: "clamp(48px, 8vw, 80px)",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  color: "var(--text)",
                  lineHeight: 0.85,
                  letterSpacing: "-0.02em",
                }}
              >
                Hand
                <br />
                <span style={{ color: "var(--accent)" }}>Crafted</span>
                <br />
                Edge.
              </p>
            </div>
            <p
              style={{
                position: "absolute",
                bottom: 16,
                right: 16,
                fontSize: 10,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "var(--text-3)",
              }}
            >
              Est. 2024
            </p>
          </div>

          {/* Text */}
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
              Our Story
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 5vw, 64px)",
                textTransform: "uppercase",
                color: "var(--text)",
                lineHeight: 0.95,
                letterSpacing: "-0.01em",
                marginBottom: 28,
              }}
            >
              Sharpened
              <br />
              by Hand.
            </h2>
            <p
              style={{
                fontSize: 15,
                color: "var(--text-2)",
                lineHeight: 1.8,
                marginBottom: 18,
              }}
            >
              Staten Island Grinding Service was born from a simple belief: a sharp knife is a safe
              knife, and every home cook and professional chef deserves results that match what
              the blade was designed to do.
            </p>
            <p
              style={{
                fontSize: 15,
                color: "var(--text-2)",
                lineHeight: 1.8,
                marginBottom: 36,
              }}
            >
              We&apos;re local. We sharpen by hand — not by machine. And we come to you.
            </p>

            {/* Values */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                ["Local & Trusted", "Born and raised on Staten Island."],
                ["Precision by Hand", "Every blade sharpened individually — no shortcuts."],
                ["Doorstep Service", "Free pickup and delivery, island-wide."],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  style={{
                    display: "flex",
                    gap: 16,
                    padding: "16px 0",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      width: 3,
                      flexShrink: 0,
                      backgroundColor: "var(--accent)",
                      alignSelf: "stretch",
                    }}
                  />
                  <div>
                    <p
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--text)",
                        marginBottom: 4,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {title}
                    </p>
                    <p style={{ fontSize: 13, color: "var(--text-2)" }}>{desc}</p>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: "1px solid var(--border)" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
