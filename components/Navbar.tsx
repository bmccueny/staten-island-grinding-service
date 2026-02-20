"use client";

import { useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "rgba(10,10,10,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 20px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: "0.05em",
            color: "var(--accent)",
            textDecoration: "none",
          }}
        >
          SI GRINDING
        </a>

        {/* Desktop links — display controlled by .nav-links CSS class */}
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-2)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-2)")}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA — display controlled by .nav-cta CSS class */}
        <a
          href="#contact"
          className="nav-cta"
          style={{
            backgroundColor: "var(--accent)",
            color: "#000",
            fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "8px 20px",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Book Pickup
        </a>

        {/* Hamburger — display controlled by .nav-hamburger CSS class */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="nav-hamburger"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 8,
          }}
        >
          <span
            style={{
              display: "block",
              width: 24,
              height: 1.5,
              backgroundColor: "var(--text)",
              transition: "transform 0.3s",
              transform: open ? "rotate(45deg) translateY(6.5px)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: 24,
              height: 1.5,
              backgroundColor: "var(--text)",
              transition: "opacity 0.3s",
              opacity: open ? 0 : 1,
              marginTop: 5,
            }}
          />
          <span
            style={{
              display: "block",
              width: 24,
              height: 1.5,
              backgroundColor: "var(--text)",
              transition: "transform 0.3s",
              transform: open ? "rotate(-45deg) translateY(-6.5px)" : "none",
              marginTop: 5,
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            backgroundColor: "var(--bg-2)",
            borderTop: "1px solid var(--border)",
            padding: "28px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 0,
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                fontWeight: 700,
                fontSize: 32,
                letterSpacing: "0.03em",
                textTransform: "uppercase",
                color: "var(--text)",
                textDecoration: "none",
                padding: "12px 0",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            style={{
              display: "block",
              marginTop: 24,
              backgroundColor: "var(--accent)",
              color: "#000",
              fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "14px 0",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Book Pickup
          </a>
        </div>
      )}
    </header>
  );
}
