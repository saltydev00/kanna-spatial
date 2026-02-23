import { useState, useEffect } from "react";

const DigitalCapturePage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      id: "lidar",
      title: "LiDAR Scanning & Point Clouds",
      desc: "High-density laser scanning capturing millions of measurement points per second. We deliver registered, georeferenced point clouds accurate to within 0.5mm.",
      deliverables: "Point cloud (E57, LAS, RCP), floor plans, sections, elevations",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <circle cx="14" cy="14" r="3" /><circle cx="14" cy="14" r="7" opacity="0.5" /><circle cx="14" cy="14" r="11" opacity="0.25" />
          <line x1="14" y1="1" x2="14" y2="5" /><line x1="14" y1="23" x2="14" y2="27" />
          <line x1="1" y1="14" x2="5" y2="14" /><line x1="23" y1="14" x2="27" y2="14" />
        </svg>
      ),
    },
    {
      id: "bim",
      title: "Scan-to-BIM",
      desc: "Point cloud to intelligent Revit model at your required Level of Detail. From LOD 200 concept models to LOD 400 fabrication-ready models.",
      deliverables: "Revit model (RVT), IFC, COBie data, model audit report",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <path d="M4 20L14 26L24 20" /><path d="M4 14L14 20L24 14" /><path d="M4 8L14 14L24 8L14 2L4 8Z" />
        </svg>
      ),
    },
    {
      id: "matterport",
      title: "3D Virtual Tours",
      desc: "Immersive, walkable 3D tours letting stakeholders explore your building from anywhere. Perfect for presentations, remote inspections, and marketing.",
      deliverables: "Hosted 3D tour, schematic floor plans, measurement data",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <rect x="3" y="5" width="22" height="16" rx="2" /><polygon points="11,10 11,18 19,14" />
          <line x1="14" y1="21" x2="14" y2="25" /><line x1="9" y1="25" x2="19" y2="25" />
        </svg>
      ),
    },
    {
      id: "twin",
      title: "Digital Twin Creation",
      desc: "A living digital replica combining 3D spatial data with performance information. Use for asset management, maintenance planning, and retrofit strategy.",
      deliverables: "Digital twin platform access, integrated 3D model + data layers",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <rect x="3" y="3" width="10" height="10" rx="1" /><rect x="15" y="3" width="10" height="10" rx="1" />
          <rect x="3" y="15" width="10" height="10" rx="1" /><rect x="15" y="15" width="10" height="10" rx="1" />
          <line x1="13" y1="8" x2="15" y2="8" /><line x1="8" y1="13" x2="8" y2="15" />
          <line x1="20" y1="13" x2="20" y2="15" /><line x1="13" y1="20" x2="15" y2="20" />
        </svg>
      ),
    },
    {
      id: "heritage",
      title: "Heritage & Conservation Recording",
      desc: "Detailed measured building surveys for listed buildings and heritage assets. Records meeting HES and ICOMOS documentation standards.",
      deliverables: "Heritage recording report, measured drawings, point cloud archive",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <path d="M5 25V11L14 3L23 11V25H5Z" /><rect x="10" y="16" width="8" height="9" />
          <line x1="14" y1="16" x2="14" y2="25" /><circle cx="14" cy="11" r="2" />
        </svg>
      ),
    },
    {
      id: "drone",
      title: "Drone Aerial Surveys",
      desc: "CAA-licensed drone surveys for roof inspections, photogrammetric modelling, and large-area mapping. Perspectives ground-based surveys can't reach.",
      deliverables: "Orthomosaic maps, 3D models, high-res aerial photography",
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="1.2">
          <ellipse cx="14" cy="14" rx="4" ry="2" /><line x1="6" y1="10" x2="10" y2="12" /><line x1="22" y1="10" x2="18" y2="12" />
          <line x1="6" y1="18" x2="10" y2="16" /><line x1="22" y1="18" x2="18" y2="16" />
          <circle cx="5" cy="9" r="2" /><circle cx="23" cy="9" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="23" cy="19" r="2" />
        </svg>
      ),
    },
  ];

  const useCases = [
    { who: "Architects", need: "Accurate as-built data to design from. No more site visits with a tape measure." },
    { who: "Housing Associations", need: "Digital records of stock condition across your portfolio." },
    { who: "Heritage Organisations", need: "Preservation-quality records of listed buildings and conservation areas." },
    { who: "Facilities Managers", need: "Interactive 3D models for maintenance planning and asset management." },
    { who: "Contractors", need: "Clash detection and coordination before you break ground." },
    { who: "Property Developers", need: "Marketing tours and pre-construction documentation." },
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
        paddingTop: 160, paddingBottom: 100,
        padding: "160px clamp(24px, 4vw, 64px) 100px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, right: 0, width: "50%", height: "100%",
          background: "linear-gradient(135deg, rgba(15,113,115,0.04) 0%, transparent 60%)",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
          <div style={{
            display: "inline-block", padding: "6px 16px", borderRadius: 100,
            background: "rgba(15,113,115,0.08)", marginBottom: 24,
          }}>
            <span style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600 }}>Digital Capture</span>
          </div>

          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(44px, 6vw, 72px)",
            fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.03em",
            marginBottom: 28, maxWidth: 700,
          }}>
            Every dimension.<br />
            Every detail. <span style={{ fontStyle: "italic", color: "#0f7173" }}>Captured.</span>
          </h1>

          <p style={{
            fontSize: 18, lineHeight: 1.7, color: "rgba(26,26,46,0.6)",
            maxWidth: 560, marginBottom: 40, fontWeight: 300,
          }}>
            We create millimetre-accurate digital replicas of buildings using LiDAR scanning, photogrammetry, and immersive 3D technology. Whether you need a scan-to-BIM model, a digital twin, or a virtual tour — we capture your building exactly as it is.
          </p>

          <div style={{ display: "flex", gap: 16 }}>
            <a href="#" style={{
              fontSize: 15, color: "#fff", background: "#0f7173",
              padding: "14px 32px", borderRadius: 8, fontWeight: 500, textDecoration: "none",
            }}>Discuss Your Project</a>
            <a href="#" style={{
              fontSize: 15, color: "#1a1a2e", background: "transparent",
              padding: "14px 32px", borderRadius: 8, fontWeight: 500, textDecoration: "none",
              border: "1px solid rgba(26,26,46,0.15)",
            }}>View Case Studies</a>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section style={{ padding: "80px clamp(24px, 4vw, 64px) 100px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600, marginBottom: 16 }}>Our Services</p>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(32px, 3.5vw, 44px)",
            fontWeight: 400, letterSpacing: "-0.02em", marginBottom: 56, maxWidth: 500,
          }}>
            Six ways to capture your building.
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
            {services.map((s) => (
              <div
                key={s.id}
                onMouseEnter={() => setActiveCard(s.id)}
                onMouseLeave={() => setActiveCard(null)}
                style={{
                  padding: 36, borderRadius: 16,
                  background: activeCard === s.id ? "#f0fafa" : "#fafaf8",
                  border: `1px solid ${activeCard === s.id ? "rgba(15,113,115,0.2)" : "rgba(26,26,46,0.06)"}`,
                  transition: "all 0.3s ease", cursor: "pointer",
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: "linear-gradient(135deg, #0f7173, #14a3a5)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 20,
                }}>{s.icon}</div>

                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, letterSpacing: "-0.01em" }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(26,26,46,0.55)", marginBottom: 16, fontWeight: 300 }}>{s.desc}</p>

                <div style={{
                  padding: "10px 14px", borderRadius: 8, background: "rgba(15,113,115,0.04)",
                  fontSize: 12, color: "rgba(26,26,46,0.5)", lineHeight: 1.5,
                }}>
                  <span style={{ fontWeight: 600, color: "#0f7173" }}>Deliverables:</span> {s.deliverables}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPMENT */}
      <section style={{ padding: "80px clamp(24px, 4vw, 64px)", background: "#fafaf8" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600, marginBottom: 16 }}>Equipment & Technology</p>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(32px, 3.5vw, 44px)",
            fontWeight: 400, letterSpacing: "-0.02em", marginBottom: 48,
          }}>
            Professional-grade tools.
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 20 }}>
            {[
              { name: "Matterport Pro 3", desc: "LiDAR + photogrammetry capture", spec: "99% accuracy" },
              { name: "Leica BLK360", desc: "Survey-grade LiDAR scanner", spec: "Available for larger projects" },
              { name: "DJI Drone Platform", desc: "Aerial thermography & photogrammetry", spec: "CAA licensed" },
              { name: "Processing Suite", desc: "ReCap, Revit, CloudCompare, Matterport", spec: "Full pipeline" },
            ].map((eq, i) => (
              <div key={i} style={{
                padding: 28, borderRadius: 12,
                background: "#fff", border: "1px solid rgba(26,26,46,0.06)",
              }}>
                <div style={{
                  height: 100, borderRadius: 8, background: "rgba(15,113,115,0.04)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 16, fontSize: 11, color: "rgba(26,26,46,0.2)", letterSpacing: "0.1em", textTransform: "uppercase",
                }}>Equipment Photo</div>
                <h4 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{eq.name}</h4>
                <p style={{ fontSize: 13, color: "rgba(26,26,46,0.5)", fontWeight: 300, marginBottom: 8 }}>{eq.desc}</p>
                <span style={{
                  fontSize: 11, padding: "4px 10px", borderRadius: 100,
                  background: "rgba(15,113,115,0.08)", color: "#0f7173", fontWeight: 500,
                }}>{eq.spec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section style={{ padding: "80px clamp(24px, 4vw, 64px) 100px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600, marginBottom: 16 }}>Who It's For</p>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(32px, 3.5vw, 44px)",
            fontWeight: 400, letterSpacing: "-0.02em", marginBottom: 48,
          }}>
            Who uses digital capture?
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {useCases.map((uc, i) => (
              <div key={i} style={{
                padding: "24px 28px", borderRadius: 12,
                border: "1px solid rgba(26,26,46,0.06)",
                display: "flex", gap: 16, alignItems: "flex-start",
                background: i % 2 === 0 ? "#fafaf8" : "#fff",
              }}>
                <div style={{
                  minWidth: 8, height: 8, borderRadius: "50%",
                  background: "#0f7173", marginTop: 8,
                }} />
                <div>
                  <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{uc.who}</h4>
                  <p style={{ fontSize: 14, color: "rgba(26,26,46,0.55)", fontWeight: 300, lineHeight: 1.6 }}>{uc.need}</p>
                </div>
              </div>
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
            Need to capture <span style={{ fontStyle: "italic", color: "#14a3a5" }}>your building?</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: "rgba(255,255,255,0.5)", marginBottom: 40, fontWeight: 300 }}>
            Tell us about your project and we'll recommend the right approach. No obligation, no jargon.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <a href="#" style={{ padding: "16px 36px", background: "#0f7173", color: "#fff", borderRadius: 8, fontWeight: 500, fontSize: 15, textDecoration: "none" }}>Get in Touch</a>
            <a href="#" style={{ padding: "16px 36px", background: "transparent", color: "#fff", borderRadius: 8, fontWeight: 500, fontSize: 15, textDecoration: "none", border: "1px solid rgba(255,255,255,0.2)" }}>Call Us</a>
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

export default DigitalCapturePage;
