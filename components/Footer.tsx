"use client";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#000",
        borderTop: "1px solid #1a1a1a",
        padding: "56px 20px 36px",
      }}
    >
      <div className="inner">
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 40,
            paddingBottom: 40,
            borderBottom: "1px solid #1a1a1a",
          }}
        >
          {/* Brand */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                fontWeight: 800,
                fontSize: 18,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 10,
              }}
            >
              SI Grinding
            </p>
            <p style={{ fontSize: 13, color: "#444", lineHeight: 1.7 }}>
              Professional knife &amp; tool sharpening.
              <br />
              Staten Island, NY · Est. 2024
            </p>
          </div>

          {/* Nav */}
          <div>
            <p
              style={{
                fontSize: 10,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#333",
                marginBottom: 14,
                fontWeight: 600,
              }}
            >
              Navigate
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  style={{
                    fontSize: 13,
                    color: "#555",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    letterSpacing: "0.04em",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{
                fontSize: 10,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#333",
                marginBottom: 14,
                fontWeight: 600,
              }}
            >
              Contact
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Staten Island, NY 10301", "(718) 555-0123", "hello@sigrindingnow.com"].map(
                (line) => (
                  <p key={line} style={{ fontSize: 13, color: "#555", lineHeight: 1.6 }}>
                    {line}
                  </p>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            paddingTop: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <p style={{ fontSize: 12, color: "#333" }}>
            &copy; {new Date().getFullYear()} Staten Island Grinding Service. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: "#222" }}>Made on Staten Island</p>
        </div>
      </div>
    </footer>
  );
}
