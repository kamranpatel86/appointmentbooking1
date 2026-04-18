import { useState, useEffect, useRef } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const G = {
  bg:        "#0d0b0f",
  bgCard:    "#13111a",
  bgDeep:    "#080609",
  surface:   "#1c1826",
  surfaceHi: "#251f34",
  border:    "#2e2640",
  borderHi:  "#4a3d66",
  text:      "#f0eaf8",
  textSub:   "#9e93b8",
  textMute:  "#5c5375",
  gold:      "#d4a843",
  goldLight: "#f0c96a",
  goldDark:  "#a07b22",
  violet:    "#7c5cbf",
  violetLight:"#a97fe0",
  rose:      "#c4607a",
  teal:      "#4db8a8",
  white:     "#ffffff",
  black:     "#000000",
};

const css = String.raw;

// ─── Global Styles ────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{css`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,500&family=DM+Sans:wght@200;300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: ${G.bg};
      color: ${G.text};
      font-weight: 300;
      letter-spacing: 0.01em;
      overflow-x: hidden;
    }

    ::selection { background: ${G.violet}60; color: ${G.goldLight}; }

    h1, h2, h3, h4 {
      font-family: 'Playfair Display', serif;
      font-weight: 400;
      letter-spacing: 0.03em;
    }

    /* ─── Animations ──────────────────────────────────────────────── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(40px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.92); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes slideRight {
      from { opacity: 0; transform: translateX(-24px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes checkDraw {
      from { stroke-dashoffset: 60; }
      to   { stroke-dashoffset: 0; }
    }
    @keyframes auraPulse {
      0%, 100% { box-shadow: 0 0 0 0 ${G.gold}40, 0 0 30px ${G.violet}20; }
      50%       { box-shadow: 0 0 0 14px ${G.gold}00, 0 0 60px ${G.violet}30; }
    }
    @keyframes toastIn {
      from { opacity: 0; transform: translateX(50px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33%       { transform: translateY(-12px) rotate(1deg); }
      66%       { transform: translateY(-6px) rotate(-1deg); }
    }
    @keyframes orb-drift {
      0%, 100% { transform: translate(0,0) scale(1); }
      33%       { transform: translate(40px,-60px) scale(1.1); }
      66%       { transform: translate(-30px,30px) scale(0.95); }
    }
    @keyframes orb-drift2 {
      0%, 100% { transform: translate(0,0) scale(1); }
      50%       { transform: translate(-50px,40px) scale(1.08); }
    }
    @keyframes lineGrow {
      from { transform: scaleX(0); }
      to   { transform: scaleX(1); }
    }
    @keyframes contactFloat {
      0%, 100% { transform: translateY(0) rotate(-2deg); }
      50%       { transform: translateY(-18px) rotate(2deg); }
    }
    @keyframes borderTrace {
      0%   { clip-path: inset(0 100% 100% 0); }
      25%  { clip-path: inset(0 0 100% 0); }
      50%  { clip-path: inset(0 0 0 0); }
      100% { clip-path: inset(0 0 0 0); }
    }
    @keyframes particleDrift {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
      100% { transform: translateY(-100px) translateX(20px) scale(0); opacity: 0; }
    }
    @keyframes gradientFlow {
      0%, 100% { background-position: 0% 50%; }
      50%       { background-position: 100% 50%; }
    }
    @keyframes spinSlow {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes inputGlow {
      from { box-shadow: 0 0 0 0 ${G.violet}40; }
      to   { box-shadow: 0 0 0 6px ${G.violet}00; }
    }

    .fade-up    { animation: fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) both; }
    .fade-in    { animation: fadeIn 0.7s ease both; }
    .scale-in   { animation: scaleIn 0.5s cubic-bezier(0.16,1,0.3,1) both; }
    .slide-in   { animation: slideRight 0.6s cubic-bezier(0.16,1,0.3,1) both; }

    .gold-line {
      display: block;
      width: 56px;
      height: 1px;
      background: linear-gradient(90deg, transparent, ${G.gold}, transparent);
      transform-origin: left;
      animation: lineGrow 0.8s ease both;
    }

    .section-label {
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 10px;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: ${G.gold};
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: ${G.bgDeep}; }
    ::-webkit-scrollbar-thumb { background: ${G.border}; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: ${G.gold}60; }

    /* Shimmer text */
    .shimmer-text {
      background: linear-gradient(90deg, ${G.gold}, ${G.goldLight}, ${G.violetLight}, ${G.gold});
      background-size: 300% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmer 4s linear infinite;
    }
  `}</style>
);

// ─── Toast ─────────────────────────────────────────────────────────────────────
const Toast = ({ msg, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 4500);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      position: "fixed", bottom: 36, right: 36, zIndex: 9999,
      background: `linear-gradient(135deg, ${G.surface}, ${G.surfaceHi})`,
      color: G.text,
      padding: "18px 26px", display: "flex", alignItems: "center", gap: 14,
      borderLeft: `3px solid ${G.gold}`,
      border: `1px solid ${G.border}`,
      animation: "toastIn 0.5s cubic-bezier(0.16,1,0.3,1) both",
      fontFamily: "'DM Sans', sans-serif", fontSize: 13, letterSpacing: "0.05em",
      maxWidth: 340,
      boxShadow: `0 20px 60px ${G.black}60, 0 0 30px ${G.violet}20`,
      backdropFilter: "blur(16px)",
    }}>
      <span style={{
        width: 28, height: 28, borderRadius: "50%",
        background: `linear-gradient(135deg, ${G.gold}30, ${G.violet}30)`,
        border: `1px solid ${G.gold}60`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, color: G.gold, flexShrink: 0,
      }}>✦</span>
      {msg}
      <button onClick={onClose} style={{
        marginLeft: "auto", background: "none", border: "none",
        color: G.textMute, cursor: "pointer", fontSize: 18, lineHeight: 1,
      }}>×</button>
    </div>
  );
};

// ─── Navbar ────────────────────────────────────────────────────────────────────
const Navbar = ({ page, setPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Home", "Services", "Providers", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      transition: "all 0.5s ease",
      background: scrolled ? `${G.bgDeep}e8` : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${G.border}` : "none",
      padding: scrolled ? "14px 56px" : "24px 56px",
      boxShadow: scrolled ? `0 4px 40px ${G.black}60` : "none",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: 1780, margin: "0 auto" }}>
        <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 3 }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, letterSpacing: "0.14em", color: G.text, fontWeight: 500 }}>AURUM</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 8, letterSpacing: "0.34em", color: G.gold, textTransform: "uppercase" }}>Atelier & Spa</span>
        </button>

        <div style={{ display: "flex", gap: 44, alignItems: "center" }}>
          {links.map(l => (
            <button key={l} onClick={() => { setPage(l.toLowerCase()); setMenuOpen(false); }} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 400,
              letterSpacing: "0.22em", textTransform: "uppercase",
              color: page === l.toLowerCase() ? G.gold : G.textSub,
              position: "relative", paddingBottom: 4, transition: "color 0.3s ease",
            }}
              onMouseEnter={e => { if (page !== l.toLowerCase()) e.currentTarget.style.color = G.text; }}
              onMouseLeave={e => { if (page !== l.toLowerCase()) e.currentTarget.style.color = G.textSub; }}
            >
              {l}
              {page === l.toLowerCase() && (
                <span style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: 1,
                  background: `linear-gradient(90deg, transparent, ${G.gold}, transparent)`,
                }} />
              )}
            </button>
          ))}
          <button onClick={() => setPage("booking")} style={{
            background: `linear-gradient(135deg, ${G.gold}, ${G.goldDark})`,
            color: G.black, border: "none",
            padding: "10px 26px", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "0.22em",
            textTransform: "uppercase", transition: "all 0.3s ease",
            fontWeight: 500,
            boxShadow: `0 4px 20px ${G.gold}30`,
          }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 6px 30px ${G.gold}60`; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 4px 20px ${G.gold}30`; e.currentTarget.style.transform = "none"; }}
          >Book Now</button>
        </div>
      </div>
    </nav>
  );
};

