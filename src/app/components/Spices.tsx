"use client";

import { useState } from "react";
import Catalog from "./Catalog";

export default function Spices() {
  // Slider states for custom blend builder
  const [heat, setHeat] = useState(40);
  const [aroma, setAroma] = useState(70);
  const [floral, setFloral] = useState(30);
  const [smoky, setSmoky] = useState(50);
  const toastMessage = "";

  const getRecommendedBlendName = () => {
    if (heat > 75) {
      if (smoky > 60) return "Fiery Rajasthani Mathania Blend";
      return "Kandhari Red Chili Masala";
    }
    if (aroma > 75) {
      if (floral > 60) return "Royal Mughal Shahi Garam Masala";
      return "Malabar Pepper-Ginger Infusion";
    }
    if (smoky > 70) {
      return "Smoky Cardamom-Black Cumin Rub";
    }
    if (floral > 70) {
      return "Fragrant Kashmiri Saffron Rub";
    }
    return "Classic Indian Eats Everyday Masala";
  };

  return (
    <section
      id="spices"
      style={{ backgroundColor: "var(--cream-dark)", padding: "clamp(60px,8vw,110px) 0" }}
    >
      <div className="container">
        {/* Section Heading */}
        <div style={{ textAlign: "center", marginBottom: "clamp(48px, 6vw, 72px)" }} className="fade-up">
          <span className="section-tag" style={{ color: "var(--terracotta)", fontWeight: 800 }}>
            Interactive Experience
          </span>
          <h2 className="section-title">The Spice Lab</h2>
          <div className="divider" style={{ margin: "0 auto 16px", backgroundColor: "var(--terracotta)", width: "60px", height: "4px" }} />
          <p className="section-subtitle" style={{ margin: "0 auto", textAlign: "center" }}>
            Adjust the sliders below to calibrate your perfect culinary flavor profile, or browse our ingredient collection below.
          </p>
        </div>

        {/* ── PART 1: The Interactive Spice Lab ── */}
        <div
          className="fade-up spice-lab-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 1fr",
            gap: "32px",
            backgroundColor: "var(--cream)",
            borderRadius: "var(--radius-lg)",
            border: "2px solid var(--border)",
            padding: "clamp(24px, 4vw, 48px)",
            boxShadow: "var(--shadow-md)",
            marginBottom: "5rem",
            alignItems: "center",
          }}
        >
          {/* Controls Side */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h3 style={{ fontFamily: "var(--font-playfair)", fontSize: "1.6rem", fontWeight: 800, color: "var(--brown-dark)" }}>
              Calibrate Flavor Profile
            </h3>
            
            {/* Slider 1: Heat */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--brown-dark)", textTransform: "uppercase" }}>
                  🌶️ Heat Index
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--terracotta)" }}>{heat}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={heat}
                onChange={(e) => setHeat(Number(e.target.value))}
                style={{
                  width: "100%",
                  accentColor: "var(--terracotta)",
                  cursor: "pointer",
                }}
              />
            </div>

            {/* Slider 2: Aroma */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--brown-dark)", textTransform: "uppercase" }}>
                  🌿 Aroma Factor
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--gold)" }}>{aroma}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={aroma}
                onChange={(e) => setAroma(Number(e.target.value))}
                style={{
                  width: "100%",
                  accentColor: "var(--gold)",
                  cursor: "pointer",
                }}
              />
            </div>

            {/* Slider 3: Floral */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--brown-dark)", textTransform: "uppercase" }}>
                  🌸 Floral / Sweet Notes
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--sage-dark)" }}>{floral}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={floral}
                onChange={(e) => setFloral(Number(e.target.value))}
                style={{
                  width: "100%",
                  accentColor: "var(--sage)",
                  cursor: "pointer",
                }}
              />
            </div>

            {/* Slider 4: Smoky */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--brown-dark)", textTransform: "uppercase" }}>
                  🍂 Earthy / Smoky Level
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--brown-light)" }}>{smoky}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={smoky}
                onChange={(e) => setSmoky(Number(e.target.value))}
                style={{
                  width: "100%",
                  accentColor: "var(--brown-light)",
                  cursor: "pointer",
                }}
              />
            </div>
          </div>

          {/* Results Visualizer Side */}
          <div
            style={{
              backgroundColor: "var(--card-bg)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              padding: "32px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <span style={{ fontSize: "2.5rem" }}>🧪</span>
            <div>
              <p style={{ fontSize: "0.68rem", fontWeight: 800, color: "var(--sage-dark)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                Calibrated Blend Recommendation
              </p>
              <h4
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "1.45rem",
                  fontWeight: 800,
                  color: "var(--terracotta)",
                  marginTop: "8px",
                  lineHeight: 1.25,
                }}
              >
                {getRecommendedBlendName()}
              </h4>
            </div>

            {/* Visual Bar Charts */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", textAlign: "left", marginTop: "10px" }}>
              {[
                { name: "Heat Strength", val: heat, color: "var(--terracotta)" },
                { name: "Aroma Depth", val: aroma, color: "var(--gold)" },
                { name: "Floral Brightness", val: floral, color: "var(--sage)" },
                { name: "Earthy Base", val: smoky, color: "var(--brown-light)" },
              ].map((bar) => (
                <div key={bar.name} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <div className="flex justify-between text-[10px] font-bold text-[var(--brown-dark)]">
                    <span>{bar.name}</span>
                    <span>{bar.val}%</span>
                  </div>
                  <div style={{ width: "100%", height: "6px", backgroundColor: "rgba(0,0,0,0.05)", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ width: `${bar.val}%`, height: "100%", backgroundColor: bar.color, transition: "width 0.3s ease" }} />
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary w-full"
              style={{ marginTop: "12px", justifyContent: "center" }}
            >
              Explore ingredients
            </button>
          </div>
        </div>

        <Catalog />
      </div>

      {/* Floating Interactive Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: "fixed",
            bottom: "28px",
            left: "28px",
            zIndex: 300,
            backgroundColor: "var(--brown-dark)",
            color: "var(--cream)",
            padding: "16px 24px",
            borderRadius: "var(--radius-md)",
            boxShadow: "var(--shadow-lg)",
            border: "1px solid var(--gold)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
          className="animate-slide-up"
        >
          <span style={{ fontSize: "1.2rem" }}>🛒</span>
          <span style={{ fontSize: "0.85rem", fontWeight: 700 }}>{toastMessage}</span>
        </div>
      )}

      {/* CSS details */}
      <style>{`
        .spice-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
        }
        .spice-card:hover .spice-img {
          transform: scale(1.05);
        }
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (max-width: 768px) {
          .spice-lab-grid {
            grid-template-columns: 1fr !important;
          }
          #spices {
            padding: 60px 0;
          }
        }
      `}</style>
    </section>
  );
}
