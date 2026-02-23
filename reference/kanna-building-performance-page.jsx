import { useState, useEffect } from "react";

const BuildingPerformancePage = () => {
  const [activeCard, setActiveCard] = useState(null);

  const services = [
    {
      id: "air",
      title: "Airtightness Testing",
      desc: "Air permeability tests to BS EN ISO 9972 using calibrated blower door equipment. Compliance testing, pre-retrofit baselines, and quality assurance — with results on site and certificates within 48 hours.",
      standard: "BS EN ISO 9972",
      deliverables: "Test certificate, identified leakage paths, improvement recommendations",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <circle cx="14" cy="14" r="10" /><path d="M9 14C9 14 11 10 14 10C17 10 19 14 19 14C19 14 17 18 14 18C11 18 9 14 9 14Z" />
          <circle cx="14" cy="14" r="2" />
        </svg>
      ),
    },
    {
      id: "drone-therm",
      title: "Drone Thermographic Surveys",
      desc: "Large-scale thermal imaging from our CAA-licensed drone platform. We identify thermal anomalies, insulation defects, moisture ingress, and heat loss patterns invisible from ground level.",
      standard: "CAA Licensed",
      deliverables: "Calibrated thermal images, annotated defect report, RGB comparisons",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <rect x="6" y="8" width="16" height="12" rx="2" />
          <path d="M6 12H22" /><path d="M10 8V6" /><path d="M18 8V6" />
          <circle cx="14" cy="17" r="2" />
        </svg>
      ),
    },
    {
      id: "handheld-therm",
      title: "Handheld Thermographic Surveys",
      desc: "Detailed close-range thermal imaging for internal and external inspections. We pinpoint thermal bridges, insulation gaps, air leakage paths, moisture issues, and underfloor heating faults.",
      standard: "Calibrated Equipment",
      deliverables: "Thermal survey report, calibrated images with annotations, defect schedule",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <rect x="8" y="3" width="12" height="22" rx="2" /><line x1="8" y1="19" x2="20" y2="19" />
          <path d="M12 8L14 12L16 8" /><circle cx="14" cy="22" r="1" />
        </svg>
      ),
    },
    {
      id: "uvalue",
      title: "In-Situ U-Value Measurement",
      desc: "Direct measurement of heat transfer through your building fabric under real conditions. Essential for retrofit planning — tells you what your walls, roofs, and floors are actually doing.",
      standard: "BS ISO 9869-1",
      deliverables: "Measured U-value report, design comparison, improvement recommendations",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <path d="M14 4V24" /><path d="M10 8H18" /><path d="M8 12H20" /><path d="M10 16H18" /><path d="M12 20H16" />
          <circle cx="14" cy="4" r="2" /><path d="M11 24H17" />
        </svg>
      ),
    },
    {
      id: "thermal-bridge",
      title: "Thermal Bridge Assessment",
      desc: "Identification and quantification of thermal bridges — the junctions where heat bypasses your insulation. Critical for retrofit design and Passivhaus projects.",
      standard: "Psi-value calculations",
      deliverables: "Thermal bridge analysis report, psi-values, design recommendations",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <path d="M4 20H12V8H24" /><path d="M8 20V14" strokeDasharray="3 2" />
          <path d="M18 8V14" strokeDasharray="3 2" /><circle cx="12" cy="14" r="2" />
        </svg>
      ),
    },
    {
      id: "phpp",
      title: "PHPP Energy Modelling Support",
      desc: "Measured input data for Passivhaus Planning Package models — real airtightness results, measured U-values, and thermal bridge values that reflect reality, not assumptions.",
      standard: "PHPP compatible",
      deliverables: "PHPP-ready data inputs, supporting certificates, consultation",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <path d="M4 24L10 16L16 20L24 8" /><circle cx="24" cy="8" r="2" />
          <path d="M4 24H24" opacity="0.3" />
        </svg>
      ),
    },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#1a1a2e", background: "#fafaf8" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(250,250,248,0.95)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(26,26,46,0.08)",
        padding: "0 clamp(24px, 4vw, 64px)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 72 }}>
          <a href="#" style={{ display: "flex", alignItems: "baseline", gap: 8, textDecoration: "none" }}>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, fontWeight: 400, color: "#1a1a2e" }}>Kanna</span>
            <span style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600 }}>Spatial</span>
          </a>
          <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
            {["Services", "Case Studies", "About", "Contact", "Blog"].map(link => (
              <a key={link} href="#" style={{ fontSize: 14, color: "#1a1a2e", textDecoration: "none", opacity: link === "Services" ? 1 : 0.7 }}>{link}</a>
            ))}
            <a href="#" style={{ fontSize: 13, color: "#fff", background: "#1a1a2e", padding: "10px 24px", borderRadius: 6, fontWeight: 500, textDecoration: "none" }}>Get a Quote</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        padding: "160px clamp(24px, 4vw, 64px) 100px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, right: 0, width: "50%", height: "100%",
          background: "linear-gradient(135deg, rgba(224,122,95,0.04) 0%, transparent 60%)",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
          <div style={{
            display: "inline-block", padding: "6px 16px", borderRadius: 100,
            background: "rgba(224,122,95,0.08)", marginBottom: 24,
          }}>
            <span style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#e07a5f", fontWeight: 600 }}>Building Performance</span>
          </div>

          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(44px, 6vw, 72px)",
            fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.03em",
            marginBottom: 28, maxWidth: 700,
          }}>
            How your building<br />
            <span style={{ fontStyle: "italic", color: "#e07a5f" }}>really performs.</span>
          </h1>

          <p style={{
            fontSize: 18, lineHeight: 1.7, color: "rgba(26,26,46,0.6)",
            maxWidth: 560, marginBottom: 40, fontWeight: 300,
          }}>
            We test, measure, and diagnose how buildings actually perform — not how they were designed to. Calibrated airtightness testing, thermal imaging, and in-situ measurement give you the hard data for informed decisions.
          </p>

          <div style={{ display: "flex", gap: 16 }}>
            <a href="#" style={{
              fontSize: 15, color: "#fff", background: "#e07a5f",
              padding: "14px 32px", borderRadius: 8, fontWeight: 500, textDecoration: "none",
            }}>Book a Test</a>
            <a href="#" style={{
              fontSize: 15, color: "#1a1a2e", background: "transparent",
              padding: "14px 32px", borderRadius: 8, fontWeight: 500, textDecoration: "none",
              border: "1px solid rgba(26,26,46,0.15)",
            }}>View Case Studies</a>
          </div>
        </div>
      </section>

      {/* PERFORMANCE GAP STATS */}
      <section style={{ padding: "60px clamp(24px, 4vw, 64px)", background: "#1a1a2e" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#e07a5f", fontWeight: 600, marginBottom: 32, textAlign: "center" }}>The Performance Gap</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 80 }}>
            {[
              { num: "Up to 5×", label: "Gap between designed and actual energy use" },
              { num: "£30bn", label: "Annual cost of the performance gap to the UK" },
              { num: "80%", label: "Of 2050's buildings already exist today" },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 40, color: "#e07a5f", marginBottom: 8 }}>{stat.num}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", maxWidth: 180, lineHeight: 1.5, fontWeight: 300 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section style={{ padding: "100px clamp(24px, 4vw, 64px)", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#e07a5f", fontWeight: 600, marginBottom: 16 }}>Our Services</p>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(32px, 3.5vw, 44px)",
            fontWeight: 400, letterSpacing: "-0.02em", marginBottom: 56, maxWidth: 500,
          }}>
            Six ways to measure your building.
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
            {services.map((s) => (
              <div
                key={s.id}
                onMouseEnter={() => setActiveCard(s.id)}
                onMouseLeave={() => setActiveCard(null)}
                style={{
                  padding: 36, borderRadius: 16,
                  background: activeCard === s.id ? "#fdf5f2" : "#fafaf8",
                  border: `1px solid ${activeCard === s.id ? "rgba(224,122,95,0.2)" : "rgba(26,26,46,0.06)"}`,
                  transition: "all 0.3s ease", cursor: "pointer",
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: "linear-gradient(135deg, #e07a5f, #f4a261)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 20,
                }}>{s.icon}</div>

                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, letterSpacing: "-0.01em" }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(26,26,46,0.55)", marginBottom: 16, fontWeight: 300 }}>{s.desc}</p>

                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  <span style={{
                    fontSize: 11, padding: "4px 10px", borderRadius: 100,
                    background: "rgba(224,122,95,0.08)", color: "#c66a4f", fontWeight: 500,
                  }}>{s.standard}</span>
                </div>

                <div style={{
                  padding: "10px 14px", borderRadius: 8, background: "rgba(224,122,95,0.03)",
                  fontSize: 12, color: "rgba(26,26,46,0.5)", lineHeight: 1.5,
                }}>
                  <span style={{ fontWeight: 600, color: "#e07a5f" }}>Deliverables:</span> {s.deliverables}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY MEASURE */}
      <section style={{ padding: "100px clamp(24px, 4vw, 64px)", background: "#fafaf8" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#e07a5f", fontWeight: 600, marginBottom: 16 }}>Why Measure</p>
            <h2 style={{
              fontFamily: "'Instrument Serif', serif", fontSize: "clamp(32px, 3.5vw, 44px)",
              fontWeight: 400, letterSpacing: "-0.02em", marginBottom: 24,
            }}>
              The gap between design <span style={{ fontStyle: "italic", color: "#e07a5f" }}>and reality.</span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(26,26,46,0.6)", fontWeight: 300, marginBottom: 24 }}>
              Buildings rarely perform as designed. Research consistently shows a significant performance gap between predicted and actual energy use. Our testing bridges that gap — giving you evidence to make better decisions, prove compliance, secure funding, and deliver buildings that actually work.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(26,26,46,0.6)", fontWeight: 300 }}>
              Whether you're planning a retrofit, verifying new construction, or building an evidence base for funding applications — measured data beats assumptions every time.
            </p>
          </div>
          <div style={{
            height: 400, borderRadius: 16,
            background: "linear-gradient(135deg, rgba(224,122,95,0.08), rgba(224,122,95,0.02))",
            border: "1px solid rgba(224,122,95,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, color: "rgba(26,26,46,0.2)", letterSpacing: "0.1em", textTransform: "uppercase",
          }}>
            Thermal Image Placeholder
          </div>
        </div>
      </section>

      {/* STANDARDS */}
      <section style={{ padding: "60px clamp(24px, 4vw, 64px)", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(26,26,46,0.35)", fontWeight: 600, marginBottom: 32 }}>Standards & Accreditations</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
            {[
              "BS EN ISO 9972", "BS ISO 9869-1", "Building Regs Part L",
              "MCIAT Chartered", "CAA Licensed", "Calibrated Equipment"
            ].map((std, i) => (
              <div key={i} style={{
                padding: "12px 24px", borderRadius: 8,
                border: "1px solid rgba(26,26,46,0.08)",
                fontSize: 13, fontWeight: 500, color: "rgba(26,26,46,0.5)",
                letterSpacing: "0.02em",
              }}>{std}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px clamp(24px, 4vw, 64px)", background: "#1a1a2e", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(36px, 4vw, 52px)",
            fontWeight: 400, lineHeight: 1.2, marginBottom: 24, color: "#fff",
          }}>
            Need to know how your building <span style={{ fontStyle: "italic", color: "#f4a261" }}>really performs?</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: "rgba(255,255,255,0.5)", marginBottom: 40, fontWeight: 300 }}>
            From a single airtightness test to a full estate-wide thermal survey — we'll scope the right approach for your project.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <a href="#" style={{ padding: "16px 36px", background: "#e07a5f", color: "#fff", borderRadius: 8, fontWeight: 500, fontSize: 15, textDecoration: "none" }}>Book a Test</a>
            <a href="#" style={{ padding: "16px 36px", background: "transparent", color: "#fff", borderRadius: 8, fontWeight: 500, fontSize: 15, textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)" }}>Request a Quote</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "60px clamp(24px, 4vw, 64px) 40px", background: "#151525", color: "rgba(255,255,255,0.4)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, fontSize: 13, fontWeight: 300 }}>
            <span>© 2026 Kanna Ltd. All rights reserved.</span>
            <div style={{ display: "flex", gap: 24 }}>
              <a href="#" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>Privacy</a>
              <a href="#" style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BuildingPerformancePage;
