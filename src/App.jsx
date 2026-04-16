import { useState, useEffect, useRef } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const G = {
  black: "#0a0a0a",
  charcoal: "#1a1a1a",
  dark: "#2a2a2a",
  mid: "#6b6b6b",
  light: "#d4c5a9",
  beige: "#f5f0e8",
  cream: "#faf8f5",
  white: "#ffffff",
  gold: "#c9a96e",
  goldLight: "#e8d5b0",
  goldDark: "#8a6f3e",
};

const css = String.raw;

// ─── Global Styles ────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{css`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'Jost', sans-serif;
      background: ${G.cream};
      color: ${G.charcoal};
      font-weight: 300;
      letter-spacing: 0.02em;
      overflow-x: hidden;
    }

    ::selection { background: ${G.goldLight}; color: ${G.black}; }

    h1, h2, h3, h4 {
      font-family: 'Cormorant Garamond', serif;
      font-weight: 400;
      letter-spacing: 0.04em;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(30px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.94); }
      to   { opacity: 1; transform: scale(1); }
    }

    @keyframes slideRight {
      from { opacity: 0; transform: translateX(-20px); }
      to   { opacity: 1; transform: translateX(0); }
    }

    @keyframes checkDraw {
      from { stroke-dashoffset: 60; }
      to   { stroke-dashoffset: 0; }
    }

    @keyframes goldPulse {
      0%, 100% { box-shadow: 0 0 0 0 ${G.gold}40; }
      50%       { box-shadow: 0 0 0 12px ${G.gold}00; }
    }

    @keyframes toastIn {
      from { opacity: 0; transform: translateX(40px); }
      to   { opacity: 1; transform: translateX(0); }
    }

    .fade-up    { animation: fadeUp 0.7s ease both; }
    .fade-in    { animation: fadeIn 0.6s ease both; }
    .scale-in   { animation: scaleIn 0.5s ease both; }
    .slide-in   { animation: slideRight 0.5s ease both; }

    .gold-line {
      display: block;
      width: 48px;
      height: 1px;
      background: ${G.gold};
    }

    .section-label {
      font-family: 'Jost', sans-serif;
      font-weight: 400;
      font-size: 11px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: ${G.gold};
    }
  `}</style>
);

// ─── Toast ─────────────────────────────────────────────────────────────────────
const Toast = ({ msg, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      position: "fixed", bottom: 32, right: 32, zIndex: 9999,
      background: G.charcoal, color: G.white,
      padding: "16px 24px", display: "flex", alignItems: "center", gap: 12,
      borderLeft: `3px solid ${G.gold}`, animation: "toastIn 0.4s ease both",
      fontFamily: "'Jost', sans-serif", fontSize: 13, letterSpacing: "0.06em",
      maxWidth: 320,
    }}>
      <span style={{ color: G.gold, fontSize: 18 }}>✦</span>
      {msg}
      <button onClick={onClose} style={{
        marginLeft: "auto", background: "none", border: "none",
        color: G.mid, cursor: "pointer", fontSize: 18, lineHeight: 1,
      }}>×</button>
    </div>
  );
};

// ─── Navbar ────────────────────────────────────────────────────────────────────
const Navbar = ({ page, setPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Home", "Services", "Providers", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      transition: "all 0.4s ease",
      background: scrolled ? "rgba(250,248,245,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${G.goldLight}40` : "none",
      padding: scrolled ? "14px 48px" : "22px 48px",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: 1200, margin: "0 auto" }}>
        {/* Logo */}
        <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, letterSpacing: "0.12em", color: G.charcoal, fontWeight: 400 }}>AURUM</span>
          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: 9, letterSpacing: "0.28em", color: G.gold, textTransform: "uppercase" }}>Atelier & Spa</span>
        </button>

        {/* Desktop Links */}
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          {links.map(l => (
            <button key={l} onClick={() => { setPage(l.toLowerCase()); setMenuOpen(false); }} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Jost', sans-serif", fontSize: 11, fontWeight: 400,
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: page === l.toLowerCase() ? G.gold : G.dark,
              borderBottom: page === l.toLowerCase() ? `1px solid ${G.gold}` : "1px solid transparent",
              paddingBottom: 2, transition: "all 0.2s ease",
            }}>{l}</button>
          ))}
          <button onClick={() => setPage("booking")} style={{
            background: G.charcoal, color: G.white, border: "none",
            padding: "10px 24px", cursor: "pointer",
            fontFamily: "'Jost', sans-serif", fontSize: 11, letterSpacing: "0.2em",
            textTransform: "uppercase", transition: "all 0.3s ease",
            position: "relative", overflow: "hidden",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = G.gold; }}
            onMouseLeave={e => { e.currentTarget.style.background = G.charcoal; }}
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
    alignItems: "center", textAlign: "center", padding: "120px 48px 80px",
    background: `linear-gradient(170deg, ${G.white} 0%, ${G.beige} 100%)`,
    position: "relative", overflow: "hidden",
  }}>
    {/* Background ornament */}
    <div style={{
      position: "absolute", top: "10%", right: "8%",
      width: 400, height: 400, borderRadius: "50%",
      border: `1px solid ${G.goldLight}60`, opacity: 0.5,
    }} />
    <div style={{
      position: "absolute", bottom: "15%", left: "6%",
      width: 260, height: 260, borderRadius: "50%",
      border: `1px solid ${G.goldLight}60`, opacity: 0.4,
    }} />

    <span className="section-label fade-up" style={{ animationDelay: "0.1s" }}>Welcome to Aurum</span>
    <span className="gold-line" style={{ margin: "18px auto" }} />

    <h1 className="fade-up" style={{
      fontSize: "clamp(52px, 9vw, 110px)", lineHeight: 1.02,
      color: G.black, fontWeight: 300, marginTop: 8,
      animationDelay: "0.25s", maxWidth: 900,
    }}>
      The Art of<br />
      <em style={{ fontStyle: "italic", color: G.goldDark }}>Refined Care</em>
    </h1>

    <p className="fade-up" style={{
      marginTop: 28, fontSize: 16, lineHeight: 1.9, color: G.mid,
      maxWidth: 520, fontWeight: 300, animationDelay: "0.4s",
    }}>
      Where luxury meets wellness. Experience bespoke treatments crafted for those who appreciate the exceptional.
    </p>

    <div className="fade-up" style={{ marginTop: 52, display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center", animationDelay: "0.55s" }}>
      <button onClick={() => setPage("booking")} style={{
        background: G.charcoal, color: G.white, border: "none",
        padding: "18px 48px", cursor: "pointer", fontSize: 12,
        fontFamily: "'Jost', sans-serif", letterSpacing: "0.22em",
        textTransform: "uppercase", transition: "all 0.35s ease",
      }}
        onMouseEnter={e => { e.currentTarget.style.background = G.gold; e.currentTarget.style.letterSpacing = "0.3em"; }}
        onMouseLeave={e => { e.currentTarget.style.background = G.charcoal; e.currentTarget.style.letterSpacing = "0.22em"; }}
      >Reserve Your Experience</button>

      <button onClick={() => setPage("services")} style={{
        background: "transparent", color: G.charcoal,
        border: `1px solid ${G.charcoal}`, padding: "18px 48px",
        cursor: "pointer", fontSize: 12,
        fontFamily: "'Jost', sans-serif", letterSpacing: "0.22em",
        textTransform: "uppercase", transition: "all 0.35s ease",
      }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.color = G.goldDark; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = G.charcoal; e.currentTarget.style.color = G.charcoal; }}
      >View Services</button>
    </div>

    {/* Stats row */}
    <div className="fade-up" style={{
      marginTop: 90, display: "flex", gap: 64, flexWrap: "wrap", justifyContent: "center",
      borderTop: `1px solid ${G.goldLight}80`, paddingTop: 40, animationDelay: "0.7s",
    }}>
      {[["12+", "Years of Excellence"], ["3,000+", "Happy Clients"], ["24", "Expert Practitioners"]].map(([n, l]) => (
        <div key={l} style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, fontWeight: 300, color: G.black }}>{n}</div>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: G.mid, marginTop: 4 }}>{l}</div>
        </div>
      ))}
    </div>
  </section>
);

