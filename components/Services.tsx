"use client";

const services = [
  {
    label: "01",
    title: "Kitchen Knives",
    description: "Paring, utility, bread — every blade in your block restored to factory edge.",
    image: "https://images.pexels.com/photos/952478/pexels-photo-952478.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Kitchen knife on wooden surface",
  },
  {
    label: "02",
    title: "Chef's Knives",
    description: "High-carbon, stainless, German steel — treated to the edge it deserves.",
    image: "https://images.pexels.com/photos/3296281/pexels-photo-3296281.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Chef holding knife",
  },
  {
    label: "03",
    title: "Scissors & Shears",
    description: "Hair shears, fabric scissors, kitchen shears — precision realignment included.",
    image: "https://images.pexels.com/photos/6655146/pexels-photo-6655146.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Steel scissors on black background",
  },
  {
    label: "04",
    title: "Garden Tools",
    description: "Pruning shears, loppers, hoes, and mower blades — ready for the season.",
    image: "https://images.pexels.com/photos/12142540/pexels-photo-12142540.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Person using pruning shears",
  },
  {
    label: "05",
    title: "Hunting Knives",
    description: "Field knives, fillet knives, and pocket blades at hunting-ready edge.",
    image: "https://images.pexels.com/photos/12749404/pexels-photo-12749404.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Hunting knife in wood stump",
  },
  {
    label: "06",
    title: "Specialty Blades",
    description: "Japanese knives, cleavers, mandolines — call ahead for specialty items.",
    image: "https://images.pexels.com/photos/16603814/pexels-photo-16603814.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
    alt: "Damascus steel Japanese knives on black background",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="sec"
      style={{
        backgroundColor: "var(--bg-2)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="inner">
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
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
            What We Sharpen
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
            Every Edge,
            <br />
            Perfected.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid-3">
          {services.map((s) => (
            <div
              key={s.label}
              style={{
                backgroundColor: "var(--bg-2)",
                display: "flex",
                flexDirection: "column",
                borderLeft: "3px solid transparent",
                transition: "border-color 0.2s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderLeftColor = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderLeftColor = "transparent";
              }}
            >
              {/* Photo */}
              <div
                style={{
                  position: "relative",
                  aspectRatio: "3 / 2",
                  overflow: "hidden",
                  backgroundColor: "var(--bg-3)",
                }}
              >
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.5s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
                {/* Dark overlay so photo blends into dark card */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.45) 100%)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Text */}
              <div style={{ padding: "28px", flex: 1 }}>
                <p
                  style={{
                    fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                    fontSize: "clamp(32px, 4vw, 44px)",
                    fontWeight: 800,
                    color: "var(--text-3)",
                    lineHeight: 1,
                    marginBottom: 14,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.label}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-display), 'Arial Narrow', sans-serif",
                    fontSize: 20,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: "var(--text)",
                    marginBottom: 10,
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.6 }}>
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