// ─── Hero ──────────────────────────────────────────────────────────────────────
const Hero = ({ setPage }) => (
  <section style={{
    minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
    alignItems: "center", textAlign: "center", padding: "140px 56px 100px",
    background: `radial-gradient(ellipse at 20% 50%, ${G.violet}18 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, ${G.gold}12 0%, transparent 55%), radial-gradient(ellipse at 60% 80%, ${G.rose}10 0%, transparent 50%), ${G.bg}`,
    position: "relative", overflow: "hidden",
  }}>
    {/* Animated orbs */}
    <div style={{
      position: "absolute", top: "8%", right: "12%",
      width: 480, height: 480, borderRadius: "50%",
      background: `radial-gradient(circle, ${G.violet}15, transparent 70%)`,
      animation: "orb-drift 18s ease-in-out infinite",
      pointerEvents: "none",
    }} />
    <div style={{
      position: "absolute", bottom: "10%", left: "8%",
      width: 320, height: 320, borderRadius: "50%",
      background: `radial-gradient(circle, ${G.gold}12, transparent 70%)`,
      animation: "orb-drift2 14s ease-in-out infinite",
      pointerEvents: "none",
    }} />
    <div style={{
      position: "absolute", top: "30%", left: "20%",
      width: 180, height: 180, borderRadius: "50%",
      background: `radial-gradient(circle, ${G.teal}10, transparent 70%)`,
      animation: "orb-drift 22s ease-in-out infinite reverse",
      pointerEvents: "none",
    }} />

    {/* Decorative rings */}
    <div style={{
      position: "absolute", top: "12%", right: "10%",
      width: 200, height: 200, borderRadius: "50%",
      border: `1px solid ${G.gold}20`,
      animation: "float 12s ease-in-out infinite",
      pointerEvents: "none",
    }} />
    <div style={{
      position: "absolute", bottom: "18%", left: "14%",
      width: 140, height: 140, borderRadius: "50%",
      border: `1px solid ${G.violet}20`,
      animation: "float 16s ease-in-out infinite 2s",
      pointerEvents: "none",
    }} />

    {/* Grid texture overlay */}
    <div style={{
      position: "absolute", inset: 0,
      backgroundImage: `linear-gradient(${G.text}04 1px, transparent 1px), linear-gradient(90deg, ${G.text}04 1px, transparent 1px)`,
      backgroundSize: "60px 60px",
      pointerEvents: "none",
    }} />

    <span className="section-label fade-up" style={{ animationDelay: "0.1s", position: "relative" }}>Welcome to Aurum</span>
    <span className="gold-line" style={{ margin: "20px auto" }} />

    <h1 className="fade-up" style={{
      fontSize: "clamp(54px, 9vw, 116px)", lineHeight: 1.0,
      color: G.text, fontWeight: 400, marginTop: 12,
      animationDelay: "0.25s", maxWidth: 920, position: "relative",
    }}>
      The Art of<br />
      <em className="shimmer-text" style={{ fontStyle: "italic", fontWeight: 500 }}>Refined Care</em>
    </h1>

    <p className="fade-up" style={{
      marginTop: 32, fontSize: 16, lineHeight: 2, color: G.textSub,
      maxWidth: 540, fontWeight: 300, animationDelay: "0.4s",
      position: "relative",
    }}>
      Where luxury meets wellness. Experience bespoke treatments crafted for those who appreciate the exceptional.
    </p>

    <div className="fade-up" style={{
      marginTop: 60, display: "flex", gap: 20, flexWrap: "wrap",
      justifyContent: "center", animationDelay: "0.55s", position: "relative",
    }}>
      <button onClick={() => setPage("booking")} style={{
        background: `linear-gradient(135deg, ${G.gold}, ${G.goldDark})`,
        color: G.black, border: "none",
        padding: "20px 54px", cursor: "pointer", fontSize: 12,
        fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.24em",
        textTransform: "uppercase", transition: "all 0.4s ease",
        fontWeight: 500,
        boxShadow: `0 8px 40px ${G.gold}40`,
        position: "relative", overflow: "hidden",
      }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 14px 60px ${G.gold}60`; e.currentTarget.style.transform = "translateY(-3px)"; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 8px 40px ${G.gold}40`; e.currentTarget.style.transform = "none"; }}
      >Reserve Your Experience</button>

      <button onClick={() => setPage("services")} style={{
        background: "transparent", color: G.text,
        border: `1px solid ${G.border}`, padding: "20px 54px",
        cursor: "pointer", fontSize: 12,
        fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.24em",
        textTransform: "uppercase", transition: "all 0.4s ease",
      }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.color = G.gold; e.currentTarget.style.boxShadow = `0 0 30px ${G.gold}20`; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.color = G.text; e.currentTarget.style.boxShadow = "none"; }}
      >View Services</button>
    </div>

    {/* Stats */}
    <div className="fade-up" style={{
      marginTop: 100, display: "flex", gap: 72, flexWrap: "wrap", justifyContent: "center",
      borderTop: `1px solid ${G.border}`, paddingTop: 48, animationDelay: "0.7s",
      position: "relative",
    }}>
      {[["12+", "Years of Excellence"], ["3,000+", "Happy Clients"], ["24", "Expert Practitioners"]].map(([n, l]) => (
        <div key={l} style={{ textAlign: "center" }}>
          <div style={{
            fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 400,
            background: `linear-gradient(135deg, ${G.gold}, ${G.goldLight})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>{n}</div>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: G.textMute, marginTop: 6 }}>{l}</div>
        </div>
      ))}
    </div>
  </section>
);

// ─── Services Data ─────────────────────────────────────────────────────────────
const servicesData = [
  { id: 1, name: "Royal Facial", icon: "◈", duration: "90 min", price: "$280", desc: "A deeply indulgent facial using rare botanical extracts. Tailored to your unique skin profile.", accent: G.gold },
  { id: 2, name: "Gold Massage", icon: "◇", duration: "75 min", price: "$320", desc: "24-karat gold-infused therapy that releases tension and revives luminosity from within.", accent: G.goldLight },
  { id: 3, name: "Silk Body Wrap", icon: "◉", duration: "60 min", price: "$240", desc: "Envelop yourself in warming silk minerals and antioxidant-rich clays for total renewal.", accent: G.violetLight },
  { id: 4, name: "Scalp Ritual", icon: "◎", duration: "45 min", price: "$180", desc: "A ceremonial scalp treatment restoring balance, circulation, and profound relaxation.", accent: G.teal },
  { id: 5, name: "Hydrotherapy", icon: "◑", duration: "60 min", price: "$260", desc: "Ancient water therapies modernized — alternating mineral pools to restore your vitality.", accent: G.rose },
  { id: 6, name: "Bespoke Glow", icon: "◆", duration: "120 min", price: "$420", desc: "Our signature full-body experience combining facial, massage, and wrap into one journey.", accent: G.violet },
];

const ServiceCard = ({ s, onClick, minimal, selected }) => {
  const [hov, setHov] = useState(false);
  const accent = s.accent || G.gold;
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: selected
        ? `linear-gradient(135deg, ${G.surface}, ${accent}20)`
        : hov
          ? `linear-gradient(135deg, ${G.surface}, ${G.surfaceHi})`
          : G.bgCard,
      border: `1px solid ${selected ? accent : hov ? G.border : G.border}`,
      padding: minimal ? "32px 28px" : "40px 36px",
      cursor: onClick ? "pointer" : "default", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
      transform: hov ? "translateY(-8px)" : "none",
      boxShadow: hov ? `0 24px 64px ${accent}25` : selected ? `0 8px 30px ${accent}20` : "none",
      position: "relative", overflow: "hidden",
    }}>
      {/* Top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        opacity: hov || selected ? 1 : 0,
        transition: "opacity 0.3s",
      }} />
      {/* Glow orb */}
      <div style={{
        position: "absolute", top: -30, right: -30, width: 120, height: 120,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${accent}15, transparent 70%)`,
        opacity: hov ? 1 : 0, transition: "opacity 0.4s",
        pointerEvents: "none",
      }} />

      {selected && (
        <div style={{
          position: "absolute", top: 14, right: 14,
          width: 24, height: 24, borderRadius: "50%",
          background: `linear-gradient(135deg, ${accent}, ${accent}80)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, color: G.black, fontWeight: 700,
          boxShadow: `0 4px 12px ${accent}40`,
        }}>✓</div>
      )}

      <div style={{
        fontSize: 28, marginBottom: 20,
        color: accent, filter: hov ? `drop-shadow(0 0 8px ${accent}60)` : "none",
        transition: "filter 0.3s",
      }}>{s.icon}</div>
      <h3 style={{
        fontSize: 22, fontWeight: 400, color: G.text,
        marginBottom: 10, fontFamily: "'Playfair Display', serif",
      }}>{s.name}</h3>
      <p style={{ fontSize: 13, color: G.textSub, lineHeight: 1.85, marginBottom: 22 }}>{s.desc}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, letterSpacing: "0.16em", color: G.textMute }}>{s.duration}</span>
        <span style={{
          fontFamily: "'Playfair Display', serif", fontSize: 24,
          color: accent, fontWeight: 400,
        }}>{s.price}</span>
      </div>
      {onClick && (
        <div style={{
          marginTop: 20, fontSize: 11, letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: hov ? accent : G.textMute, transition: "color 0.3s",
        }}>
          Book This →
        </div>
      )}
    </div>
  );
};

// ─── How It Works ──────────────────────────────────────────────────────────────
const HowItWorks = () => {
  const steps = [
    { n: "01", title: "Choose Your Experience", desc: "Browse our curated collection of treatments and select the one that speaks to you.", color: G.gold },
    { n: "02", title: "Select Your Practitioner", desc: "Choose from our team of certified specialists, each an expert in their craft.", color: G.violetLight },
    { n: "03", title: "Pick Your Moment", desc: "Select a date and time that aligns with your schedule and intentions.", color: G.teal },
    { n: "04", title: "Arrive & Surrender", desc: "We take care of everything. Simply arrive and allow yourself to be renewed.", color: G.rose },
  ];
  return (
    <section style={{
      padding: "120px 56px",
      background: `linear-gradient(180deg, ${G.bgDeep} 0%, ${G.bg} 100%)`,
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(${G.violet}08 1px, transparent 1px)`,
        backgroundSize: "30px 30px", pointerEvents: "none",
      }} />
      <div style={{ maxWidth: 1780, margin: "0 auto", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <span className="section-label">The Process</span>
          <span className="gold-line" style={{ margin: "18px auto" }} />
          <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", color: G.text, fontWeight: 400 }}>How It Works</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 2 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              background: G.bgCard,
              border: `1px solid ${G.border}`,
              padding: "52px 36px", position: "relative", overflow: "hidden",
              transition: "border-color 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = s.color + "60"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; }}
            >
              <div style={{
                fontFamily: "'Playfair Display', serif", fontSize: 80,
                color: `${s.color}10`, position: "absolute", top: 8, right: 14,
                lineHeight: 1, fontWeight: 700, letterSpacing: "-2px",
              }}>{s.n}</div>
              <div style={{
                fontSize: 13, color: s.color, marginBottom: 18,
                fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.12em",
                fontWeight: 500,
              }}>{s.n}</div>
              <h4 style={{ fontSize: 20, color: G.text, fontWeight: 400, marginBottom: 14 }}>{s.title}</h4>
              <p style={{ fontSize: 13, color: G.textSub, lineHeight: 1.9 }}>{s.desc}</p>
              <div style={{
                position: "absolute", bottom: 0, left: 0,
                width: "40%", height: 2,
                background: `linear-gradient(90deg, ${s.color}60, transparent)`,
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Home Page ─────────────────────────────────────────────────────────────────
const HomePage = ({ setPage, setBooking }) => (
  <div>
    <Hero setPage={setPage} />

    <section style={{
      padding: "120px 56px",
      background: G.bg,
    }}>
      <div style={{ maxWidth: 1780, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <span className="section-label">Our Offerings</span>
          <span className="gold-line" style={{ margin: "18px auto" }} />
          <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", color: G.text, fontWeight: 400 }}>Curated Treatments</h2>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 2, background: G.border + "40",
        }}>
          {servicesData.slice(0, 3).map(s => (
            <ServiceCard key={s.id} s={s} minimal onClick={() => { setBooking(b => ({ ...b, service: s })); setPage("booking"); }} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 56 }}>
          <button onClick={() => setPage("services")} style={{
            background: "transparent", color: G.text,
            border: `1px solid ${G.border}`, padding: "16px 48px",
            cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", transition: "all 0.35s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.color = G.gold; e.currentTarget.style.boxShadow = `0 0 30px ${G.gold}20`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.color = G.text; e.currentTarget.style.boxShadow = "none"; }}
          >Explore All Services</button>
        </div>
      </div>
    </section>

    <HowItWorks />

    {/* CTA Band */}
    <section style={{
      padding: "120px 56px",
      background: `linear-gradient(135deg, ${G.bgDeep} 0%, ${G.surface}60 50%, ${G.bgDeep} 100%)`,
      textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse at center, ${G.violet}15, transparent 70%)`,
        pointerEvents: "none",
      }} />
      <span className="section-label" style={{ position: "relative" }}>Reserve Your Time</span>
      <span className="gold-line" style={{ margin: "18px auto" }} />
      <h2 style={{
        fontSize: "clamp(32px, 5vw, 58px)", color: G.text, fontWeight: 400,
        maxWidth: 640, margin: "0 auto 40px", position: "relative",
      }}>
        Begin Your Journey to <em style={{ fontStyle: "italic", color: G.goldLight }}>Radiance</em>
      </h2>
      <button onClick={() => setPage("booking")} style={{
        background: `linear-gradient(135deg, ${G.gold}, ${G.goldDark})`,
        color: G.black, border: "none",
        padding: "20px 64px", cursor: "pointer",
        fontFamily: "'DM Sans', sans-serif", fontSize: 12,
        letterSpacing: "0.24em", textTransform: "uppercase", transition: "all 0.3s",
        fontWeight: 500, position: "relative",
        boxShadow: `0 8px 40px ${G.gold}40`,
      }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 14px 60px ${G.gold}60`; e.currentTarget.style.transform = "translateY(-3px)"; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 8px 40px ${G.gold}40`; e.currentTarget.style.transform = "none"; }}
      >Book Your Appointment</button>
    </section>
  </div>
);

// ─── Services Page ─────────────────────────────────────────────────────────────
const ServicesPage = ({ setPage, setBooking }) => (
  <section style={{ padding: "140px 56px 100px", minHeight: "100vh", background: G.bg }}>
    <div style={{ maxWidth: 1780, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 80 }}>
        <span className="section-label">What We Offer</span>
        <span className="gold-line" style={{ margin: "18px auto" }} />
        <h1 style={{ fontSize: "clamp(40px, 6vw, 76px)", fontWeight: 400, color: G.text }}>Our Services</h1>
        <p style={{ marginTop: 20, fontSize: 15, color: G.textSub, maxWidth: 480, margin: "20px auto 0", lineHeight: 1.9 }}>
          Each treatment is a carefully orchestrated ritual, designed to restore, renew, and transform.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 2, background: G.border + "40" }}>
        {servicesData.map(s => (
          <ServiceCard key={s.id} s={s} onClick={() => { setBooking(b => ({ ...b, service: s, step: 2 })); setPage("booking"); }} />
        ))}
      </div>
    </div>
  </section>
);

// ─── Providers Data ─────────────────────────────────────────────────────────────
const providersData = [
  { id: 1, name: "Isabelle Laurent", role: "Senior Esthetician", specialty: "Facial & Skin Therapy", avail: true, initials: "IL", color: "#7c5cbf" },
  { id: 2, name: "Marcus Chen", role: "Master Massage Therapist", specialty: "Deep Tissue & Gold Therapy", avail: true, initials: "MC", color: "#4db8a8" },
  { id: 3, name: "Sophia Reyes", role: "Holistic Practitioner", specialty: "Body Wraps & Hydrotherapy", avail: false, initials: "SR", color: "#c4607a" },
  { id: 4, name: "Alexandre Noir", role: "Scalp & Hair Specialist", specialty: "Scalp Rituals & Treatments", avail: true, initials: "AN", color: "#d4a843" },
  { id: 5, name: "Mia Sinclair", role: "Wellness Director", specialty: "Bespoke & Signature Journeys", avail: true, initials: "MS", color: "#a97fe0" },
  { id: 6, name: "Jin Park", role: "Hydrotherapy Expert", specialty: "Water Therapies & Renewal", avail: false, initials: "JP", color: "#6ba5d8" },
];

const ProviderCard = ({ p, onClick, selected }) => {
  const [hov, setHov] = useState(false);
  const active = selected || hov;
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: selected
        ? `linear-gradient(135deg, ${G.surface}, ${p.color}20)`
        : hov ? G.surface : G.bgCard,
      border: `1px solid ${active ? p.color + "80" : G.border}`,
      padding: "40px 32px", textAlign: "center", cursor: onClick ? "pointer" : "default",
      transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
      transform: active ? "translateY(-6px)" : "none",
      boxShadow: active ? `0 20px 60px ${p.color}25` : "none",
      position: "relative",
    }}>
      {selected && (
        <div style={{
          position: "absolute", top: 14, right: 14,
          width: 24, height: 24, borderRadius: "50%",
          background: `linear-gradient(135deg, ${G.gold}, ${G.goldDark})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, color: G.black, fontWeight: 700,
        }}>✓</div>
      )}
      <div style={{
        width: 84, height: 84, borderRadius: "50%",
        background: `linear-gradient(135deg, ${p.color}40, ${p.color}20)`,
        margin: "0 auto 22px",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Playfair Display', serif", fontSize: 22, color: G.text,
        border: `2px solid ${active ? p.color : G.border}`,
        transition: "all 0.35s",
        boxShadow: active ? `0 0 0 6px ${p.color}20` : "none",
      }}>{p.initials}</div>
      <h3 style={{ fontSize: 20, fontWeight: 400, color: G.text, marginBottom: 5 }}>{p.name}</h3>
      <p style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: p.color, marginBottom: 10, fontWeight: 500 }}>{p.role}</p>
      <p style={{ fontSize: 13, color: G.textSub, marginBottom: 22, lineHeight: 1.7 }}>{p.specialty}</p>
      <span style={{
        display: "inline-block", padding: "5px 16px", fontSize: 9,
        letterSpacing: "0.2em", textTransform: "uppercase",
        background: p.avail ? `${G.gold}15` : `${G.textMute}15`,
        color: p.avail ? G.gold : G.textMute,
        border: `1px solid ${p.avail ? G.gold + "40" : G.textMute + "40"}`,
      }}>
        {p.avail ? "Available" : "Fully Booked"}
      </span>
    </div>
  );
};

const ProvidersPage = () => (
  <section style={{ padding: "140px 56px 100px", minHeight: "100vh", background: G.bg }}>
    <div style={{ maxWidth: 1780, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 80 }}>
        <span className="section-label">Our Team</span>
        <span className="gold-line" style={{ margin: "18px auto" }} />
        <h1 style={{ fontSize: "clamp(40px, 6vw, 76px)", fontWeight: 400, color: G.text }}>The Practitioners</h1>
        <p style={{ marginTop: 20, fontSize: 15, color: G.textSub, maxWidth: 500, margin: "20px auto 0", lineHeight: 1.9 }}>
          Each specialist is meticulously selected for their mastery, intuition, and devotion to the art of care.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 2, background: G.border + "40" }}>
        {providersData.map(p => <ProviderCard key={p.id} p={p} />)}
      </div>
    </div>
  </section>
);

// ─── Calendar ─────────────────────────────────────────────────────────────────
const CalendarPicker = ({ selectedDate, onSelect }) => {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const year = viewDate.getFullYear(), month = viewDate.getMonth();
  const monthName = viewDate.toLocaleString("default", { month: "long" });
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const isDisabled = (d) => {
    if (!d) return true;
    const dt = new Date(year, month, d);
    return dt < new Date(today.getFullYear(), today.getMonth(), today.getDate()) || dt.getDay() === 0;
  };
  const isSelected = (d) => selectedDate && d && selectedDate.getFullYear() === year && selectedDate.getMonth() === month && selectedDate.getDate() === d;

  return (
    <div style={{ background: G.bgCard, border: `1px solid ${G.border}`, padding: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <button onClick={() => setViewDate(new Date(year, month - 1, 1))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: G.textMute, transition: "color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.color = G.gold} onMouseLeave={e => e.currentTarget.style.color = G.textMute}>‹</button>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: G.text }}>{monthName} {year}</span>
        <button onClick={() => setViewDate(new Date(year, month + 1, 1))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: G.textMute, transition: "color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.color = G.gold} onMouseLeave={e => e.currentTarget.style.color = G.textMute}>›</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 8 }}>
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (
          <div key={d} style={{ textAlign: "center", fontSize: 10, letterSpacing: "0.14em", color: G.textMute, padding: "0 0 8px" }}>{d}</div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
        {cells.map((d, i) => (
          <button key={i} disabled={isDisabled(d)} onClick={() => d && !isDisabled(d) && onSelect(new Date(year, month, d))} style={{
            aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: 300,
            background: isSelected(d) ? `linear-gradient(135deg, ${G.gold}, ${G.goldDark})` : "transparent",
            color: !d ? "transparent" : isDisabled(d) ? G.textMute + "40" : isSelected(d) ? G.black : G.text,
            border: isSelected(d) ? "none" : "1px solid transparent",
            cursor: d && !isDisabled(d) ? "pointer" : "default",
            transition: "all 0.2s",
            borderRadius: 0,
          }}
            onMouseEnter={e => { if (d && !isDisabled(d) && !isSelected(d)) { e.currentTarget.style.background = G.gold + "20"; e.currentTarget.style.borderColor = G.gold + "40"; } }}
            onMouseLeave={e => { if (!isSelected(d)) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "transparent"; } }}
          >{d || ""}</button>
        ))}
      </div>
    </div>
  );
};

const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];
const unavailable = ["10:30", "13:30", "16:00"];

// ─── Booking ──────────────────────────────────────────────────────────────────
const ConfirmationSuccess = ({ booking, setBooking }) => (
  <section style={{ padding: "140px 56px", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: G.bg }}>
    <div className="scale-in" style={{ textAlign: "center", maxWidth: 580 }}>
      <div style={{
        width: 96, height: 96, borderRadius: "50%",
        border: `2px solid ${G.gold}`,
        margin: "0 auto 44px", display: "flex", alignItems: "center", justifyContent: "center",
        animation: "auraPulse 2s 3",
        background: `radial-gradient(circle, ${G.gold}10, transparent)`,
      }}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M8 21 L17 30 L32 12" stroke={G.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="60" strokeDashoffset="0" style={{ animation: "checkDraw 0.8s ease 0.3s both" }} />
        </svg>
      </div>
      <span className="section-label">Booking Confirmed</span>
      <span className="gold-line" style={{ margin: "18px auto" }} />
      <h1 style={{ fontSize: "clamp(36px, 5vw, 58px)", fontWeight: 400, color: G.text, marginBottom: 18 }}>
        We Look Forward to<br /><em style={{ fontStyle: "italic", color: G.goldLight }}>Welcoming You</em>
      </h1>
      <p style={{ fontSize: 14, color: G.textSub, lineHeight: 1.9, marginBottom: 52 }}>
        Your appointment has been reserved. A confirmation has been sent to <strong style={{ color: G.text }}>{booking.email}</strong>.
      </p>
      <div style={{ background: G.bgCard, border: `1px solid ${G.border}`, padding: "36px", marginBottom: 44, textAlign: "left" }}>
        {[booking.service].filter(Boolean).map((s) => (
          <div key={s.name} style={{ display: "flex", justifyContent: "space-between", marginBottom: 22, paddingBottom: 22, borderBottom: `1px solid ${G.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 22, color: G.gold }}>{s.icon}</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: G.text }}>{s.name}</span>
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: G.gold }}>{s.price}</span>
          </div>
        ))}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[["Practitioner", booking.provider?.name], ["Date", booking.date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })], ["Time", booking.time]].map(([k, v]) => v && (
            <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: G.textMute }}>{k}</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: G.text }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <button onClick={() => setBooking({ step: 1 })} style={{
        background: "none", border: `1px solid ${G.border}`, color: G.textSub,
        padding: "14px 40px", cursor: "pointer",
        fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase",
        transition: "all 0.3s",
      }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.color = G.gold; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.color = G.textSub; }}
      >Book Another Appointment</button>
    </div>
  </section>
);

const BookingPage = ({ booking, setBooking, showToast }) => {
  const step = booking.step || 1;
  const steps = ["Service", "Provider", "Date & Time", "Your Details", "Confirm"];
  const setStep = (s) => setBooking(b => ({ ...b, step: s }));
  const canNext = () => {
    if (step === 1) return !!booking.service;
    if (step === 2) return !!booking.provider;
    if (step === 3) return !!booking.date && !!booking.time;
    if (step === 4) return booking.name && booking.email && booking.phone;
    return true;
  };
  const handleConfirm = () => {
    setBooking(b => ({ ...b, confirmed: true }));
    showToast("Your appointment has been confirmed. A confirmation email is on its way.");
  };
  if (booking.confirmed) return <ConfirmationSuccess booking={booking} setBooking={setBooking} />;

  return (
    <section style={{ padding: "120px 56px 80px", minHeight: "100vh", background: G.bg }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-label">Reserve</span>
          <span className="gold-line" style={{ margin: "18px auto" }} />
          <h1 style={{ fontSize: "clamp(36px, 5vw, 62px)", fontWeight: 400, color: G.text }}>Book Your Appointment</h1>
        </div>

        {/* Progress */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 72, position: "relative" }}>
          {steps.map((s, i) => {
            const n = i + 1, done = step > n, active = step === n;
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div onClick={() => done && setStep(n)} style={{
                    width: 38, height: 38, borderRadius: "50%",
                    background: done ? `linear-gradient(135deg, ${G.gold}, ${G.goldDark})` : active ? G.violet : G.bgCard,
                    border: `1px solid ${done ? G.gold : active ? G.violet : G.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: done ? G.black : active ? G.white : G.textMute,
                    fontSize: done ? 14 : 12, fontFamily: "'DM Sans', sans-serif",
                    cursor: done ? "pointer" : "default", transition: "all 0.3s",
                    boxShadow: active ? `0 0 20px ${G.violet}40` : "none",
                  }}>{done ? "✓" : n}</div>
                  <span style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: active ? G.text : G.textMute, whiteSpace: "nowrap" }}>{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{ flex: 1, height: 1, background: done ? `linear-gradient(90deg, ${G.gold}, ${G.goldDark})` : G.border, margin: "0 8px", marginBottom: 24, transition: "background 0.5s" }} />
                )}
              </div>
            );
          })}
        </div>

        <div className="scale-in" key={step} style={{ animation: "scaleIn 0.4s cubic-bezier(0.16,1,0.3,1) both" }}>
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 400, color: G.text, marginBottom: 8, textAlign: "center" }}>Choose Your Treatment</h2>
              <p style={{ textAlign: "center", color: G.textSub, fontSize: 13, marginBottom: 40, lineHeight: 1.7 }}>Select the experience that calls to you</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 2 }}>
                {servicesData.map(s => (
                  <ServiceCard key={s.id} s={s} minimal onClick={() => setBooking(b => ({ ...b, service: s }))} selected={booking.service?.id === s.id} />
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 400, color: G.text, marginBottom: 8, textAlign: "center" }}>Select Your Practitioner</h2>
              <p style={{ textAlign: "center", color: G.textSub, fontSize: 13, marginBottom: 40 }}>Each specialist is a master of their craft</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 2 }}>
                {providersData.filter(p => p.avail).map(p => (
                  <ProviderCard key={p.id} p={p} selected={booking.provider?.id === p.id} onClick={() => setBooking(b => ({ ...b, provider: p }))} />
                ))}
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 400, color: G.text, marginBottom: 8, textAlign: "center" }}>Select Date & Time</h2>
              <p style={{ textAlign: "center", color: G.textSub, fontSize: 13, marginBottom: 40 }}>Choose a moment that is yours</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                <CalendarPicker selectedDate={booking.date} onSelect={d => setBooking(b => ({ ...b, date: d }))} />
                <div>
                  <p style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: G.gold, marginBottom: 20, fontWeight: 500 }}>Available Times</p>
                  {booking.date ? (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                      {timeSlots.map(t => {
                        const busy = unavailable.includes(t), sel = booking.time === t;
                        return (
                          <button key={t} disabled={busy} onClick={() => !busy && setBooking(b => ({ ...b, time: t }))} style={{
                            padding: "12px 6px", fontSize: 12, fontFamily: "'DM Sans', sans-serif",
                            background: sel ? `linear-gradient(135deg, ${G.gold}, ${G.goldDark})` : busy ? G.bgCard : G.bgCard,
                            border: `1px solid ${sel ? G.gold : busy ? G.border + "40" : G.border}`,
                            color: sel ? G.black : busy ? G.textMute + "60" : G.text,
                            cursor: busy ? "not-allowed" : "pointer", transition: "all 0.2s",
                            textDecoration: busy ? "line-through" : "none",
                          }}
                            onMouseEnter={e => { if (!busy && !sel) { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.background = G.gold + "15"; } }}
                            onMouseLeave={e => { if (!sel) { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.background = G.bgCard; } }}
                          >{t}</button>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{ padding: "48px 24px", textAlign: "center", border: `1px dashed ${G.border}`, color: G.textMute, fontSize: 13 }}>
                      Please select a date first
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          {step === 4 && (
            <div style={{ maxWidth: 560, margin: "0 auto" }}>
              <h2 style={{ fontSize: 28, fontWeight: 400, color: G.text, marginBottom: 8, textAlign: "center" }}>Your Details</h2>
              <p style={{ textAlign: "center", color: G.textSub, fontSize: 13, marginBottom: 48 }}>So we can personalise your experience</p>
              {[["Full Name", "name", "text", "e.g. Isabella Moore"], ["Email Address", "email", "email", "your@email.com"], ["Phone Number", "phone", "tel", "+1 (555) 000-0000"], ["Special Requests", "notes", "text", "Any preferences, allergies, or requests..."]].map(([label, field, type, ph]) => (
                <div key={field} style={{ marginBottom: 28 }}>
                  <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: G.textMute, marginBottom: 10 }}>{label}</label>
                  <input type={type} placeholder={ph} value={booking[field] || ""} onChange={e => setBooking(b => ({ ...b, [field]: e.target.value }))} style={{
                    width: "100%", padding: "14px 18px", border: `1px solid ${G.border}`,
                    background: G.bgCard, color: G.text, fontSize: 14,
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 300, outline: "none",
                    transition: "border 0.2s, box-shadow 0.2s",
                  }}
                    onFocus={e => { e.currentTarget.style.borderColor = G.violet; e.currentTarget.style.boxShadow = `0 0 0 3px ${G.violet}20`; }}
                    onBlur={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>
              ))}
            </div>
          )}
          {step === 5 && (
            <div style={{ maxWidth: 580, margin: "0 auto" }}>
              <h2 style={{ fontSize: 28, fontWeight: 400, color: G.text, marginBottom: 48, textAlign: "center" }}>Review & Confirm</h2>
              <div style={{ background: G.bgCard, border: `1px solid ${G.border}`, padding: "40px" }}>
                <div style={{ borderBottom: `1px solid ${G.border}`, paddingBottom: 24, marginBottom: 24 }}>
                  <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: G.gold, marginBottom: 18, fontWeight: 500 }}>Your Appointment</div>
                  {[["Service", booking.service?.name, booking.service?.price], ["Duration", booking.service?.duration], ["Practitioner", booking.provider?.name], ["Date", booking.date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })], ["Time", booking.time]].map(([k, v, extra]) => v && (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
                      <span style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: G.textMute }}>{k}</span>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: G.text }}>
                        {v} {extra && <span style={{ color: G.gold }}>{extra}</span>}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: G.gold, marginBottom: 18, fontWeight: 500 }}>Guest Details</div>
                  {[["Name", booking.name], ["Email", booking.email], ["Phone", booking.phone]].map(([k, v]) => v && (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
                      <span style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: G.textMute }}>{k}</span>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: G.text }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={handleConfirm} style={{
                width: "100%", marginTop: 28, padding: "18px",
                background: `linear-gradient(135deg, ${G.gold}, ${G.goldDark})`,
                border: "none", color: G.black, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.24em",
                textTransform: "uppercase", transition: "all 0.3s",
                fontWeight: 500, animation: "auraPulse 2s infinite",
                boxShadow: `0 8px 40px ${G.gold}40`,
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 14px 60px ${G.gold}60`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 8px 40px ${G.gold}40`; }}
              >Confirm My Appointment</button>
            </div>
          )}
        </div>

        {step < 5 && (
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 64 }}>
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} style={{
                background: "none", border: `1px solid ${G.border}`, color: G.textSub,
                padding: "12px 36px", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase",
                transition: "all 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.color = G.gold; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.color = G.textSub; }}
              >← Back</button>
            ) : <div />}
            <button disabled={!canNext()} onClick={() => setStep(step + 1)} style={{
              background: canNext() ? `linear-gradient(135deg, ${G.gold}, ${G.goldDark})` : G.bgCard,
              border: "none", color: canNext() ? G.black : G.textMute,
              padding: "14px 54px", cursor: canNext() ? "pointer" : "not-allowed",
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.2em",
              textTransform: "uppercase", transition: "all 0.3s",
              fontWeight: canNext() ? 500 : 300,
              boxShadow: canNext() ? `0 6px 30px ${G.gold}30` : "none",
            }}
              onMouseEnter={e => { if (canNext()) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 10px 40px ${G.gold}50`; } }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = canNext() ? `0 6px 30px ${G.gold}30` : "none"; }}
            >Continue →</button>
          </div>
        )}
      </div>
    </section>
  );
};

// ─── Contact Page (COMPLETELY REDESIGNED) ─────────────────────────────────────
const ContactPage = ({ showToast }) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [focusField, setFocusField] = useState(null);
  const [hovCard, setHovCard] = useState(null);

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      showToast("Message received. We will be in touch shortly.");
    }, 1600);
  };

  const inputStyle = (field) => ({
    width: "100%", padding: "16px 18px",
    border: `1px solid ${focusField === field ? G.violet : G.border}`,
    background: focusField === field ? `${G.violet}08` : G.bg,
    color: G.text, fontSize: 14,
    fontFamily: "'DM Sans', sans-serif", fontWeight: 300, outline: "none",
    transition: "all 0.3s ease",
    boxShadow: focusField === field ? `0 0 0 4px ${G.violet}15` : "none",
  });

  const infoCards = [
    { icon: "◈", label: "Location", value: "14 Rue de la Paix\nParis 75001, France", color: G.gold },
    { icon: "◎", label: "Hours", value: "Mon — Sat: 9:00 — 20:00\nSunday: 10:00 — 18:00", color: G.violetLight },
    { icon: "◇", label: "Telephone", value: "+33 1 42 00 00 00", color: G.teal },
    { icon: "◉", label: "Email", value: "reserve@aurumatelier.com", color: G.rose },
  ];

  return (
    <section style={{
      padding: "140px 0 0",
      minHeight: "100vh",
      background: `radial-gradient(ellipse at 70% 20%, ${G.violet}15 0%, transparent 55%), radial-gradient(ellipse at 20% 80%, ${G.gold}10 0%, transparent 50%), ${G.bg}`,
      position: "relative", overflow: "hidden",
    }}>
      {/* Background decoratives */}
      <div style={{
        position: "absolute", top: "5%", right: "5%", width: 500, height: 500,
        borderRadius: "50%", border: `1px solid ${G.violet}15`,
        animation: "spinSlow 40s linear infinite", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: "8%", right: "8%", width: 300, height: 300,
        borderRadius: "50%", border: `1px solid ${G.gold}10`,
        animation: "spinSlow 25s linear infinite reverse", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "5%", width: 400, height: 400,
        borderRadius: "50%", background: `radial-gradient(circle, ${G.violet}08, transparent 70%)`,
        animation: "orb-drift 20s ease-in-out infinite", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1780, margin: "0 auto", padding: "0 56px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 100, position: "relative" }}>
          <span className="section-label" style={{ animationDelay: "0.1s" }}>Get in Touch</span>
          <span className="gold-line" style={{ margin: "20px auto" }} />
          <h1 style={{
            fontSize: "clamp(48px, 7vw, 88px)", fontWeight: 400,
            color: G.text, lineHeight: 1.05,
          }}>
            Let's Start a<br />
            <em className="shimmer-text" style={{ fontStyle: "italic" }}>Conversation</em>
          </h1>
          <p style={{
            marginTop: 28, fontSize: 16, lineHeight: 2, color: G.textSub,
            maxWidth: 520, margin: "28px auto 0",
          }}>
            We'd love to hear from you. Whether you have a question about our treatments, want to discuss a bespoke experience, or simply wish to say hello.
          </p>
        </div>

        {/* Info Cards Row */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 2, marginBottom: 2,
          background: G.border + "40",
        }}>
          {infoCards.map((card, i) => (
            <div key={card.label}
              onMouseEnter={() => setHovCard(i)}
              onMouseLeave={() => setHovCard(null)}
              style={{
                background: hovCard === i
                  ? `linear-gradient(135deg, ${G.surface}, ${card.color}15)`
                  : G.bgCard,
                padding: "40px 36px",
                transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                transform: hovCard === i ? "translateY(-4px)" : "none",
                boxShadow: hovCard === i ? `0 20px 50px ${card.color}20` : "none",
                position: "relative", overflow: "hidden",
                cursor: "default",
              }}>
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, transparent, ${card.color}80, transparent)`,
                opacity: hovCard === i ? 1 : 0, transition: "opacity 0.3s",
              }} />
              <div style={{
                fontSize: 28, color: card.color, marginBottom: 18,
                filter: hovCard === i ? `drop-shadow(0 0 10px ${card.color}60)` : "none",
                transition: "filter 0.3s",
              }}>{card.icon}</div>
              <div style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: card.color, marginBottom: 14, fontWeight: 500 }}>{card.label}</div>
              <div style={{ fontSize: 14, color: G.textSub, lineHeight: 1.9, whiteSpace: "pre-line" }}>{card.value}</div>
            </div>
          ))}
        </div>

        {/* Main Contact Panel */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1.4fr",
          gap: 2, background: G.border + "40",
          marginBottom: 120,
        }}>
          {/* Left: Info + Map */}
          <div style={{
            background: `linear-gradient(160deg, ${G.surface} 0%, ${G.bgDeep} 100%)`,
            padding: "72px 56px",
            position: "relative", overflow: "hidden",
          }}>
            {/* Decorative orb */}
            <div style={{
              position: "absolute", top: -80, right: -80, width: 280, height: 280,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${G.violet}20, transparent 70%)`,
              pointerEvents: "none",
            }} />

            <h3 style={{
              fontSize: 36, fontWeight: 400, color: G.text,
              marginBottom: 14, position: "relative",
              fontFamily: "'Playfair Display', serif",
            }}>Visit Aurum</h3>
            <p style={{ fontSize: 14, color: G.textSub, lineHeight: 1.9, marginBottom: 52, position: "relative" }}>
              Our atelier awaits you in the heart of Paris. A sanctuary where time slows and the world outside fades.
            </p>

            {/* Animated decorative line */}
            <div style={{ width: "100%", height: 1, background: `linear-gradient(90deg, ${G.gold}40, transparent)`, marginBottom: 52 }} />

            {/* Social / CTA */}
            <div style={{ position: "relative" }}>
              <div style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: G.textMute, marginBottom: 24, fontWeight: 500 }}>Follow Our Journey</div>
              <div style={{ display: "flex", gap: 12 }}>
                {["Instagram", "Pinterest", "Facebook"].map(s => (
                  <div key={s} style={{
                    padding: "8px 18px", fontSize: 10,
                    letterSpacing: "0.16em", textTransform: "uppercase",
                    border: `1px solid ${G.border}`, color: G.textSub,
                    cursor: "pointer", transition: "all 0.25s",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.color = G.gold; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.color = G.textSub; }}
                  >{s}</div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div style={{
              marginTop: 56, height: 220,
              background: `linear-gradient(135deg, ${G.gold}08, ${G.violet}08)`,
              border: `1px solid ${G.border}`,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 12,
              position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: `linear-gradient(${G.text}04 1px, transparent 1px), linear-gradient(90deg, ${G.text}04 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }} />
              <div style={{ fontSize: 32, color: G.gold, animation: "contactFloat 4s ease-in-out infinite", position: "relative" }}>◈</div>
              <span style={{ fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: G.textMute, position: "relative" }}>Paris, France</span>
              <span style={{ fontSize: 12, color: G.textSub, position: "relative" }}>14 Rue de la Paix</span>
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ background: G.bgCard, padding: "72px 64px", position: "relative", overflow: "hidden" }}>
            {/* Decorative corner */}
            <div style={{
              position: "absolute", top: 0, right: 0, width: 120, height: 120,
              background: `linear-gradient(225deg, ${G.violet}15, transparent)`,
              pointerEvents: "none",
            }} />

            <h3 style={{
              fontSize: 36, fontWeight: 400, color: G.text,
              marginBottom: 14, fontFamily: "'Playfair Display', serif",
            }}>Send a Message</h3>
            <p style={{ fontSize: 14, color: G.textSub, lineHeight: 1.9, marginBottom: 48 }}>
              Your inquiry will receive a personal response within 24 hours.
            </p>

            {/* Two-column name/email */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              {[["Your Name", "name", "text"], ["Email Address", "email", "email"]].map(([label, field, type]) => (
                <div key={field}>
                  <label style={{ display: "block", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: focusField === field ? G.violet : G.textMute, marginBottom: 10, transition: "color 0.3s" }}>{label}</label>
                  <input type={type} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    onFocus={() => setFocusField(field)} onBlur={() => setFocusField(null)}
                    style={inputStyle(field)} />
                </div>
              ))}
            </div>

            {/* Phone + Subject */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              {[["Phone (Optional)", "phone", "tel"], ["Subject", "subject", "text"]].map(([label, field, type]) => (
                <div key={field}>
                  <label style={{ display: "block", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: focusField === field ? G.violet : G.textMute, marginBottom: 10, transition: "color 0.3s" }}>{label}</label>
                  <input type={type} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    onFocus={() => setFocusField(field)} onBlur={() => setFocusField(null)}
                    style={inputStyle(field)} />
                </div>
              ))}
            </div>

            {/* Message */}
            <div style={{ marginBottom: 40 }}>
              <label style={{ display: "block", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: focusField === "message" ? G.violet : G.textMute, marginBottom: 10, transition: "color 0.3s" }}>Your Message</label>
              <textarea rows={6} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                onFocus={() => setFocusField("message")} onBlur={() => setFocusField(null)}
                style={{ ...inputStyle("message"), resize: "none" }} />
            </div>

            {/* Submit */}
            <button onClick={handleSend} disabled={sending} style={{
              width: "100%", padding: "18px",
              background: sending
                ? `linear-gradient(135deg, ${G.violet}, ${G.violet}80)`
                : `linear-gradient(135deg, ${G.gold}, ${G.goldDark})`,
              border: "none", color: sending ? G.white : G.black,
              cursor: sending ? "wait" : "pointer",
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: "0.26em",
              textTransform: "uppercase", transition: "all 0.4s ease",
              fontWeight: 500,
              boxShadow: sending ? `0 6px 30px ${G.violet}40` : `0 8px 40px ${G.gold}35`,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
            }}
              onMouseEnter={e => { if (!sending) { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 14px 60px ${G.gold}55`; } }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = sending ? `0 6px 30px ${G.violet}40` : `0 8px 40px ${G.gold}35`; }}
            >
              {sending ? (
                <>
                  <span style={{
                    width: 16, height: 16, border: `2px solid ${G.white}30`,
                    borderTopColor: G.white, borderRadius: "50%",
                    animation: "spinSlow 0.8s linear infinite",
                    display: "inline-block",
                  }} />
                  Sending your message...
                </>
              ) : (
                <>Send Message <span style={{ fontSize: 16 }}>→</span></>
              )}
            </button>

            <p style={{ marginTop: 20, fontSize: 12, color: G.textMute, textAlign: "center", lineHeight: 1.7 }}>
              By submitting, you agree to our privacy policy. We never share your information.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Footer ────────────────────────────────────────────────────────────────────
const Footer = ({ setPage }) => (
  <footer style={{
    background: G.bgDeep, color: G.text,
    padding: "80px 56px 44px",
    borderTop: `1px solid ${G.border}`,
  }}>
    <div style={{ maxWidth: 1780, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 56, marginBottom: 64 }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, letterSpacing: "0.12em", marginBottom: 6, color: G.text }}>AURUM</div>
          <div style={{ fontSize: 9, letterSpacing: "0.34em", color: G.gold, marginBottom: 22, textTransform: "uppercase" }}>Atelier & Spa</div>
          <p style={{ fontSize: 13, color: G.textMute, lineHeight: 2, maxWidth: 260 }}>
            A sanctuary of luxury and wellness in the heart of Paris. Where the exceptional becomes routine.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 10 }}>
            {["◈", "◇", "◉"].map((ic, i) => (
              <div key={i} style={{
                width: 34, height: 34, border: `1px solid ${G.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, color: G.textMute, cursor: "pointer", transition: "all 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.color = G.gold; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.color = G.textMute; }}
              >{ic}</div>
            ))}
          </div>
        </div>
        {[
          ["Navigate", [["Home", "home"], ["Services", "services"], ["Providers", "providers"], ["Contact", "contact"]]],
          ["Treatments", [["Royal Facial"], ["Gold Massage"], ["Silk Wrap"], ["Hydrotherapy"]]],
          ["Visit Us", [["14 Rue de la Paix"], ["Paris, France"], ["+33 1 42 00 00 00"], ["reserve@aurumatelier.com"]]],
        ].map(([title, items]) => (
          <div key={title}>
            <div style={{ fontSize: 10, letterSpacing: "0.26em", textTransform: "uppercase", color: G.gold, marginBottom: 28, fontWeight: 500 }}>{title}</div>
            {items.map(([label, pageKey]) => (
              <div key={label} style={{ marginBottom: 14 }}>
                {pageKey ? (
                  <button onClick={() => setPage(pageKey)} style={{ background: "none", border: "none", color: G.textMute, fontSize: 13, cursor: "pointer", transition: "color 0.2s", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em" }}
                    onMouseEnter={e => e.currentTarget.style.color = G.gold}
                    onMouseLeave={e => e.currentTarget.style.color = G.textMute}
                  >{label}</button>
                ) : (
                  <span style={{ color: G.textMute, fontSize: 13 }}>{label}</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 36, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: G.textMute, letterSpacing: "0.1em" }}>© 2025 Aurum Atelier & Spa. All rights reserved.</span>
        <span style={{ fontSize: 22, background: `linear-gradient(135deg, ${G.gold}, ${G.violetLight})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>✦</span>
      </div>
    </div>
  </footer>
);

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [booking, setBooking] = useState({ step: 1 });
  const [toast, setToast] = useState(null);
  const showToast = (msg) => setToast(msg);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [page]);
  const navigateTo = (p) => {
    if (p === "booking" && booking.confirmed) setBooking({ step: 1 });
    setPage(p);
  };

  return (
    <>
      <GlobalStyle />
      <Navbar page={page} setPage={navigateTo} />
      <main className="fade-in">
        {page === "home"      && <HomePage     setPage={navigateTo} setBooking={setBooking} />}
        {page === "services"  && <ServicesPage  setPage={navigateTo} setBooking={setBooking} />}
        {page === "providers" && <ProvidersPage />}
        {page === "booking"   && <BookingPage   booking={booking} setBooking={setBooking} showToast={showToast} />}
        {page === "contact"   && <ContactPage   showToast={showToast} />}
      </main>
      <Footer setPage={navigateTo} />
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </>
  );
}