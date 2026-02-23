import { useState, useEffect } from "react";

const KannaHomepage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Services", "Case Studies", "About", "Contact"];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#1a1a2e", background: "#fafaf8", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300;1,9..40,400&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrollY > 50 ? "rgba(250,250,248,0.95)" : "transparent",
        backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
        borderBottom: scrollY > 50 ? "1px solid rgba(26,26,46,0.08)" : "none",
        transition: "all 0.4s ease",
        padding: "0 clamp(24px, 4vw, 64px)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 72 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 28, fontWeight: 400, letterSpacing: "-0.02em", color: "#1a1a2e" }}>Kanna</span>
            <span style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600 }}>Spatial</span>
          </div>
          <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
            {navLinks.map(link => (
              <a key={link} href="#" style={{ fontSize: 14, color: "#1a1a2e", textDecoration: "none", letterSpacing: "0.02em", fontWeight: 400, opacity: 0.7, transition: "opacity 0.2s" }}
                onMouseEnter={e => e.target.style.opacity = 1}
                onMouseLeave={e => e.target.style.opacity = 0.7}
              >{link}</a>
            ))}
            <a href="#" style={{
              fontSize: 13, color: "#fff", background: "#1a1a2e", textDecoration: "none",
              padding: "10px 24px", borderRadius: 6, fontWeight: 500, letterSpacing: "0.02em",
              transition: "background 0.2s"
            }}>Get a Quote</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "120px clamp(24px, 4vw, 64px) 80px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Subtle grid background */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "linear-gradient(#1a1a2e 1px, transparent 1px), linear-gradient(90deg, #1a1a2e 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        {/* Accent shape */}
        <div style={{
          position: "absolute", top: "10%", right: "-5%", width: 500, height: 500,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(15,113,115,0.06) 0%, transparent 70%)",
          transform: `translateY(${scrollY * 0.1}px)`,
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative" }}>
          <div style={{
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            <p style={{
              fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0f7173",
              fontWeight: 600, marginBottom: 24,
            }}>Spatial Technology & Building Performance</p>

            <h1 style={{
              fontFamily: "'Instrument Serif', serif", fontSize: "clamp(48px, 7vw, 88px)",
              fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.03em",
              marginBottom: 32, maxWidth: 800,
            }}>
              See Buildings<br />
              <span style={{ fontStyle: "italic", color: "#0f7173" }}>Differently</span>
            </h1>
          </div>

          <div style={{
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
          }}>
            <p style={{
              fontSize: 19, lineHeight: 1.65, color: "rgba(26,26,46,0.65)",
              maxWidth: 520, marginBottom: 48, fontWeight: 300,
            }}>
              From millimetre-accurate 3D scans to real-world thermal performance data — we give you the complete picture of your building.
            </p>

            <div style={{ display: "flex", gap: 16 }}>
              <a href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                fontSize: 15, color: "#fff", background: "#1a1a2e",
                padding: "14px 32px", borderRadius: 8, fontWeight: 500,
                textDecoration: "none", transition: "all 0.2s",
              }}>
                Explore Services
                <span style={{ fontSize: 18, transition: "transform 0.2s" }}>→</span>
              </a>
              <a href="#" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                fontSize: 15, color: "#1a1a2e", background: "transparent",
                padding: "14px 32px", borderRadius: 8, fontWeight: 500,
                textDecoration: "none", border: "1px solid rgba(26,26,46,0.15)",
                transition: "all 0.2s",
              }}>
                View Case Studies
              </a>
            </div>
          </div>

          {/* Stats bar */}
          <div style={{
            display: "flex", gap: 48, marginTop: 80, paddingTop: 40,
            borderTop: "1px solid rgba(26,26,46,0.08)",
            opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s",
          }}>
            {[
              { num: "0.5mm", label: "Scan Accuracy" },
              { num: "UK", label: "Wide Coverage" },
              { num: "MCIAT", label: "Chartered" },
              { num: "CAA", label: "Drone Licensed" },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 24, color: "#0f7173", marginBottom: 4 }}>{stat.num}</div>
                <div style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(26,26,46,0.4)", fontWeight: 500 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO PILLARS */}
      <section style={{
        padding: "100px clamp(24px, 4vw, 64px)",
        background: "#fff",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600, marginBottom: 16 }}>What We Do</p>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(36px, 4vw, 52px)",
            fontWeight: 400, lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 64, maxWidth: 600,
          }}>
            Two disciplines.<br />One complete picture.
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {/* Digital Capture */}
            <div
              onMouseEnter={() => setActiveService("digital")}
              onMouseLeave={() => setActiveService(null)}
              style={{
                padding: 48, borderRadius: 16,
                background: activeService === "digital" ? "#f0fafa" : "#fafaf8",
                border: "1px solid",
                borderColor: activeService === "digital" ? "rgba(15,113,115,0.2)" : "rgba(26,26,46,0.06)",
                transition: "all 0.4s ease", cursor: "pointer", position: "relative", overflow: "hidden",
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: "linear-gradient(135deg, #0f7173, #14a3a5)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 28, fontSize: 22,
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="12" cy="12" r="3" />
                  <line x1="3" y1="12" x2="9" y2="12" />
                  <line x1="15" y1="12" x2="21" y2="12" />
                  <line x1="12" y1="3" x2="12" y2="9" />
                  <line x1="12" y1="15" x2="12" y2="21" />
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, fontWeight: 400, marginBottom: 16, letterSpacing: "-0.01em" }}>
                Digital Capture
              </h3>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(26,26,46,0.6)", marginBottom: 28, fontWeight: 300 }}>
                LiDAR scanning, 3D virtual tours, scan-to-BIM, and digital twins. We capture your building in extraordinary detail — every dimension, every surface.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
                {["LiDAR Scanning", "Scan-to-BIM", "3D Virtual Tours", "Digital Twins", "Heritage Recording", "Drone Surveys"].map(tag => (
                  <span key={tag} style={{
                    fontSize: 12, padding: "6px 14px", borderRadius: 100,
                    background: "rgba(15,113,115,0.08)", color: "#0f7173",
                    fontWeight: 500, letterSpacing: "0.02em",
                  }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#0f7173", fontWeight: 500, fontSize: 14 }}>
                Learn more <span style={{ transition: "transform 0.2s", transform: activeService === "digital" ? "translateX(4px)" : "none" }}>→</span>
              </div>
            </div>

            {/* Building Performance */}
            <div
              onMouseEnter={() => setActiveService("performance")}
              onMouseLeave={() => setActiveService(null)}
              style={{
                padding: 48, borderRadius: 16,
                background: activeService === "performance" ? "#fdf5f2" : "#fafaf8",
                border: "1px solid",
                borderColor: activeService === "performance" ? "rgba(224,122,95,0.2)" : "rgba(26,26,46,0.06)",
                transition: "all 0.4s ease", cursor: "pointer", position: "relative",
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: "linear-gradient(135deg, #e07a5f, #f4a261)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 28, fontSize: 22,
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, fontWeight: 400, marginBottom: 16, letterSpacing: "-0.01em" }}>
                Building Performance
              </h3>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(26,26,46,0.6)", marginBottom: 28, fontWeight: 300 }}>
                Airtightness testing, thermographic surveys, and in-situ U-values. We measure how your building actually performs — not how it was designed to.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
                {["Airtightness Testing", "Drone Thermography", "Thermal Imaging", "In-situ U-values", "PHPP Support", "Diagnostics"].map(tag => (
                  <span key={tag} style={{
                    fontSize: 12, padding: "6px 14px", borderRadius: 100,
                    background: "rgba(224,122,95,0.08)", color: "#c66a4f",
                    fontWeight: 500, letterSpacing: "0.02em",
                  }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#e07a5f", fontWeight: 500, fontSize: 14 }}>
                Learn more <span style={{ transition: "transform 0.2s", transform: activeService === "performance" ? "translateX(4px)" : "none" }}>→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY KANNA */}
      <section style={{ padding: "100px clamp(24px, 4vw, 64px)", background: "#fafaf8" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600, marginBottom: 16 }}>Why Kanna</p>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(36px, 4vw, 48px)",
            fontWeight: 400, lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: 64, maxWidth: 500,
          }}>
            Not just data.<br /><span style={{ fontStyle: "italic", color: "#0f7173" }}>Understanding.</span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }}>
            {[
              {
                num: "01",
                title: "Both Sides of the Picture",
                desc: "Most survey companies do scanning or performance testing. We do both — one team, one survey, one complete understanding of your building."
              },
              {
                num: "02",
                title: "We Understand Buildings",
                desc: "A Chartered Architectural Technologist operates every survey. We don't just capture data — we interpret it in the context of how your building was designed and constructed."
              },
              {
                num: "03",
                title: "Technology-Forward",
                desc: "LiDAR, drone thermography, digital twins, immersive 3D tours. We use the latest survey technology to deliver richer, more accurate, more useful data."
              },
            ].map((item, i) => (
              <div key={i} style={{ padding: "32px 0" }}>
                <div style={{
                  fontFamily: "'Instrument Serif', serif", fontSize: 42, color: "rgba(15,113,115,0.15)",
                  marginBottom: 20, fontWeight: 400,
                }}>{item.num}</div>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14, letterSpacing: "-0.01em" }}>{item.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(26,26,46,0.55)", fontWeight: 300 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES PREVIEW */}
      <section style={{ padding: "100px clamp(24px, 4vw, 64px)", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
            <div>
              <p style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600, marginBottom: 16 }}>Selected Work</p>
              <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(36px, 4vw, 48px)", fontWeight: 400, letterSpacing: "-0.02em" }}>
                Case Studies
              </h2>
            </div>
            <a href="#" style={{ fontSize: 14, color: "#0f7173", fontWeight: 500, textDecoration: "none" }}>View all →</a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
            {[
              { title: "Heritage Distillery Survey", type: "Digital Capture", tags: "LiDAR · Matterport · As-built", color: "#0f7173" },
              { title: "Council Housing Stock Thermal Survey", type: "Building Performance", tags: "Drone Thermography · Airtightness", color: "#e07a5f" },
              { title: "Commercial Office Digital Twin", type: "Digital Capture + Performance", tags: "Scan-to-BIM · U-values · Digital Twin", color: "#1a1a2e" },
            ].map((project, i) => (
              <div key={i} style={{ cursor: "pointer", transition: "transform 0.3s", }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "none"}
              >
                <div style={{
                  height: 240, borderRadius: 12, marginBottom: 20,
                  background: `linear-gradient(135deg, ${project.color}15, ${project.color}08)`,
                  border: `1px solid ${project.color}15`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, color: "rgba(26,26,46,0.25)", letterSpacing: "0.1em", textTransform: "uppercase",
                }}>
                  Project Image
                </div>
                <p style={{ fontSize: 12, color: project.color, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>{project.type}</p>
                <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 22, fontWeight: 400, marginBottom: 8 }}>{project.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(26,26,46,0.4)" }}>{project.tags}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "100px clamp(24px, 4vw, 64px)",
        background: "#1a1a2e", color: "#fff", textAlign: "center",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "clamp(36px, 4vw, 52px)",
            fontWeight: 400, lineHeight: 1.2, marginBottom: 24,
          }}>
            Ready to see your building <span style={{ fontStyle: "italic", color: "#14a3a5" }}>differently?</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: "rgba(255,255,255,0.55)", marginBottom: 40, fontWeight: 300 }}>
            Whether you need a 3D scan, an airtightness test, or a complete building survey — let's talk.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <a href="#" style={{
              padding: "16px 36px", background: "#0f7173", color: "#fff",
              borderRadius: 8, fontWeight: 500, fontSize: 15, textDecoration: "none",
            }}>Book a Discovery Call</a>
            <a href="#" style={{
              padding: "16px 36px", background: "transparent", color: "#fff",
              borderRadius: 8, fontWeight: 500, fontSize: 15, textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.2)",
            }}>Request a Quote</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "60px clamp(24px, 4vw, 64px) 40px",
        background: "#151525", color: "rgba(255,255,255,0.4)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 16 }}>
                <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 24, color: "#fff" }}>Kanna</span>
                <span style={{ fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase", color: "#0f7173", fontWeight: 600 }}>Spatial</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 280, fontWeight: 300 }}>
                Spatial technology and building performance consultancy. Based in Glasgow. Working across the UK.
              </p>
            </div>
            {[
              { title: "Services", links: ["LiDAR Scanning", "3D Virtual Tours", "Scan-to-BIM", "Airtightness Testing", "Thermography", "In-situ U-values"] },
              { title: "Company", links: ["About", "Case Studies", "Blog", "Contact"] },
              { title: "Connect", links: ["LinkedIn", "Instagram", "Email Us"] },
            ].map((col, i) => (
              <div key={i}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.7)", letterSpacing: "0.05em", marginBottom: 16 }}>{col.title}</p>
                {col.links.map(link => (
                  <a key={link} href="#" style={{
                    display: "block", fontSize: 14, color: "rgba(255,255,255,0.4)",
                    textDecoration: "none", marginBottom: 10, fontWeight: 300,
                    transition: "color 0.2s",
                  }}
                    onMouseEnter={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}
                  >{link}</a>
                ))}
              </div>
            ))}
          </div>
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 24, display: "flex", justifyContent: "space-between",
            fontSize: 13, fontWeight: 300,
          }}>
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

export default KannaHomepage;