// ─── Services Overview (Home) ──────────────────────────────────────────────────
const servicesData = [
  { id: 1, name: "Royal Facial", icon: "◈", duration: "90 min", price: "$280", desc: "A deeply indulgent facial using rare botanical extracts. Tailored to your unique skin profile." },
  { id: 2, name: "Gold Massage", icon: "◇", duration: "75 min", price: "$320", desc: "24-karat gold-infused therapy that releases tension and revives luminosity from within." },
  { id: 3, name: "Silk Body Wrap", icon: "◉", duration: "60 min", price: "$240", desc: "Envelop yourself in warming silk minerals and antioxidant-rich clays for total renewal." },
  { id: 4, name: "Scalp Ritual", icon: "◎", duration: "45 min", price: "$180", desc: "A ceremonial scalp treatment restoring balance, circulation, and profound relaxation." },
  { id: 5, name: "Hydrotherapy", icon: "◑", duration: "60 min", price: "$260", desc: "Ancient water therapies modernized — alternating mineral pools to restore your vitality." },
  { id: 6, name: "Bespoke Glow", icon: "◆", duration: "120 min", price: "$420", desc: "Our signature full-body experience combining facial, massage, and wrap into one journey." },
];

const ServiceCard = ({ s, onClick, minimal }) => {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: G.white, border: `1px solid ${hov ? G.gold : G.goldLight}`,
      padding: minimal ? "32px 28px" : "40px 36px",
      cursor: "pointer", transition: "all 0.35s ease",
      transform: hov ? "translateY(-6px) scale(1.01)" : "none",
      boxShadow: hov ? `0 20px 60px ${G.gold}15` : "none",
      position: "relative", overflow: "hidden",
    }}>
      {hov && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${G.gold}, ${G.goldLight})` }} />}
      <div style={{ fontSize: 26, color: G.gold, marginBottom: 18 }}>{s.icon}</div>
      <h3 style={{ fontSize: 22, fontWeight: 400, color: G.black, marginBottom: 8 }}>{s.name}</h3>
      <p style={{ fontSize: 12, color: G.mid, lineHeight: 1.8, marginBottom: 20 }}>{s.desc}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, letterSpacing: "0.15em", color: G.mid }}>{s.duration}</span>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: G.goldDark }}>{s.price}</span>
      </div>
      {onClick && (
        <div style={{ marginTop: 20, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: hov ? G.gold : G.mid, transition: "color 0.2s" }}>
          Book This →
        </div>
      )}
    </div>
  );
};

const HowItWorks = () => {
  const steps = [
    { n: "01", title: "Choose Your Experience", desc: "Browse our curated collection of treatments and select the one that speaks to you." },
    { n: "02", title: "Select Your Practitioner", desc: "Choose from our team of certified specialists, each an expert in their craft." },
    { n: "03", title: "Pick Your Moment", desc: "Select a date and time that aligns with your schedule and intentions." },
    { n: "04", title: "Arrive & Surrender", desc: "We take care of everything. Simply arrive and allow yourself to be renewed." },
  ];
  return (
    <section style={{ padding: "120px 48px", background: G.charcoal }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <span className="section-label" style={{ color: G.gold }}>The Process</span>
          <span className="gold-line" style={{ margin: "16px auto" }} />
          <h2 style={{ fontSize: "clamp(36px, 5vw, 58px)", color: G.white, fontWeight: 300 }}>How It Works</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 1, background: `${G.gold}20` }}>
          {steps.map((s, i) => (
            <div key={i} style={{ background: G.charcoal, padding: "48px 32px", position: "relative", overflow: "hidden" }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 72, color: `${G.gold}18`, position: "absolute", top: 16, right: 16, lineHeight: 1, fontWeight: 300 }}>{s.n}</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: G.gold, marginBottom: 16 }}>{s.n}</div>
              <h4 style={{ fontSize: 20, color: G.white, fontWeight: 400, marginBottom: 12 }}>{s.title}</h4>
              <p style={{ fontSize: 13, color: `${G.white}70`, lineHeight: 1.9 }}>{s.desc}</p>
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

    {/* Services Preview */}
    <section style={{ padding: "120px 48px", background: G.cream }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <span className="section-label">Our Offerings</span>
          <span className="gold-line" style={{ margin: "16px auto" }} />
          <h2 style={{ fontSize: "clamp(36px, 5vw, 58px)", color: G.black, fontWeight: 300 }}>Curated Treatments</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 1, background: `${G.goldLight}50` }}>
          {servicesData.slice(0, 3).map(s => (
            <ServiceCard key={s.id} s={s} minimal onClick={() => { setBooking(b => ({ ...b, service: s })); setPage("booking"); }} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 52 }}>
          <button onClick={() => setPage("services")} style={{
            background: "none", border: `1px solid ${G.charcoal}`, color: G.charcoal,
            padding: "14px 40px", cursor: "pointer", fontFamily: "'Jost', sans-serif",
            fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = G.charcoal; e.currentTarget.style.color = G.white; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = G.charcoal; }}
          >Explore All Services</button>
        </div>
      </div>
    </section>

    <HowItWorks />

    {/* CTA Band */}
    <section style={{ padding: "100px 48px", background: G.beige, textAlign: "center" }}>
      <span className="section-label">Reserve Your Time</span>
      <span className="gold-line" style={{ margin: "16px auto" }} />
      <h2 style={{ fontSize: "clamp(32px, 5vw, 54px)", color: G.black, fontWeight: 300, maxWidth: 600, margin: "0 auto 32px" }}>
        Begin Your Journey to <em style={{ fontStyle: "italic", color: G.goldDark }}>Radiance</em>
      </h2>
      <button onClick={() => setPage("booking")} style={{
        background: G.gold, color: G.white, border: "none",
        padding: "18px 56px", cursor: "pointer",
        fontFamily: "'Jost', sans-serif", fontSize: 12,
        letterSpacing: "0.22em", textTransform: "uppercase", transition: "all 0.3s",
      }}
        onMouseEnter={e => { e.currentTarget.style.background = G.goldDark; }}
        onMouseLeave={e => { e.currentTarget.style.background = G.gold; }}
      >Book Your Appointment</button>
    </section>
  </div>
);

// ─── Services Page ─────────────────────────────────────────────────────────────
const ServicesPage = ({ setPage, setBooking }) => (
  <section style={{ padding: "140px 48px 100px", minHeight: "100vh" }}>
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 80 }}>
        <span className="section-label">What We Offer</span>
        <span className="gold-line" style={{ margin: "16px auto" }} />
        <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, color: G.black }}>Our Services</h1>
        <p style={{ marginTop: 20, fontSize: 15, color: G.mid, maxWidth: 480, margin: "20px auto 0" }}>
          Each treatment is a carefully orchestrated ritual, designed to restore, renew, and transform.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 1, background: `${G.goldLight}50` }}>
        {servicesData.map(s => (
          <ServiceCard key={s.id} s={s} onClick={() => { setBooking(b => ({ ...b, service: s, step: 2 })); setPage("booking"); }} />
        ))}
      </div>
    </div>
  </section>
);

// ─── Providers Page ────────────────────────────────────────────────────────────
const providersData = [
  { id: 1, name: "Isabelle Laurent", role: "Senior Esthetician", specialty: "Facial & Skin Therapy", avail: true, initials: "IL", color: "#b5a89a" },
  { id: 2, name: "Marcus Chen", role: "Master Massage Therapist", specialty: "Deep Tissue & Gold Therapy", avail: true, initials: "MC", color: "#9aab9a" },
  { id: 3, name: "Sophia Reyes", role: "Holistic Practitioner", specialty: "Body Wraps & Hydrotherapy", avail: false, initials: "SR", color: "#9a9aab" },
  { id: 4, name: "Alexandre Noir", role: "Scalp & Hair Specialist", specialty: "Scalp Rituals & Treatments", avail: true, initials: "AN", color: "#aba99a" },
  { id: 5, name: "Mia Sinclair", role: "Wellness Director", specialty: "Bespoke & Signature Journeys", avail: true, initials: "MS", color: "#ab9aa5" },
  { id: 6, name: "Jin Park", role: "Hydrotherapy Expert", specialty: "Water Therapies & Renewal", avail: false, initials: "JP", color: "#9aabab" },
];

const ProviderCard = ({ p, onClick, selected }) => {
  const [hov, setHov] = useState(false);
  const active = selected || hov;
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: G.white, border: `1px solid ${active ? G.gold : G.goldLight}`,
      padding: "40px 32px", textAlign: "center", cursor: onClick ? "pointer" : "default",
      transition: "all 0.35s ease",
      transform: active ? "translateY(-4px)" : "none",
      boxShadow: active ? `0 16px 50px ${G.gold}18` : "none",
      position: "relative",
    }}>
      {selected && <div style={{ position: "absolute", top: 16, right: 16, width: 22, height: 22, background: G.gold, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: G.white }}>✓</div>}
      <div style={{
        width: 80, height: 80, borderRadius: "50%",
        background: p.color, margin: "0 auto 20px",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: G.white,
        border: `2px solid ${active ? G.gold : "transparent"}`, transition: "border 0.3s",
        boxShadow: active ? `0 0 0 4px ${G.goldLight}60` : "none",
      }}>{p.initials}</div>
      <h3 style={{ fontSize: 20, fontWeight: 400, color: G.black, marginBottom: 4 }}>{p.name}</h3>
      <p style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: G.gold, marginBottom: 8 }}>{p.role}</p>
      <p style={{ fontSize: 13, color: G.mid, marginBottom: 20 }}>{p.specialty}</p>
      <span style={{
        display: "inline-block", padding: "5px 14px", fontSize: 10,
        letterSpacing: "0.18em", textTransform: "uppercase",
        background: p.avail ? `${G.gold}15` : `${G.mid}15`,
        color: p.avail ? G.goldDark : G.mid,
        border: `1px solid ${p.avail ? G.gold + "50" : G.mid + "50"}`,
      }}>
        {p.avail ? "Available" : "Fully Booked"}
      </span>
    </div>
  );
};

const ProvidersPage = () => (
  <section style={{ padding: "140px 48px 100px", minHeight: "100vh" }}>
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 80 }}>
        <span className="section-label">Our Team</span>
        <span className="gold-line" style={{ margin: "16px auto" }} />
        <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, color: G.black }}>The Practitioners</h1>
        <p style={{ marginTop: 20, fontSize: 15, color: G.mid, maxWidth: 500, margin: "20px auto 0" }}>
          Each specialist is meticulously selected for their mastery, intuition, and devotion to the art of care.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 1, background: `${G.goldLight}50` }}>
        {providersData.map(p => <ProviderCard key={p.id} p={p} />)}
      </div>
    </div>
  </section>
);

// ─── Calendar Picker ───────────────────────────────────────────────────────────
const CalendarPicker = ({ selectedDate, onSelect }) => {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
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

  const isSelected = (d) => selectedDate && d &&
    selectedDate.getFullYear() === year && selectedDate.getMonth() === month && selectedDate.getDate() === d;

  return (
    <div style={{ background: G.white, border: `1px solid ${G.goldLight}`, padding: "32px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <button onClick={() => setViewDate(new Date(year, month - 1, 1))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: G.mid, transition: "color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.color = G.gold} onMouseLeave={e => e.currentTarget.style.color = G.mid}>‹</button>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: G.black }}>{monthName} {year}</span>
        <button onClick={() => setViewDate(new Date(year, month + 1, 1))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: G.mid, transition: "color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.color = G.gold} onMouseLeave={e => e.currentTarget.style.color = G.mid}>›</button>
      </div>
      {/* Day labels */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 8 }}>
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (
          <div key={d} style={{ textAlign: "center", fontSize: 10, letterSpacing: "0.14em", color: G.mid, padding: "0 0 8px" }}>{d}</div>
        ))}
      </div>
      {/* Days */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
        {cells.map((d, i) => (
          <button key={i} disabled={isDisabled(d)} onClick={() => d && !isDisabled(d) && onSelect(new Date(year, month, d))} style={{
            aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontFamily: "'Jost', sans-serif", fontWeight: 300,
            background: isSelected(d) ? G.gold : "transparent",
            color: !d ? "transparent" : isDisabled(d) ? `${G.mid}40` : isSelected(d) ? G.white : G.charcoal,
            border: isSelected(d) ? `1px solid ${G.gold}` : "1px solid transparent",
            cursor: d && !isDisabled(d) ? "pointer" : "default",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { if (d && !isDisabled(d) && !isSelected(d)) { e.currentTarget.style.background = `${G.gold}20`; e.currentTarget.style.borderColor = G.gold; } }}
            onMouseLeave={e => { if (!isSelected(d)) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "transparent"; } }}
          >{d || ""}</button>
        ))}
      </div>
    </div>
  );
};

const timeSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];
const unavailable = ["10:30", "13:30", "16:00"];

// ─── Booking Flow ──────────────────────────────────────────────────────────────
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
    <section style={{ padding: "120px 48px 80px", minHeight: "100vh" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="section-label">Reserve</span>
          <span className="gold-line" style={{ margin: "16px auto" }} />
          <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 300, color: G.black }}>Book Your Appointment</h1>
        </div>

        {/* Progress bar */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 72, position: "relative" }}>
          {steps.map((s, i) => {
            const n = i + 1;
            const done = step > n;
            const active = step === n;
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div onClick={() => done && setStep(n)} style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: done ? G.gold : active ? G.charcoal : G.white,
                    border: `1px solid ${done || active ? (done ? G.gold : G.charcoal) : G.goldLight}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: done || active ? G.white : G.mid,
                    fontSize: done ? 14 : 12, fontFamily: "'Jost', sans-serif",
                    cursor: done ? "pointer" : "default", transition: "all 0.3s",
                  }}>{done ? "✓" : n}</div>
                  <span style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: active ? G.charcoal : G.mid, whiteSpace: "nowrap" }}>{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div style={{ flex: 1, height: 1, background: done ? G.gold : `${G.goldLight}80`, margin: "0 8px", marginBottom: 24, transition: "background 0.5s" }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="scale-in" key={step} style={{ animation: "scaleIn 0.4s ease both" }}>
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 300, color: G.black, marginBottom: 8, textAlign: "center" }}>Choose Your Treatment</h2>
              <p style={{ textAlign: "center", color: G.mid, fontSize: 13, marginBottom: 40 }}>Select the experience that calls to you</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 1, background: `${G.goldLight}40` }}>
                {servicesData.map(s => (
                  <ServiceCard key={s.id} s={s} minimal onClick={() => setBooking(b => ({ ...b, service: s }))} selected={booking.service?.id === s.id} />
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 300, color: G.black, marginBottom: 8, textAlign: "center" }}>Select Your Practitioner</h2>
              <p style={{ textAlign: "center", color: G.mid, fontSize: 13, marginBottom: 40 }}>Each specialist is a master of their craft</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 1, background: `${G.goldLight}40` }}>
                {providersData.filter(p => p.avail).map(p => (
                  <ProviderCard key={p.id} p={p} selected={booking.provider?.id === p.id}
                    onClick={() => setBooking(b => ({ ...b, provider: p }))} />
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 300, color: G.black, marginBottom: 8, textAlign: "center" }}>Select Date & Time</h2>
              <p style={{ textAlign: "center", color: G.mid, fontSize: 13, marginBottom: 40 }}>Choose a moment that is yours</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                <CalendarPicker selectedDate={booking.date} onSelect={d => setBooking(b => ({ ...b, date: d }))} />
                <div>
                  <p style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: G.gold, marginBottom: 20 }}>Available Times</p>
                  {booking.date ? (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                      {timeSlots.map(t => {
                        const busy = unavailable.includes(t);
                        const sel = booking.time === t;
                        return (
                          <button key={t} disabled={busy} onClick={() => !busy && setBooking(b => ({ ...b, time: t }))} style={{
                            padding: "12px 6px", fontSize: 12, fontFamily: "'Jost', sans-serif",
                            background: sel ? G.gold : busy ? `${G.mid}08` : G.white,
                            border: `1px solid ${sel ? G.gold : busy ? `${G.mid}30` : G.goldLight}`,
                            color: sel ? G.white : busy ? `${G.mid}50` : G.charcoal,
                            cursor: busy ? "not-allowed" : "pointer", transition: "all 0.2s",
                            textDecoration: busy ? "line-through" : "none",
                          }}
                            onMouseEnter={e => { if (!busy && !sel) { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.background = `${G.gold}10`; } }}
                            onMouseLeave={e => { if (!sel) { e.currentTarget.style.borderColor = G.goldLight; e.currentTarget.style.background = G.white; } }}
                          >{t}</button>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{ padding: "48px 24px", textAlign: "center", border: `1px dashed ${G.goldLight}`, color: G.mid, fontSize: 13 }}>
                      Please select a date first
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div style={{ maxWidth: 560, margin: "0 auto" }}>
              <h2 style={{ fontSize: 28, fontWeight: 300, color: G.black, marginBottom: 8, textAlign: "center" }}>Your Details</h2>
              <p style={{ textAlign: "center", color: G.mid, fontSize: 13, marginBottom: 48 }}>So we can personalise your experience</p>
              {[["Full Name", "name", "text", "e.g. Isabella Moore"],
                ["Email Address", "email", "email", "your@email.com"],
                ["Phone Number", "phone", "tel", "+1 (555) 000-0000"],
                ["Special Requests", "notes", "text", "Any preferences, allergies, or requests..."]].map(([label, field, type, ph]) => (
                <div key={field} style={{ marginBottom: 28 }}>
                  <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: G.mid, marginBottom: 10 }}>{label}</label>
                  <input type={type} placeholder={ph} value={booking[field] || ""} onChange={e => setBooking(b => ({ ...b, [field]: e.target.value }))} style={{
                    width: "100%", padding: "14px 18px", border: `1px solid ${G.goldLight}`,
                    background: G.white, color: G.charcoal, fontSize: 14,
                    fontFamily: "'Jost', sans-serif", fontWeight: 300, outline: "none",
                    transition: "border 0.2s",
                  }}
                    onFocus={e => e.currentTarget.style.borderColor = G.gold}
                    onBlur={e => e.currentTarget.style.borderColor = G.goldLight}
                  />
                </div>
              ))}
            </div>
          )}

          {step === 5 && (
            <div style={{ maxWidth: 580, margin: "0 auto" }}>
              <h2 style={{ fontSize: 28, fontWeight: 300, color: G.black, marginBottom: 48, textAlign: "center" }}>Review & Confirm</h2>
              <div style={{ background: G.white, border: `1px solid ${G.goldLight}`, padding: "40px" }}>
                <div style={{ borderBottom: `1px solid ${G.goldLight}40`, paddingBottom: 24, marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", color: G.gold, marginBottom: 16 }}>Your Appointment</div>
                  {[
                    ["Service", booking.service?.name, booking.service?.price],
                    ["Duration", booking.service?.duration],
                    ["Practitioner", booking.provider?.name],
                    ["Date", booking.date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })],
                    ["Time", booking.time],
                  ].map(([k, v, extra]) => v && (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
                      <span style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: G.mid }}>{k}</span>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, color: G.black }}>
                        {v} {extra && <span style={{ color: G.goldDark }}>{extra}</span>}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", color: G.gold, marginBottom: 16 }}>Guest Details</div>
                  {[["Name", booking.name], ["Email", booking.email], ["Phone", booking.phone]].map(([k, v]) => v && (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
                      <span style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: G.mid }}>{k}</span>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, color: G.black }}>{v}</span>
                    </div>
                  ))}
                  {booking.notes && (
                    <div style={{ marginTop: 16, padding: "14px 16px", background: `${G.gold}08`, borderLeft: `2px solid ${G.gold}`, fontSize: 13, color: G.mid }}>
                      {booking.notes}
                    </div>
                  )}
                </div>
              </div>
              <button onClick={handleConfirm} style={{
                width: "100%", marginTop: 28, padding: "18px", background: G.gold,
                border: "none", color: G.white, cursor: "pointer",
                fontFamily: "'Jost', sans-serif", fontSize: 12, letterSpacing: "0.22em",
                textTransform: "uppercase", transition: "all 0.3s",
                animation: "goldPulse 2s infinite",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = G.goldDark; }}
                onMouseLeave={e => { e.currentTarget.style.background = G.gold; }}
              >Confirm My Appointment</button>
            </div>
          )}
        </div>

        {/* Navigation */}
        {step < 5 && (
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 64 }}>
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} style={{
                background: "none", border: `1px solid ${G.goldLight}`, color: G.mid,
                padding: "12px 32px", cursor: "pointer",
                fontFamily: "'Jost', sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = G.gold; e.currentTarget.style.color = G.goldDark; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = G.goldLight; e.currentTarget.style.color = G.mid; }}
              >← Back</button>
            ) : <div />}
            <button disabled={!canNext()} onClick={() => setStep(step + 1)} style={{
              background: canNext() ? G.charcoal : `${G.mid}30`,
              border: "none", color: canNext() ? G.white : G.mid,
              padding: "14px 48px", cursor: canNext() ? "pointer" : "not-allowed",
              fontFamily: "'Jost', sans-serif", fontSize: 11, letterSpacing: "0.2em",
              textTransform: "uppercase", transition: "all 0.3s",
            }}
              onMouseEnter={e => { if (canNext()) e.currentTarget.style.background = G.gold; }}
              onMouseLeave={e => { if (canNext()) e.currentTarget.style.background = G.charcoal; }}
            >Continue →</button>
          </div>
        )}
      </div>
    </section>
  );
};

