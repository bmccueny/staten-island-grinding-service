const testimonials = [
  {
    name: "Maria C.",
    location: "St. George",
    quote:
      "I've been cooking professionally for 15 years and these are the sharpest my knives have ever been. Seamless pickup — didn't leave my apartment.",
  },
  {
    name: "Tony R.",
    location: "Tottenville",
    quote:
      "Garden shears and hoe came back like new. Honestly didn't think they could be saved. Turnaround was less than 24 hours.",
  },
  {
    name: "Diane M.",
    location: "Annadale",
    quote:
      "My husband's Japanese knives came back absolutely perfect. You can tell these people know what they're doing.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="sec"
      style={{
        backgroundColor: "var(--bg-2)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="inner">
        {/* Header */}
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
          Customer Reviews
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
            marginBottom: 48,
          }}
        >
          What People
          <br />
          Are Saying.
        </h2>

        {/* Cards */}
        <div className="grid-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              style={{
                backgroundColor: "var(--bg-2)",
                padding: "32px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: 4 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="var(--accent)">
                    <path d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.43L7 8.885l-3.09 1.615.59-3.43L2 4.635l3.455-.505L7 1z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.7, flex: 1 }}>
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Attribution */}
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 18 }}>
                <p
                  style={{
                    fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                    fontSize: 15,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "var(--text)",
                  }}
                >
                  {t.name}
                </p>
                <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>
                  {t.location}, Staten Island
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
