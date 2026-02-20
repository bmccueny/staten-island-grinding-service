"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "We cover all of Staten Island — St. George to Tottenville. If you're just outside our zone, reach out and we'll work something out.",
  },
  {
    q: "How long does sharpening take?",
    a: "Most orders are returned within 24–48 hours. We'll confirm your delivery window when we pick up.",
  },
  {
    q: "What's the minimum order?",
    a: "Minimum of 3 items per pickup — this keeps pricing low for everyone.",
  },
  {
    q: "How should I package my knives?",
    a: "Wrap each knife in a dish towel or newspaper and place them in a bag or box. We'll handle proper wrapping on the return.",
  },
  {
    q: "Do you sharpen serrated knives?",
    a: "Yes. Bread knives and serrated blades are done with a specialized tapered rod. Same price as standard kitchen knives.",
  },
  {
    q: "Are my knives safe during transport?",
    a: "Absolutely. We take full care wrapping and transporting blades, and we're fully insured.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="sec"
      style={{
        backgroundColor: "var(--bg)",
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
          Questions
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
          FAQ
        </h2>

        {/* Accordion */}
        <div>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderTop: "1px solid var(--border)" }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "22px 0",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                    fontSize: "clamp(16px, 2.5vw, 20px)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: open === i ? "var(--accent)" : "var(--text)",
                    transition: "color 0.2s",
                  }}
                >
                  {faq.q}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  style={{
                    flexShrink: 0,
                    transition: "transform 0.3s",
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  <path
                    d="M10 4v12M4 10h12"
                    stroke={open === i ? "var(--accent)" : "var(--text-3)"}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              {open === i && (
                <p
                  style={{
                    paddingBottom: 22,
                    fontSize: 14,
                    color: "var(--text-2)",
                    lineHeight: 1.8,
                  }}
                >
                  {faq.a}
                </p>
              )}
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border)" }} />
        </div>
      </div>
    </section>
  );
}