// ─── Confirmation Success ──────────────────────────────────────────────────────
const ConfirmationSuccess = ({ booking, setBooking }) => (
  <section style={{ padding: "140px 48px", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div className="scale-in" style={{ textAlign: "center", maxWidth: 560 }}>
      {/* Animated check */}
      <div style={{ width: 90, height: 90, borderRadius: "50%", border: `2px solid ${G.gold}`, margin: "0 auto 40px", display: "flex", alignItems: "center", justifyContent: "center", animation: "goldPulse 2s 3" }}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M8 21 L17 30 L32 12" stroke={G.gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="60" strokeDashoffset="0" style={{ animation: "checkDraw 0.8s ease 0.3s both" }} />
        </svg>
      </div>
      <span className="section-label">Booking Confirmed</span>
      <span className="gold-line" style={{ margin: "16px auto" }} />
      <h1 style={{ fontSize: "clamp(36px, 5vw, 58px)", fontWeight: 300, color: G.black, marginBottom: 16 }}>
        We Look Forward to<br /><em style={{ fontStyle: "italic", color: G.goldDark }}>Welcoming You</em>
      </h1>
      <p style={{ fontSize: 14, color: G.mid, lineHeight: 1.9, marginBottom: 48 }}>
        Your appointment has been reserved. A confirmation has been sent to <strong style={{ color: G.charcoal }}>{booking.email}</strong>.
      </p>

      <div style={{ background: G.white, border: `1px solid ${G.goldLight}`, padding: "32px", marginBottom: 40, textAlign: "left" }}>
        {[
          [booking.service?.icon, booking.service?.name, booking.service?.price],
        ].map(([icon, name, price]) => (
          <div key={name} style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${G.goldLight}40` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 20, color: G.gold }}>{icon}</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20 }}>{name}</span>
            </div>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: G.goldDark }}>{price}</span>
          </div>
        ))}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            ["Practitioner", booking.provider?.name],
            ["Date", booking.date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })],
            ["Time", booking.time],
          ].map(([k, v]) => v && (
            <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: G.mid }}>{k}</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => setBooking({ step: 1 })} style={{
        background: "none", border: `1px solid ${G.charcoal}`, color: G.charcoal,
        padding: "14px 40px", cursor: "pointer",
        fontFamily: "'Jost', sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase",
        transition: "all 0.3s",
      }}
        onMouseEnter={e => { e.currentTarget.style.background = G.charcoal; e.currentTarget.style.color = G.white; }}
        onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = G.charcoal; }}
      >Book Another Appointment</button>
    </div>
  </section>
);

// ─── Contact Page ──────────────────────────────────────────────────────────────
const ContactPage = ({ showToast }) => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", message: "" });
      showToast("Message received. We will be in touch shortly.");
    }, 1200);
  };

  return (
    <section style={{ padding: "140px 48px 100px", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <span className="section-label">Get in Touch</span>
          <span className="gold-line" style={{ margin: "16px auto" }} />
          <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, color: G.black }}>Contact Us</h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: `${G.goldLight}40` }}>
          {/* Info */}
          <div style={{ background: G.charcoal, padding: "64px 56px" }}>
            <h3 style={{ fontSize: 28, fontWeight: 300, color: G.white, marginBottom: 40 }}>Visit Aurum</h3>
            {[
              ["Location", "14 Rue de la Paix\nParis 75001, France"],
              ["Hours", "Mon — Sat: 9:00 — 20:00\nSunday: 10:00 — 18:00"],
              ["Telephone", "+33 1 42 00 00 00"],
              ["Email", "reserve@aurumatelier.com"],
            ].map(([k, v]) => (
              <div key={k} style={{ marginBottom: 36 }}>
                <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: G.gold, marginBottom: 10 }}>{k}</div>
                <div style={{ fontSize: 14, color: `${G.white}80`, lineHeight: 1.8, whiteSpace: "pre-line" }}>{v}</div>
              </div>
            ))}
            {/* Map placeholder */}
            <div style={{ height: 160, background: `${G.gold}15`, border: `1px solid ${G.gold}30`, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 16 }}>
              <span style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: `${G.gold}80` }}>◈ Paris, France</span>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: G.white, padding: "64px 56px" }}>
            <h3 style={{ fontSize: 28, fontWeight: 300, color: G.black, marginBottom: 40 }}>Send a Message</h3>
            {[["Your Name", "name", "text"], ["Email Address", "email", "email"]].map(([label, field, type]) => (
              <div key={field} style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: G.mid, marginBottom: 10 }}>{label}</label>
                <input type={type} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))} style={{
                  width: "100%", padding: "13px 16px", border: `1px solid ${G.goldLight}`,
                  background: G.cream, color: G.charcoal, fontSize: 14, fontFamily: "'Jost', sans-serif", fontWeight: 300, outline: "none", transition: "border 0.2s",
                }}
                  onFocus={e => e.currentTarget.style.borderColor = G.gold}
                  onBlur={e => e.currentTarget.style.borderColor = G.goldLight}
                />
              </div>
            ))}
            <div style={{ marginBottom: 36 }}>
              <label style={{ display: "block", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: G.mid, marginBottom: 10 }}>Message</label>
              <textarea rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} style={{
                width: "100%", padding: "13px 16px", border: `1px solid ${G.goldLight}`,
                background: G.cream, color: G.charcoal, fontSize: 14, fontFamily: "'Jost', sans-serif",
                fontWeight: 300, outline: "none", resize: "none", transition: "border 0.2s",
              }}
                onFocus={e => e.currentTarget.style.borderColor = G.gold}
                onBlur={e => e.currentTarget.style.borderColor = G.goldLight}
              />
            </div>
            <button onClick={handleSend} disabled={sending} style={{
              width: "100%", padding: "16px", background: sending ? G.gold : G.charcoal,
              border: "none", color: G.white, cursor: "pointer",
              fontFamily: "'Jost', sans-serif", fontSize: 11, letterSpacing: "0.22em",
              textTransform: "uppercase", transition: "all 0.3s",
            }}
              onMouseEnter={e => { if (!sending) e.currentTarget.style.background = G.gold; }}
              onMouseLeave={e => { if (!sending) e.currentTarget.style.background = G.charcoal; }}
            >{sending ? "Sending..." : "Send Message →"}</button>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Footer ────────────────────────────────────────────────────────────────────
const Footer = ({ setPage }) => (
  <footer style={{ background: G.black, color: G.white, padding: "80px 48px 40px" }}>
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 64 }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, letterSpacing: "0.1em", marginBottom: 6 }}>AURUM</div>
          <div style={{ fontSize: 9, letterSpacing: "0.28em", color: G.gold, marginBottom: 20, textTransform: "uppercase" }}>Atelier & Spa</div>
          <p style={{ fontSize: 13, color: `${G.white}50`, lineHeight: 1.9, maxWidth: 260 }}>
            A sanctuary of luxury and wellness in the heart of Paris. Where the exceptional becomes routine.
          </p>
        </div>
        {[
          ["Navigate", [["Home", "home"], ["Services", "services"], ["Providers", "providers"], ["Contact", "contact"]]],
          ["Treatments", [["Royal Facial"], ["Gold Massage"], ["Silk Wrap"], ["Hydrotherapy"]]],
          ["Visit Us", [["14 Rue de la Paix"], ["Paris, France"], ["+33 1 42 00 00 00"], ["reserve@aurumatelier.com"]]],
        ].map(([title, items]) => (
          <div key={title}>
            <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: G.gold, marginBottom: 24 }}>{title}</div>
            {items.map(([label, pageKey]) => (
              <div key={label} style={{ marginBottom: 12 }}>
                {pageKey ? (
                  <button onClick={() => setPage(pageKey)} style={{ background: "none", border: "none", color: `${G.white}60`, fontSize: 13, cursor: "pointer", transition: "color 0.2s", fontFamily: "'Jost', sans-serif", letterSpacing: "0.04em" }}
                    onMouseEnter={e => e.currentTarget.style.color = G.gold}
                    onMouseLeave={e => e.currentTarget.style.color = `${G.white}60`}
                  >{label}</button>
                ) : (
                  <span style={{ color: `${G.white}60`, fontSize: 13 }}>{label}</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: `1px solid ${G.white}10`, paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: `${G.white}30`, letterSpacing: "0.1em" }}>© 2025 Aurum Atelier & Spa. All rights reserved.</span>
        <span style={{ fontSize: 20, color: `${G.gold}60` }}>✦</span>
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

  // Scroll to top on page change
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
        {page === "home" && <HomePage setPage={navigateTo} setBooking={setBooking} />}
        {page === "services" && <ServicesPage setPage={navigateTo} setBooking={setBooking} />}
        {page === "providers" && <ProvidersPage />}
        {page === "booking" && <BookingPage booking={booking} setBooking={setBooking} showToast={showToast} />}
        {page === "contact" && <ContactPage showToast={showToast} />}
      </main>
      <Footer setPage={navigateTo} />
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </>
  );
}