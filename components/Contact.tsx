"use client";

import { useState } from "react";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 14px",
  backgroundColor: "var(--bg-3)",
  border: "1px solid var(--border)",
  color: "var(--text)",
  fontSize: 14,
  outline: "none",
  transition: "border-color 0.2s",
  fontFamily: "inherit",
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="sec"
      style={{
        backgroundColor: "var(--bg-2)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="inner">
        <div className="grid-2col">
          {/* Form col */}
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
              Get Started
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
                marginBottom: 36,
              }}
            >
              Book a
              <br />
              Pickup.
            </h2>

            {submitted ? (
              <div
                style={{
                  padding: "32px 24px",
                  backgroundColor: "var(--bg-3)",
                  borderLeft: "4px solid var(--accent)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                    fontSize: 22,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "var(--text)",
                    marginBottom: 8,
                  }}
                >
                  We&apos;ll Be in Touch.
                </p>
                <p style={{ fontSize: 14, color: "var(--text-2)" }}>
                  Expect a confirmation call or text within a few hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Name + Phone — responsive 2-col */}
                <div className="form-row">
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-3)" }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Smith"
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-3)" }}>
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(718) 555-0100"
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-3)" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="jane@example.com"
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-3)" }}>
                    Pickup Address *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="123 Main St, Staten Island, NY"
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-3)" }}>
                    Item Count *
                  </label>
                  <select
                    required
                    style={{ ...inputStyle, appearance: "none" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                  >
                    <option value="">Select a range</option>
                    <option>3–5 items</option>
                    <option>6–10 items</option>
                    <option>11–20 items</option>
                    <option>20+ items</option>
                  </select>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-3)" }}>
                    Notes
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Special instructions, blade types, preferred pickup time…"
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    marginTop: 8,
                    backgroundColor: "var(--accent)",
                    color: "#000",
                    fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "14px 28px",
                    border: "none",
                    cursor: "pointer",
                    alignSelf: "flex-start",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Request Pickup →
                </button>
              </form>
            )}
          </div>

          {/* Info col */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              {
                label: "Location",
                lines: ["Staten Island, New York", "Free pickup & delivery, island-wide"],
              },
              {
                label: "Hours",
                lines: ["Mon – Fri: 8am – 6pm", "Saturday: 9am – 4pm", "Sunday: Closed"],
              },
              {
                label: "Call or Text",
                lines: ["(718) 555-0123"],
              },
              {
                label: "Email",
                lines: ["hello@sigrindingnow.com"],
              },
            ].map((block) => (
              <div
                key={block.label}
                style={{
                  padding: "28px 0",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <p
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    marginBottom: 10,
                    fontWeight: 600,
                  }}
                >
                  {block.label}
                </p>
                {block.lines.map((line, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: 14,
                      color: i === 0 ? "var(--text)" : "var(--text-2)",
                      lineHeight: 1.7,
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
