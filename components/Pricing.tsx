"use client";

const prices = [
  { item: "Kitchen Knife", price: "$8" },
  { item: "Chef's Knife (8\"–12\")", price: "$10" },
  { item: "Bread Knife (serrated)", price: "$9" },
  { item: "Paring Knife", price: "$7" },
  { item: "Scissors / Shears", price: "$7" },
  { item: "Garden Pruner / Lopper", price: "$12" },
  { item: "Hoe / Spade Edge", price: "$15" },
  { item: "Hunting / Fillet Knife", price: "$10" },
  { item: "Japanese Knife", price: "$14" },
  { item: "Cleaver", price: "$12" },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="sec"
      style={{
        backgroundColor: "var(--bg-2)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="inner-sm">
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
          Transparent Pricing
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
            marginBottom: 16,
          }}
        >
          Flat Rate.
          <br />
          No Surprises.
        </h2>
        <p style={{ fontSize: 14, color: "var(--text-2)", marginBottom: 48 }}>
          You pay per item — no matter how dull.
        </p>

        {/* Table */}
        <div style={{ borderTop: "1px solid var(--border)" }}>
          {prices.map((row, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "18px 0",
                borderBottom: "1px solid var(--border)",
                gap: 16,
              }}
            >
              <span style={{ fontSize: 14, color: "var(--text-2)" }}>{row.item}</span>
              <span
                style={{
                  fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: "var(--accent)",
                  letterSpacing: "0.02em",
                  flexShrink: 0,
                }}
              >
                {row.price}
              </span>
            </div>
          ))}
        </div>

        {/* Note */}
        <div
          style={{
            marginTop: 28,
            padding: "18px 20px",
            backgroundColor: "var(--bg-3)",
            borderLeft: "3px solid var(--accent)",
            fontSize: 13,
            color: "var(--text-2)",
            lineHeight: 1.6,
          }}
        >
          <strong style={{ color: "var(--text)" }}>Minimum order: 3 items.</strong>{" "}
          Free pickup &amp; delivery within Staten Island.
        </div>

        {/* CTA */}
        <div style={{ marginTop: 40 }}>
          <a
            href="#contact"
            style={{
              display: "inline-block",
              backgroundColor: "var(--accent)",
              color: "#000",
              fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "13px 28px",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Book Your Pickup
          </a>
        </div>
      </div>
    </section>
  );
}
