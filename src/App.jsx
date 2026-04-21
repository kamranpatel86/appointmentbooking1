import { useState, useEffect, useRef, useCallback } from "react";

/* ─── Design Tokens ─────────────────────────────────────────────────────────── */
const G = {
  bg:"#08070a", bgCard:"#0f0d14", bgDeep:"#050408",
  surface:"#181425", surfaceHi:"#201b30",
  border:"#2a2240", borderHi:"#4a3d66",
  text:"#f5f0ff", textSub:"#b0a8cc", textMute:"#524a6e",
  gold:"#c9962a", goldLight:"#f0c45a", goldDark:"#8a6010",
  violet:"#7c4cbf", violetLight:"#b07fe0",
  rose:"#c4506a", teal:"#3db8a0", cyan:"#4ab8d4",
  amber:"#e8a020", mint:"#2ec4b6", coral:"#e8705a",
  indigo:"#5c6bc0", emerald:"#2ecc71", plum:"#9b59b6",
  white:"#ffffff", black:"#000000",
};
const css = String.raw;

/* ─── All Images ─────────────────────────────────────────────────────────────── */
const IMG = {
  hero:       "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1800&q=90&fit=crop",
  // Facial & Skin
  facial:     "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=90&fit=crop",
  antiAge:    "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=90&fit=crop",
  microDerm:  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=90&fit=crop",
  oxygenFacial:"https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=90&fit=crop",
  // Massage
  massage:    "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=90&fit=crop",
  hotStone:   "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=90&fit=crop",
  deepTissue: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=90&fit=crop",
  swedish:    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=90&fit=crop",
  // Body
  silk:       "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=800&q=90&fit=crop",
  mudWrap:    "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=800&q=90&fit=crop",
  scrub:      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=90&fit=crop",
  // Hair
  scalp:      "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800&q=90&fit=crop",
  hairMask:   "https://images.unsplash.com/photo-1487700160041-babef9c3cb55?w=800&q=90&fit=crop",
  hairColor:  "https://images.unsplash.com/photo-1560066984-138daaa7aa1a?w=800&q=90&fit=crop",
  // Wellness
  hydro:      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=90&fit=crop",
  sauna:      "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=800&q=90&fit=crop",
  yoga:       "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=90&fit=crop",
  meditation: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=800&q=90&fit=crop",
  // Beauty
  manicure:   "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=90&fit=crop",
  pedicure:   "https://images.unsplash.com/photo-1519415431732-9298d2ba3dfc?w=800&q=90&fit=crop",
  makeup:     "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&q=90&fit=crop",
  eyebrow:    "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&q=90&fit=crop",
  lashes:     "https://images.unsplash.com/photo-1590333748338-d629e4564ad9?w=800&q=90&fit=crop",
  // Men's
  mensGrooming:"https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=90&fit=crop",
  shave:      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=90&fit=crop",
  mensFacial: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800&q=90&fit=crop",
  // Signature
  bespoke:    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=90&fit=crop",
  couples:    "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&q=90&fit=crop",
  bridal:     "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=90&fit=crop",
  // Ambient
  amb1:       "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1000&q=90&fit=crop",
  amb2:       "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=1000&q=90&fit=crop",
  amb3:       "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1000&q=90&fit=crop",
  contact:    "https://images.unsplash.com/photo-1554057009-1b27e1e89aa3?w=1400&q=90&fit=crop",
};

/* ─── 9 Service Categories / 28 Services ────────────────────────────────────── */
const CATS = [
  {
    id:"facial", label:"Facial & Skin", emoji:"✦", color:G.gold,
    tagline:"Science-backed rituals for luminous skin",
    services:[
      {id:101,name:"Royal Facial",       icon:"◈",dur:"90 min",price:"$280",desc:"Rare botanical extracts tailored to your unique skin for deep luminous indulgence.",accent:G.gold,img:IMG.facial},
      {id:102,name:"Anti-Age Lift",      icon:"◇",dur:"75 min",price:"$320",desc:"Peptide-infused lifting treatment that visibly firms, plumps and revitalises.",accent:G.goldLight,img:IMG.antiAge},
      {id:103,name:"Microdermabrasion",  icon:"◉",dur:"60 min",price:"$220",desc:"Crystal exfoliation resurfaces skin for an ultra-smooth, flawless complexion.",accent:G.violetLight,img:IMG.microDerm},
      {id:104,name:"Oxygen Infusion",    icon:"◎",dur:"60 min",price:"$240",desc:"Hyperbaric oxygen therapy hydrates, tightens pores and boosts natural radiance.",accent:G.cyan,img:IMG.oxygenFacial},
    ],
  },
  {
    id:"massage", label:"Massage Therapy", emoji:"◎", color:G.teal,
    tagline:"Ancient techniques, modern mastery",
    services:[
      {id:201,name:"Gold Massage",       icon:"◇",dur:"75 min",price:"$320",desc:"24-karat gold-infused therapy releasing tension and reviving luminosity within.",accent:G.goldLight,img:IMG.massage},
      {id:202,name:"Hot Stone Therapy",  icon:"◉",dur:"90 min",price:"$360",desc:"Volcanic basalt stones melt deep tension, improving circulation and sleep.",accent:G.rose,img:IMG.hotStone},
      {id:203,name:"Deep Tissue Ritual", icon:"◈",dur:"60 min",price:"$250",desc:"Targeted pressure techniques to release chronic muscle knots and tension.",accent:G.teal,img:IMG.deepTissue},
      {id:204,name:"Swedish Renewal",    icon:"◑",dur:"60 min",price:"$200",desc:"Classic full-body relaxation massage with flowing effleurage strokes.",accent:G.mint,img:IMG.swedish},
    ],
  },
  {
    id:"body", label:"Body Treatments", emoji:"◑", color:G.violetLight,
    tagline:"Full-body renewal through wraps and minerals",
    services:[
      {id:301,name:"Silk Body Wrap",     icon:"◉",dur:"60 min",price:"$240",desc:"Warming silk minerals and antioxidant-rich clays for total body renewal.",accent:G.violetLight,img:IMG.silk},
      {id:302,name:"Volcanic Mud Wrap",  icon:"◎",dur:"75 min",price:"$275",desc:"Mineral-rich volcanic mud detoxifies, smooths and deeply nourishes skin.",accent:G.amber,img:IMG.mudWrap},
      {id:303,name:"Salt & Sugar Scrub", icon:"◇",dur:"45 min",price:"$160",desc:"Invigorating full-body exfoliation leaving skin impossibly smooth and bright.",accent:G.coral,img:IMG.scrub},
    ],
  },
  {
    id:"hair", label:"Hair & Scalp", emoji:"◑", color:G.cyan,
    tagline:"Ceremonial rituals for lustrous strands",
    services:[
      {id:401,name:"Scalp Ritual",       icon:"◎",dur:"45 min",price:"$180",desc:"Ceremonial scalp treatment restoring balance, circulation and relaxation.",accent:G.teal,img:IMG.scalp},
      {id:402,name:"Hair Elixir Mask",   icon:"◈",dur:"60 min",price:"$200",desc:"Argan and keratin conditioning for silk-smooth, brilliantly vibrant hair.",accent:G.cyan,img:IMG.hairMask},
      {id:403,name:"Colour & Gloss",     icon:"◉",dur:"90 min",price:"$280",desc:"Expert colour treatment and glossing service for luminous, vibrant results.",accent:G.rose,img:IMG.hairColor},
    ],
  },
  {
    id:"wellness", label:"Wellness & Mind", emoji:"◆", color:G.mint,
    tagline:"Transformative therapies for mind-body balance",
    services:[
      {id:501,name:"Hydrotherapy",       icon:"◑",dur:"60 min",price:"$260",desc:"Alternating mineral pools and water jets restore circulation and vitality.",accent:G.rose,img:IMG.hydro},
      {id:502,name:"Infrared Sauna",     icon:"◆",dur:"45 min",price:"$160",desc:"Far-infrared heat penetrates deep for detox, skin clarity and stress relief.",accent:G.mint,img:IMG.sauna},
      {id:503,name:"Yoga & Stretch",     icon:"◎",dur:"60 min",price:"$140",desc:"Private guided yoga and assisted stretching for flexibility and calm.",accent:G.emerald,img:IMG.yoga},
      {id:504,name:"Meditation Journey", icon:"◈",dur:"45 min",price:"$120",desc:"Guided breathwork and sound-bath meditation to dissolve stress.",accent:G.indigo,img:IMG.meditation},
    ],
  },
  {
    id:"beauty", label:"Beauty & Nails", emoji:"✧", color:G.rose,
    tagline:"Expert beauty for a polished, radiant appearance",
    services:[
      {id:601,name:"Luxury Manicure",    icon:"✧",dur:"60 min",price:"$120",desc:"Precision nail care with paraffin soak, cuticle therapy and lasting colour.",accent:G.rose,img:IMG.manicure},
      {id:602,name:"Royal Pedicure",     icon:"◉",dur:"75 min",price:"$150",desc:"Therapeutic foot soak, exfoliation, massage and immaculate nail finish.",accent:G.plum,img:IMG.pedicure},
      {id:603,name:"Artisan Makeup",     icon:"◈",dur:"75 min",price:"$180",desc:"Bespoke makeup artistry by our experts for any occasion.",accent:G.violet,img:IMG.makeup},
      {id:604,name:"Brow Architecture",  icon:"◇",dur:"45 min",price:"$140",desc:"Expert shaping, tinting and definition for perfectly sculpted brows.",accent:G.goldLight,img:IMG.eyebrow},
      {id:605,name:"Lash Lift & Tint",   icon:"◎",dur:"60 min",price:"$160",desc:"Keratin lash lift and tint for dramatically open, defined eyes.",accent:G.cyan,img:IMG.lashes},
    ],
  },
  {
    id:"mens", label:"Men's Grooming", emoji:"◈", color:G.indigo,
    tagline:"Precision grooming for the modern gentleman",
    services:[
      {id:701,name:"Gentleman's Facial", icon:"◈",dur:"60 min",price:"$200",desc:"Deep cleansing and hydration ritual tailored specifically for men's skin.",accent:G.indigo,img:IMG.mensFacial},
      {id:702,name:"Classic Hot Shave",  icon:"◇",dur:"45 min",price:"$120",desc:"Traditional straight-razor hot towel shave with pre-shave ritual.",accent:G.teal,img:IMG.shave},
      {id:703,name:"Men's Grooming",     icon:"◉",dur:"90 min",price:"$280",desc:"Complete grooming package: facial, shave, scalp massage and brow shaping.",accent:G.amber,img:IMG.mensGrooming},
    ],
  },
  {
    id:"signature", label:"Signature Journeys", emoji:"◆", color:G.violet,
    tagline:"Our most immersive multi-treatment experiences",
    services:[
      {id:801,name:"Bespoke Glow",       icon:"◆",dur:"120 min",price:"$420",desc:"Signature full-body — facial, massage and wrap in one transformative journey.",accent:G.violet,img:IMG.bespoke},
      {id:802,name:"Couples Retreat",    icon:"◈",dur:"150 min",price:"$680",desc:"Shared luxury suite, side-by-side treatments and champagne for two.",accent:G.rose,img:IMG.couples},
      {id:803,name:"Bridal Radiance",    icon:"◉",dur:"180 min",price:"$780",desc:"Complete bridal preparation: skin, hair, nails and makeup for your day.",accent:G.goldLight,img:IMG.bridal},
    ],
  },
];

const ALL_SERVICES = CATS.flatMap(c => c.services);

/* ─── WhatsApp Config ────────────────────────────────────────────────────────── */
const WA_NUMBER = "8147416275"; // 8147416275 (no + or spaces)
const buildWAUrl = (form) => {
  const msg = encodeURIComponent(
    `✦ AURUM ATELIER — New Enquiry\n\n` +
    `Name: ${form.name}\n` +
    `Email: ${form.email}\n` +
    (form.phone ? `Phone: ${form.phone}\n` : "") +
    (form.subject ? `Subject: ${form.subject}\n` : "") +
    `\nMessage:\n${form.message}\n\n` +
    `— Sent via aurumatelier.com`
  );
  return `https://wa.me/${WA_NUMBER}?text=${msg}`;
};

/* ─── Popular / Trending Data ────────────────────────────────────────────────── */
const POPULAR_IDS = [
  { id:201, badge:"🏆 #1 Bestseller",  bookings:"2,840", trend:"+18%", hot:true,  stars:4.98 },
  { id:101, badge:"❤️ Most Loved",     bookings:"2,610", trend:"+12%", hot:false, stars:4.97 },
  { id:801, badge:"✦ Top Signature",   bookings:"1,990", trend:"+24%", hot:true,  stars:4.99 },
  { id:202, badge:"🔥 Trending Now",   bookings:"1,755", trend:"+31%", hot:true,  stars:4.96 },
  { id:803, badge:"💍 Sold Out Fast",  bookings:"1,480", trend:"+44%", hot:true,  stars:5.00 },
  { id:802, badge:"🥂 Couples Fave",   bookings:"1,320", trend:"+22%", hot:false, stars:4.98 },
];
const POPULAR = POPULAR_IDS.map(p => ({ ...p, ...ALL_SERVICES.find(s => s.id === p.id) }));

/* ─── useScrollReveal hook ───────────────────────────────────────────────────── */
const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: options.threshold || 0.12, rootMargin: options.rootMargin || "0px 0px -60px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

/* ─── Animated Section Wrapper ───────────────────────────────────────────────── */
const Reveal = ({ children, delay = 0, from = "bottom", style = {} }) => {
  const [ref, vis] = useScrollReveal();
  const transforms = { bottom:"translateY(50px)", left:"translateX(-50px)", right:"translateX(50px)", scale:"scale(0.9)" };
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : (transforms[from] || transforms.bottom),
      transition: `opacity 0.85s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
};

/* ─── Global Styles ──────────────────────────────────────────────────────────── */
const GlobalStyle = () => (
  <style>{css`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@200;300;400;500;600&display=swap');

    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    html{scroll-behavior:smooth;}
    body{font-family:'Jost',sans-serif;background:${G.bg};color:${G.text};font-weight:300;letter-spacing:0.02em;overflow-x:hidden;}
    ::selection{background:${G.violet}55;color:${G.goldLight};}
    h1,h2,h3,h4{font-family:'Cormorant Garamond',serif;font-weight:400;letter-spacing:0.04em;}

    /* ── Scroll Snap (home page sections snap into view) ─────────────────────── */
    .snap-container{scroll-snap-type:y mandatory;overflow-y:scroll;height:100vh;scroll-behavior:smooth}
    .snap-section{scroll-snap-align:start;scroll-snap-stop:always}
    .snap-section-center{scroll-snap-align:center}

    @keyframes fadeUp    {from{opacity:0;transform:translateY(50px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn    {from{opacity:0}to{opacity:1}}
    @keyframes scaleIn   {from{opacity:0;transform:scale(.90)}to{opacity:1;transform:scale(1)}}
    @keyframes checkDraw {from{stroke-dashoffset:60}to{stroke-dashoffset:0}}
    @keyframes auraPulse {0%,100%{box-shadow:0 0 0 0 ${G.gold}40,0 0 30px ${G.violet}20}50%{box-shadow:0 0 0 18px ${G.gold}00,0 0 70px ${G.violet}35}}
    @keyframes toastIn   {from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}
    @keyframes shimmer   {0%{background-position:-200% center}100%{background-position:200% center}}
    @keyframes float     {0%,100%{transform:translateY(0)rotate(0)}33%{transform:translateY(-14px)rotate(1.5deg)}66%{transform:translateY(-7px)rotate(-1deg)}}
    @keyframes orbDrift  {0%,100%{transform:translate(0,0)scale(1)}33%{transform:translate(50px,-70px)scale(1.12)}66%{transform:translate(-35px,35px)scale(0.94)}}
    @keyframes orbDrift2 {0%,100%{transform:translate(0,0)scale(1)}50%{transform:translate(-60px,50px)scale(1.1)}}
    @keyframes lineGrow  {from{transform:scaleX(0)}to{transform:scaleX(1)}}
    @keyframes spinSlow  {from{transform:rotate(0)}to{transform:rotate(360deg)}}
    @keyframes imgKen    {from{transform:scale(1.08)}to{transform:scale(1)}}
    @keyframes contactIn {from{opacity:0;transform:translateY(30px) scale(0.97)}to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes tabSlide  {from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes pinBounce {0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
    @keyframes countUp   {from{opacity:0;transform:scale(0.7)}to{opacity:1;transform:scale(1)}}
    @keyframes progressFill {from{width:0}to{width:var(--w)}}
    @keyframes glowRing  {0%,100%{box-shadow:0 0 0 0 var(--c)}50%{box-shadow:0 0 0 8px transparent}}
    @keyframes cardFlip  {from{opacity:0;transform:rotateY(-15deg) translateY(20px)}to{opacity:1;transform:rotateY(0) translateY(0)}}
    @keyframes imgReveal {from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0% 0 0)}}
    @keyframes hotFlicker{0%,100%{opacity:1;transform:scale(1)}45%{opacity:.85;transform:scale(1.18)}55%{opacity:1;transform:scale(.94)}}
    @keyframes rankBadgeIn{from{opacity:0;transform:translateX(-18px) scale(0.7)}to{opacity:1;transform:translateX(0) scale(1)}}
    @keyframes trendUp   {from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
    @keyframes popCardIn {from{opacity:0;transform:translateY(36px) scale(0.95)}to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes sparkle   {0%,100%{transform:scale(0) rotate(0)}50%{transform:scale(1) rotate(180deg)}}
    @keyframes waFloat   {0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-6px) scale(1.05)}}
    @keyframes waPulse   {0%,100%{box-shadow:0 0 0 0 #25D36640}50%{box-shadow:0 0 0 16px #25D36600}}
    @keyframes snapFade  {from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}

    .fade-up  {animation:fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) both}
    .fade-in  {animation:fadeIn 0.7s ease both}
    .scale-in {animation:scaleIn 0.55s cubic-bezier(0.16,1,0.3,1) both}

    .gold-line{display:block;width:60px;height:1px;background:linear-gradient(90deg,transparent,${G.gold},transparent);transform-origin:left;animation:lineGrow 0.9s ease both}
    .section-label{font-family:'Jost',sans-serif;font-weight:500;font-size:10px;letter-spacing:0.32em;text-transform:uppercase;color:${G.gold}}

    /* Image card */
    .img-card{overflow:hidden;position:relative}
    .img-card img{width:100%;height:100%;object-fit:cover;transition:transform 0.85s cubic-bezier(0.16,1,0.3,1),filter 0.5s}
    .svc-card:hover .img-card img{transform:scale(1.1);filter:brightness(0.9)!important}

    /* Scrollbar */
    ::-webkit-scrollbar{width:5px}
    ::-webkit-scrollbar-track{background:${G.bgDeep}}
    ::-webkit-scrollbar-thumb{background:linear-gradient(${G.violet}80,${G.gold}80);border-radius:4px}

    .shimmer-text{background:linear-gradient(90deg,${G.goldLight},${G.violetLight},${G.goldLight},${G.gold});background-size:300% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 5s linear infinite}

    .contact-input:focus{outline:none;border-color:${G.violetLight}!important;box-shadow:0 0 0 3px ${G.violet}22,0 4px 24px ${G.violet}18!important;background:${G.surface}!important}
    .contact-input::placeholder{color:${G.textMute}}

    /* Scroll progress bar */
    #scroll-progress{position:fixed;top:0;left:0;height:2px;z-index:2000;background:linear-gradient(90deg,${G.violet},${G.gold},${G.goldLight});transition:width 0.1s linear;pointer-events:none}

    /* Google Maps dark filter */
    .map-frame{filter:invert(92%) hue-rotate(180deg) brightness(0.82) contrast(1.1) saturate(0.65)}

    /* Animated category tab underline */
    .cat-tab{position:relative;transition:color 0.3s}
    .cat-tab::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;background:currentColor;transform:scaleX(0);transform-origin:center;transition:transform 0.35s cubic-bezier(0.16,1,0.3,1)}
    .cat-tab.active::after{transform:scaleX(1)}

    /* Card entrance for services */
    .svc-card{transition:transform 0.5s cubic-bezier(0.16,1,0.3,1),box-shadow 0.5s,border-color 0.4s,background 0.4s}
    .svc-card:hover{transform:translateY(-12px)!important}

    /* ── Popular Cards ───────────────────────────────────────────────────────── */
    .pop-card{position:relative;overflow:hidden;cursor:pointer;transition:transform 0.6s cubic-bezier(0.16,1,0.3,1),box-shadow 0.6s,border-color 0.4s}
    .pop-card:hover{transform:translateY(-16px) scale(1.02)!important;z-index:2}
    .pop-card .pop-img{width:100%;height:100%;object-fit:cover;transition:transform 1s cubic-bezier(0.16,1,0.3,1),filter 0.6s}
    .pop-card:hover .pop-img{transform:scale(1.1);filter:brightness(0.65)!important}
    .pop-card .pop-overlay{transition:opacity 0.5s}
    .pop-card .pop-cta{opacity:0;transform:translateY(12px);transition:opacity 0.4s,transform 0.4s}
    .pop-card:hover .pop-cta{opacity:1;transform:translateY(0)}
    .pop-card .pop-stats{transition:transform 0.4s}
    .pop-card:hover .pop-stats{transform:translateY(-4px)}
    .pop-card .pop-shimmer{opacity:0;transition:opacity 0.5s}
    .pop-card:hover .pop-shimmer{opacity:1}
    .hot-icon{animation:hotFlicker 1.8s ease-in-out infinite}
    .pop-rank-badge{animation:rankBadgeIn 0.6s cubic-bezier(0.16,1,0.3,1) both}
    .pop-trend{animation:trendUp 0.5s ease both}
    .star-fill{color:#f0c45a;font-size:11px;letter-spacing:1px}

    /* ── WhatsApp Float Button ───────────────────────────────────────────────── */
    .wa-fab{position:fixed;bottom:100px;right:38px;z-index:998;width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#25D366,#128C7E);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:26px;box-shadow:0 8px 32px #25D36660;animation:waFloat 3s ease-in-out infinite,waPulse 2.5s ease-in-out infinite;transition:transform 0.3s,box-shadow 0.3s}
    .wa-fab:hover{transform:scale(1.15)!important;animation:none;box-shadow:0 14px 48px #25D36680!important}
    .wa-fab-tooltip{position:absolute;right:64px;top:50%;transform:translateY(-50%);background:#128C7E;color:#fff;padding:7px 14px;border-radius:6px;font-size:12px;white-space:nowrap;font-family:'Jost',sans-serif;letter-spacing:0.08em;opacity:0;pointer-events:none;transition:opacity 0.3s;box-shadow:0 4px 20px #25D36650}
    .wa-fab:hover .wa-fab-tooltip{opacity:1}
  `}</style>
);

/* ─── Scroll Progress Bar ────────────────────────────────────────────────────── */
const ScrollProgress = () => {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setPct(Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100));
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return <div id="scroll-progress" style={{ width: `${pct}%` }} />;
};

/* ─── Scroll-to-top button ───────────────────────────────────────────────────── */
const ScrollTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return show ? (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed", bottom: 40, right: 40, zIndex: 999,
        width: 48, height: 48, borderRadius: "50%",
        background: `linear-gradient(135deg,${G.gold},${G.goldDark})`,
        border: "none", cursor: "pointer", fontSize: 20, color: G.black,
        boxShadow: `0 8px 32px ${G.gold}50`,
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.35s", animation: "scaleIn 0.4s ease both",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px) scale(1.08)"; e.currentTarget.style.boxShadow = `0 14px 40px ${G.gold}70`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 8px 32px ${G.gold}50`; }}
      title="Back to top"
    >↑</button>
  ) : null;
};

/* ─── Toast ──────────────────────────────────────────────────────────────────── */
const Toast = ({ msg, onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 4500); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position:"fixed",bottom:100,right:36,zIndex:9999,background:`linear-gradient(135deg,${G.surface},${G.surfaceHi})`,color:G.text,padding:"18px 26px",display:"flex",alignItems:"center",gap:14,borderLeft:`3px solid ${G.gold}`,border:`1px solid ${G.border}`,animation:"toastIn 0.5s cubic-bezier(0.16,1,0.3,1) both",fontFamily:"'Jost',sans-serif",fontSize:14,maxWidth:380,boxShadow:`0 20px 70px ${G.black}70,0 0 40px ${G.violet}18`,backdropFilter:"blur(20px)" }}>
      <span style={{ width:32,height:32,borderRadius:"50%",background:`linear-gradient(135deg,${G.gold}35,${G.violet}35)`,border:`1px solid ${G.gold}70`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,color:G.goldLight,flexShrink:0 }}>✦</span>
      {msg}
      <button onClick={onClose} style={{ marginLeft:"auto",background:"none",border:"none",color:G.textMute,cursor:"pointer",fontSize:20 }}>×</button>
    </div>
  );
};

/* ─── Navbar ─────────────────────────────────────────────────────────────────── */
const Navbar = ({ page, setPage }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["Home","Services","Providers","Contact"];
  return (
    <nav style={{ position:"fixed",top:0,left:0,right:0,zIndex:1000,transition:"all 0.6s ease",background:scrolled?`${G.bgDeep}ed`:"transparent",backdropFilter:scrolled?"blur(24px)":"none",borderBottom:scrolled?`1px solid ${G.border}60`:"none",padding:scrolled?"14px 64px":"26px 64px",boxShadow:scrolled?`0 4px 60px ${G.black}70`:"none" }}>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",maxWidth:1850,margin:"0 auto" }}>
        <button onClick={() => setPage("home")} style={{ background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",gap:4 }}>
          <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:26,letterSpacing:"0.18em",color:G.text,fontWeight:500 }}>AURUM</span>
          <span style={{ fontFamily:"'Jost',sans-serif",fontSize:8,letterSpacing:"0.40em",color:G.gold,textTransform:"uppercase" }}>Atelier & Spa</span>
        </button>
        <div style={{ display:"flex",gap:44,alignItems:"center" }}>
          {links.map(l => (
            <button key={l} onClick={() => setPage(l.toLowerCase())}
              style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'Jost',sans-serif",fontSize:11,fontWeight:400,letterSpacing:"0.26em",textTransform:"uppercase",color:page===l.toLowerCase()?G.goldLight:G.textSub,position:"relative",paddingBottom:5,transition:"color 0.3s" }}
              onMouseEnter={e => { if (page!==l.toLowerCase()) e.currentTarget.style.color=G.text; }}
              onMouseLeave={e => { if (page!==l.toLowerCase()) e.currentTarget.style.color=G.textSub; }}
            >
              {l}
              {page===l.toLowerCase() && <span style={{ position:"absolute",bottom:0,left:"10%",right:"10%",height:1,background:`linear-gradient(90deg,transparent,${G.goldLight},transparent)` }} />}
            </button>
          ))}
          <button onClick={() => setPage("booking")}
            style={{ background:`linear-gradient(135deg,${G.gold},${G.goldDark})`,color:G.black,border:"none",padding:"11px 30px",cursor:"pointer",fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.26em",textTransform:"uppercase",fontWeight:600,boxShadow:`0 4px 24px ${G.gold}35`,transition:"all 0.35s" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow=`0 8px 40px ${G.gold}65`; e.currentTarget.style.transform="translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow=`0 4px 24px ${G.gold}35`; e.currentTarget.style.transform="none"; }}
          >Book Now</button>
        </div>
      </div>
    </nav>
  );
};

/* ─── Hero ───────────────────────────────────────────────────────────────────── */
const Hero = ({ setPage }) => (
  <section className="snap-section" style={{ minHeight:"100vh",display:"flex",alignItems:"center",position:"relative",overflow:"hidden" }}>
    <div style={{ position:"absolute",inset:0,animation:"imgKen 18s ease-out both" }}>
      <img src={IMG.hero} alt="luxury spa" style={{ width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 40%" }} />
      <div style={{ position:"absolute",inset:0,background:`linear-gradient(105deg,${G.bg}f2 0%,${G.bg}b0 45%,${G.bg}40 100%)` }} />
      <div style={{ position:"absolute",inset:0,background:`radial-gradient(ellipse at 0% 50%,${G.violet}22 0%,transparent 55%)` }} />
    </div>
    {[{t:"12%",r:"18%",w:420,c:G.violet,a:"orbDrift 20s"},{b:"14%",l:"10%",w:280,c:G.gold,a:"orbDrift2 16s"}].map((o,i)=>(
      <div key={i} style={{ position:"absolute",top:o.t,right:o.r,bottom:o.b,left:o.l,width:o.w,height:o.w,borderRadius:"50%",background:`radial-gradient(circle,${o.c}18,transparent 70%)`,animation:`${o.a} ease-in-out infinite`,pointerEvents:"none" }} />
    ))}
    <div style={{ position:"absolute",inset:0,backgroundImage:`linear-gradient(${G.text}03 1px,transparent 1px),linear-gradient(90deg,${G.text}03 1px,transparent 1px)`,backgroundSize:"70px 70px",pointerEvents:"none" }} />
    <div style={{ position:"relative",padding:"160px 80px 120px",maxWidth:1850,margin:"0 auto",width:"100%" }}>
      <span className="section-label fade-up" style={{ animationDelay:"0.1s" }}>Welcome to Aurum</span>
      <span className="gold-line" style={{ margin:"22px 0",animationDelay:"0.2s" }} />
      <h1 className="fade-up" style={{ fontSize:"clamp(60px,10vw,130px)",lineHeight:0.95,color:G.text,fontWeight:300,animationDelay:"0.25s",maxWidth:800 }}>
        The Art of<br /><em className="shimmer-text" style={{ fontStyle:"italic",fontWeight:500 }}>Refined Care</em>
      </h1>
      <p className="fade-up" style={{ marginTop:36,fontSize:17,lineHeight:2,color:G.textSub,maxWidth:520,fontWeight:300,animationDelay:"0.42s",fontFamily:"'Jost',sans-serif" }}>
        Where luxury meets wellness. 28 bespoke treatments across 8 categories — crafted for those who appreciate the exceptional.
      </p>
      <div className="fade-up" style={{ marginTop:60,display:"flex",gap:20,animationDelay:"0.58s" }}>
        <button onClick={() => setPage("booking")} style={{ background:`linear-gradient(135deg,${G.gold},${G.goldDark})`,color:G.black,border:"none",padding:"22px 60px",cursor:"pointer",fontSize:11,fontFamily:"'Jost',sans-serif",letterSpacing:"0.28em",textTransform:"uppercase",fontWeight:600,boxShadow:`0 10px 50px ${G.gold}45`,transition:"all 0.4s" }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow=`0 18px 70px ${G.gold}65`; e.currentTarget.style.transform="translateY(-4px)"; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow=`0 10px 50px ${G.gold}45`; e.currentTarget.style.transform="none"; }}
        >Reserve Your Experience</button>
        <button onClick={() => setPage("services")} style={{ background:"transparent",color:G.text,border:`1px solid ${G.border}`,padding:"22px 60px",cursor:"pointer",fontSize:11,fontFamily:"'Jost',sans-serif",letterSpacing:"0.28em",textTransform:"uppercase",transition:"all 0.4s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor=G.goldLight; e.currentTarget.style.color=G.goldLight; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.color=G.text; }}
        >Explore Services</button>
      </div>
      <div className="fade-up" style={{ marginTop:100,display:"flex",gap:80,flexWrap:"wrap",borderTop:`1px solid ${G.border}60`,paddingTop:52,animationDelay:"0.72s" }}>
        {[["12+","Years of Excellence"],["3,000+","Happy Clients"],["28","Treatments Available"],["8","Service Categories"]].map(([n,l]) => (
          <div key={l}>
            <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:48,fontWeight:400,background:`linear-gradient(135deg,${G.gold},${G.goldLight})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>{n}</div>
            <div style={{ fontSize:11,letterSpacing:"0.22em",textTransform:"uppercase",color:G.textMute,marginTop:6,fontFamily:"'Jost',sans-serif" }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Service Card ───────────────────────────────────────────────────────────── */
const ServiceCard = ({ s, onClick, minimal, selected }) => {
  const [hov, setHov] = useState(false);
  const acc = s.accent || G.gold;
  return (
    <div className="svc-card" onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background:selected?`linear-gradient(160deg,${G.surface},${acc}22)`:hov?G.surface:G.bgCard,border:`1px solid ${selected?acc+"90":hov?G.borderHi:G.border}`,cursor:onClick?"pointer":"default",boxShadow:hov?`0 32px 90px ${acc}30`:selected?`0 8px 30px ${acc}22`:"none",position:"relative",overflow:"hidden" }}>
      {s.img && (
        <div className="img-card" style={{ height:minimal?200:250,width:"100%" }}>
          <img src={s.img} alt={s.name} style={{ width:"100%",height:"100%",objectFit:"cover",filter:hov?"brightness(0.88)":"brightness(0.65)",transition:"transform 0.85s cubic-bezier(0.16,1,0.3,1),filter 0.5s" }} />
          {/* gradient overlay */}
          <div style={{ position:"absolute",inset:0,background:`linear-gradient(180deg,transparent 25%,${G.bgCard}ee 100%)`,opacity:hov?1:0.8,transition:"opacity 0.5s" }} />
          {/* color shimmer overlay on hover */}
          <div style={{ position:"absolute",inset:0,background:`linear-gradient(135deg,${acc}28,transparent 55%)`,opacity:hov?1:0,transition:"opacity 0.5s" }} />
          {/* top accent bar */}
          <div style={{ position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${acc},transparent)`,opacity:hov||selected?1:0,transition:"opacity 0.4s" }} />
          {/* icon badge */}
          <div style={{ position:"absolute",top:14,left:14,width:38,height:38,borderRadius:"50%",background:`${G.bg}cc`,border:`1px solid ${acc}70`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:acc,backdropFilter:"blur(10px)",transition:"all 0.5s",transform:hov?"scale(1.15) rotate(20deg)":"none",boxShadow:hov?`0 0 24px ${acc}60`:"none" }}>{s.icon}</div>
          {/* price on image */}
          <div style={{ position:"absolute",bottom:14,right:14,fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:acc,fontWeight:400,textShadow:`0 2px 12px ${G.black}80` }}>{s.price}</div>
          {selected && <div style={{ position:"absolute",top:14,right:14,width:28,height:28,borderRadius:"50%",background:`linear-gradient(135deg,${acc},${acc}80)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:G.black,fontWeight:700,boxShadow:`0 4px 16px ${acc}60` }}>✓</div>}
        </div>
      )}
      <div style={{ padding:minimal?"18px 20px":"24px 26px" }}>
        <h3 style={{ fontSize:20,fontWeight:400,color:G.text,marginBottom:8,fontFamily:"'Cormorant Garamond',serif" }}>{s.name}</h3>
        <p style={{ fontSize:13,color:G.textSub,lineHeight:1.85,marginBottom:14,fontFamily:"'Jost',sans-serif" }}>{s.desc}</p>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <span style={{ fontSize:11,letterSpacing:"0.16em",color:G.textMute,fontFamily:"'Jost',sans-serif" }}>{s.dur}</span>
          {onClick && <div style={{ fontSize:11,letterSpacing:"0.20em",textTransform:"uppercase",color:hov?acc:G.textMute,transition:"color 0.3s",fontFamily:"'Jost',sans-serif",fontWeight:500,display:"flex",alignItems:"center",gap:6 }}>
            <span>Book</span>
            <span style={{ transition:"transform 0.3s",transform:hov?"translateX(5px)":"none",display:"inline-block" }}>→</span>
          </div>}
        </div>
      </div>
    </div>
  );
};

/* ─── How It Works ───────────────────────────────────────────────────────────── */
const HowItWorks = () => {
  const steps = [
    {n:"01",title:"Choose Category",desc:"Browse 8 curated categories and 28 treatments.",color:G.gold},
    {n:"02",title:"Pick Practitioner",desc:"Our certified specialists — each a master.",color:G.violetLight},
    {n:"03",title:"Select Your Time",desc:"Choose a date that aligns with your schedule.",color:G.teal},
    {n:"04",title:"Arrive & Unwind",desc:"Simply arrive and surrender to renewal.",color:G.rose},
  ];
  return (
    <section className="snap-section" style={{ padding:"130px 80px",background:`linear-gradient(180deg,${G.bgDeep} 0%,${G.bg} 100%)`,position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",inset:0,backgroundImage:`radial-gradient(${G.violet}08 1px,transparent 1px)`,backgroundSize:"32px 32px",pointerEvents:"none" }} />
      <div style={{ maxWidth:1200,margin:"0 auto",position:"relative" }}>
        <Reveal>
          <div style={{ textAlign:"center",marginBottom:90 }}>
            <span className="section-label">The Process</span>
            <span className="gold-line" style={{ margin:"20px auto" }} />
            <h2 style={{ fontSize:"clamp(38px,5vw,64px)",color:G.text,fontWeight:300 }}>How It Works</h2>
          </div>
        </Reveal>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:2 }}>
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 100} from="bottom">
              <div style={{ background:G.bgCard,border:`1px solid ${G.border}`,padding:"56px 38px",position:"relative",overflow:"hidden",height:"100%",transition:"border-color 0.3s,transform 0.4s,box-shadow 0.4s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=s.color+"70"; e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.boxShadow=`0 24px 60px ${s.color}18`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:90,color:`${s.color}10`,position:"absolute",top:2,right:10,lineHeight:1,fontWeight:600 }}>{s.n}</div>
                <div style={{ fontSize:13,color:s.color,marginBottom:20,fontFamily:"'Jost',sans-serif",letterSpacing:"0.14em",fontWeight:500 }}>{s.n}</div>
                <h4 style={{ fontSize:22,color:G.text,fontWeight:400,marginBottom:16,fontFamily:"'Cormorant Garamond',serif" }}>{s.title}</h4>
                <p style={{ fontSize:13,color:G.textSub,lineHeight:1.9,fontFamily:"'Jost',sans-serif" }}>{s.desc}</p>
                <div style={{ position:"absolute",bottom:0,left:0,width:"45%",height:2,background:`linear-gradient(90deg,${s.color}70,transparent)` }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── WhatsApp Floating Button ───────────────────────────────────────────────── */
const WhatsAppFAB = () => (
  <a
    href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("✦ Hello Aurum Atelier! I'd like to enquire about a booking.")}`}
    target="_blank"
    rel="noopener noreferrer"
    className="wa-fab"
    title="Chat on WhatsApp"
  >
    <span className="wa-fab-tooltip">Chat on WhatsApp</span>
    <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
      <path d="M16 2C8.268 2 2 8.268 2 16c0 2.52.69 4.878 1.89 6.9L2 30l7.36-1.86A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5c-2.28 0-4.42-.62-6.25-1.69l-.44-.26-4.37 1.1 1.14-4.25-.28-.45A11.5 11.5 0 014.5 16C4.5 9.596 9.596 4.5 16 4.5S27.5 9.596 27.5 16 22.404 27.5 16 27.5zm6.36-8.62c-.35-.17-2.06-1.01-2.38-1.13-.32-.11-.55-.17-.78.18s-.9 1.13-1.1 1.36c-.2.22-.4.25-.74.08-.35-.17-1.47-.54-2.8-1.72-1.03-.92-1.73-2.06-1.93-2.41-.2-.35-.02-.54.15-.71.15-.15.35-.4.52-.6.17-.2.22-.34.33-.57.11-.22.06-.42-.03-.6-.08-.17-.78-1.88-1.07-2.57-.28-.67-.57-.58-.78-.59-.2-.01-.42-.01-.65-.01-.22 0-.58.08-.88.42-.3.34-1.16 1.13-1.16 2.76s1.19 3.2 1.35 3.42c.17.22 2.34 3.57 5.67 5.01.79.34 1.41.54 1.89.69.8.25 1.52.22 2.09.13.64-.1 1.96-.8 2.24-1.57.28-.77.28-1.43.2-1.57-.08-.14-.3-.22-.65-.39z"/>
    </svg>
  </a>
);

/* ─── Star Rating ────────────────────────────────────────────────────────────── */
const StarRating = ({ score }) => (
  <span className="star-fill">
    {"★".repeat(Math.floor(score))}
    <span style={{ color:"#524a6e" }}>{"★".repeat(5-Math.floor(score))}</span>
    <span style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:"#b0a8cc",marginLeft:4 }}>{score.toFixed(2)}</span>
  </span>
);

/* ─── Popular Card ───────────────────────────────────────────────────────────── */
const PopularCard = ({ p, isBig, delay, onBook }) => {
  const [hov, setHov] = useState(false);
  const acc = p.accent || G.gold;
  const rank = POPULAR.indexOf(p) + 1;
  return (
    <div
      className="pop-card"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={() => onBook(p)}
      style={{
        height: isBig ? 560 : 400,
        border: `1px solid ${hov ? acc+"80" : G.border}`,
        boxShadow: hov ? `0 50px 120px ${acc}30,0 0 0 1px ${acc}25` : `0 8px 40px ${G.black}50`,
        animation: `popCardIn 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms both`,
      }}
    >
      <img className="pop-img" src={p.img} alt={p.name} style={{ position:"absolute",inset:0,filter:"brightness(0.55)" }} />
      <div className="pop-overlay" style={{ position:"absolute",inset:0,background:`linear-gradient(180deg,${acc}12 0%,transparent 28%,${G.bgDeep}d8 65%,${G.bgDeep}fc 100%)`,opacity:hov?1:0.88 }} />
      <div className="pop-shimmer" style={{ position:"absolute",inset:0,background:`linear-gradient(135deg,${acc}20,transparent 50%,${acc}10)` }} />
      <div style={{ position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${acc},transparent)`,opacity:hov?1:0.5,transition:"opacity 0.4s" }} />

      {/* Rank badge */}
      <div className="pop-rank-badge" style={{ position:"absolute",top:18,left:18,animationDelay:`${delay+150}ms`,display:"flex",alignItems:"center",gap:10 }}>
        <div style={{ width:40,height:40,borderRadius:"50%",background:`linear-gradient(135deg,${acc},${acc}90)`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Cormorant Garamond',serif",fontSize:17,fontWeight:600,color:G.black,boxShadow:`0 4px 18px ${acc}55`,flexShrink:0 }}>{rank}</div>
        <div style={{ background:`${G.bgDeep}d0`,backdropFilter:"blur(12px)",border:`1px solid ${acc}50`,padding:"5px 13px",fontFamily:"'Jost',sans-serif",fontSize:9,letterSpacing:"0.20em",textTransform:"uppercase",color:acc,whiteSpace:"nowrap" }}>{p.badge}</div>
      </div>
      {p.hot && <div className="hot-icon" style={{ position:"absolute",top:18,right:18,fontSize:22,filter:`drop-shadow(0 0 8px ${G.rose})` }}>🔥</div>}

      {/* Content */}
      <div style={{ position:"absolute",bottom:0,left:0,right:0,padding:isBig?"30px 30px 28px":"22px 22px 20px" }}>
        <div className="pop-stats pop-trend" style={{ display:"flex",alignItems:"center",gap:10,marginBottom:9,animationDelay:`${delay+200}ms` }}>
          <span style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:G.mint,fontWeight:600 }}>▲ {p.trend}</span>
          <span style={{ width:3,height:3,borderRadius:"50%",background:G.textMute,display:"inline-block" }} />
          <span style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:G.textMute }}>{p.bookings} bookings</span>
          <span style={{ width:3,height:3,borderRadius:"50%",background:G.textMute,display:"inline-block" }} />
          <StarRating score={p.stars} />
        </div>
        <h3 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:isBig?28:21,color:G.text,fontWeight:400,marginBottom:7,lineHeight:1.15 }}>{p.name}</h3>
        <p style={{ fontFamily:"'Jost',sans-serif",fontSize:12,color:G.textSub,lineHeight:1.75,marginBottom:14,display:"-webkit-box",WebkitLineClamp:isBig?3:2,WebkitBoxOrient:"vertical",overflow:"hidden" }}>{p.desc}</p>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <div style={{ display:"flex",alignItems:"baseline",gap:10 }}>
            <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:isBig?24:19,color:acc }}>{p.price}</span>
            <span style={{ fontFamily:"'Jost',sans-serif",fontSize:10,color:G.textMute,letterSpacing:"0.10em" }}>{p.dur}</span>
          </div>
          <div className="pop-cta" style={{ background:`linear-gradient(135deg,${acc},${acc}cc)`,color:(acc===G.goldLight||acc===G.gold)?G.black:G.white,padding:"10px 22px",fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.22em",textTransform:"uppercase",fontWeight:600,boxShadow:`0 6px 26px ${acc}50`,cursor:"pointer",whiteSpace:"nowrap" }}>
            Book Now →
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Popular Services Section ───────────────────────────────────────────────── */
const PopularSection = ({ setPage, setBooking }) => {
  const goBook = svc => { setBooking(b => ({...b,service:svc})); setPage("booking"); };
  return (
    <section className="snap-section" style={{ padding:"110px 80px 120px",background:`linear-gradient(180deg,${G.bgDeep} 0%,${G.bg} 50%,${G.bgDeep} 100%)`,position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:"8%",left:"-6%",width:500,height:500,borderRadius:"50%",background:`radial-gradient(circle,${G.gold}07,transparent 70%)`,animation:"orbDrift 20s ease-in-out infinite",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:"5%",right:"-8%",width:600,height:600,borderRadius:"50%",background:`radial-gradient(circle,${G.violet}08,transparent 70%)`,animation:"orbDrift2 25s ease-in-out infinite",pointerEvents:"none" }} />
      <div style={{ position:"absolute",inset:0,backgroundImage:`radial-gradient(${G.violet}07 1px,transparent 1px)`,backgroundSize:"36px 36px",pointerEvents:"none" }} />
      <div style={{ maxWidth:1850,margin:"0 auto",position:"relative" }}>
        <Reveal>
          <div style={{ textAlign:"center",marginBottom:72 }}>
            <span className="section-label">Guest Favourites · Live Rankings</span>
            <span className="gold-line" style={{ margin:"20px auto" }} />
            <h2 style={{ fontSize:"clamp(38px,5vw,66px)",color:G.text,fontWeight:300 }}>Most Popular <em style={{ fontStyle:"italic",color:G.goldLight }}>Appointments</em></h2>
            <p style={{ marginTop:16,fontSize:15,color:G.textSub,fontFamily:"'Jost',sans-serif",maxWidth:580,margin:"16px auto 0",lineHeight:2 }}>Ranked by real guest bookings and five-star reviews — these treatments define the Aurum experience.</p>
          </div>
        </Reveal>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:4,marginBottom:4 }}>
          {POPULAR.slice(0,2).map((p,i) => <PopularCard key={p.id} p={p} isBig delay={i*120} onBook={goBook} />)}
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:4,marginBottom:64 }}>
          {POPULAR.slice(2).map((p,i) => <PopularCard key={p.id} p={p} isBig={false} delay={i*80+180} onBook={goBook} />)}
        </div>
        <Reveal>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:4 }}>
            {[
              {label:"Total Bookings",   value:"12,800+", color:G.gold,        icon:"◈"},
              {label:"Five-Star Reviews",value:"98.4%",   color:G.mint,        icon:"★"},
              {label:"Repeat Guests",    value:"73%",     color:G.violetLight, icon:"◇"},
              {label:"Average Rating",   value:"4.97 / 5",color:G.rose,        icon:"✦"},
            ].map((s,i) => (
              <div key={i}
                style={{ background:G.bgCard,border:`1px solid ${G.border}`,padding:"32px 28px",textAlign:"center",transition:"border-color 0.3s,transform 0.4s,box-shadow 0.4s",animation:`countUp 0.7s ease ${i*100+400}ms both` }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=s.color+"60"; e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.boxShadow=`0 20px 60px ${s.color}18`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
              >
                <div style={{ fontSize:24,color:s.color,marginBottom:12 }}>{s.icon}</div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:34,color:G.text,fontWeight:400,marginBottom:6 }}>{s.value}</div>
                <div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.22em",textTransform:"uppercase",color:G.textMute }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ─── Ambient Strip ──────────────────────────────────────────────────────────── */
const AmbientStrip = () => (
  <section className="snap-section" style={{ height:340,overflow:"hidden",position:"relative",display:"flex" }}>
    {[IMG.amb1,IMG.amb2,IMG.amb3].map((src,i) => (
      <div key={i} className="img-card" style={{ flex:1,height:"100%",position:"relative" }}>
        <img src={src} alt="spa" style={{ width:"100%",height:"100%",objectFit:"cover",filter:"brightness(0.5)" }} />
        <div style={{ position:"absolute",inset:0,background:`linear-gradient(135deg,${[G.violet,G.gold,G.teal][i]}25,transparent 60%)`,transition:"opacity 0.5s" }} />
      </div>
    ))}
    <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",background:`${G.bg}45`,backdropFilter:"blur(3px)" }}>
      <Reveal>
        <div style={{ textAlign:"center" }}>
          <span className="section-label">A Sanctuary of Luxury</span>
          <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(28px,4vw,54px)",color:G.text,fontWeight:300,marginTop:14,fontStyle:"italic" }}>
            Where Every Detail is Curated for You
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

/* ─── Home Page ──────────────────────────────────────────────────────────────── */
const HomePage = ({ setPage, setBooking }) => (
  <div className="snap-container">
    <Hero setPage={setPage} />
    <AmbientStrip />
    <PopularSection setPage={setPage} setBooking={setBooking} />

    {/* Category Preview */}
    <section className="snap-section" style={{ padding:"120px 80px",background:G.bg }}>
      <div style={{ maxWidth:1850,margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center",marginBottom:70 }}>
            <span className="section-label">8 Categories · 28 Treatments</span>
            <span className="gold-line" style={{ margin:"20px auto" }} />
            <h2 style={{ fontSize:"clamp(38px,5vw,64px)",color:G.text,fontWeight:300 }}>All Appointment Types</h2>
            <p style={{ marginTop:16,fontSize:15,color:G.textSub,fontFamily:"'Jost',sans-serif",maxWidth:560,margin:"16px auto 0",lineHeight:2 }}>
              From everyday indulgence to transformative journeys — every service is a ritual designed exclusively for you.
            </p>
          </div>
        </Reveal>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:3,marginBottom:60 }}>
          {CATS.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 70} from="bottom">
              <div onClick={() => setPage("services")}
                style={{ background:G.bgCard,border:`1px solid ${G.border}`,padding:"28px 24px",cursor:"pointer",transition:"all 0.45s",position:"relative",overflow:"hidden",height:"100%" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=cat.color+"70"; e.currentTarget.style.background=G.surface; e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.boxShadow=`0 20px 60px ${cat.color}20`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.background=G.bgCard; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}>
                <div style={{ fontSize:24,marginBottom:14,color:cat.color,transition:"transform 0.4s" }}>{cat.emoji}</div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:G.text,marginBottom:7 }}>{cat.label}</div>
                <div style={{ fontSize:12,color:G.textMute,fontFamily:"'Jost',sans-serif",lineHeight:1.7,marginBottom:12 }}>{cat.tagline}</div>
                <div style={{ fontSize:11,color:cat.color,fontFamily:"'Jost',sans-serif",letterSpacing:"0.14em" }}>{cat.services.length} treatments →</div>
                <div style={{ position:"absolute",bottom:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${cat.color}60,transparent)` }} />
              </div>
            </Reveal>
          ))}
        </div>
        {/* Featured */}
        <Reveal>
          <div style={{ textAlign:"center",marginBottom:40 }}>
            <span className="section-label">Featured Treatments</span>
          </div>
        </Reveal>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:3,marginBottom:56 }}>
          {ALL_SERVICES.filter(s => [101,201,801].includes(s.id)).map((s,i) => (
            <Reveal key={s.id} delay={i*120} from="bottom">
              <ServiceCard s={s} minimal onClick={() => { setBooking(b => ({...b,service:s})); setPage("booking"); }} />
            </Reveal>
          ))}
        </div>
        <div style={{ textAlign:"center" }}>
          <button onClick={() => setPage("services")} style={{ background:"transparent",color:G.text,border:`1px solid ${G.border}`,padding:"18px 52px",cursor:"pointer",fontFamily:"'Jost',sans-serif",fontSize:11,letterSpacing:"0.26em",textTransform:"uppercase",transition:"all 0.4s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor=G.goldLight; e.currentTarget.style.color=G.goldLight; e.currentTarget.style.boxShadow=`0 0 35px ${G.gold}22`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.color=G.text; e.currentTarget.style.boxShadow="none"; }}
          >Explore All 28 Services</button>
        </div>
      </div>
    </section>
    <HowItWorks />
    <section className="snap-section" style={{ padding:"120px 80px",textAlign:"center",position:"relative",overflow:"hidden",background:`linear-gradient(135deg,${G.bgDeep} 0%,${G.surface}50 50%,${G.bgDeep} 100%)` }}>
      <div style={{ position:"absolute",inset:0,background:`radial-gradient(ellipse at center,${G.violet}18,transparent 70%)`,pointerEvents:"none" }} />
      <Reveal>
        <span className="section-label" style={{ position:"relative" }}>Reserve Your Time</span>
        <span className="gold-line" style={{ margin:"20px auto" }} />
        <h2 style={{ fontSize:"clamp(34px,5vw,62px)",color:G.text,fontWeight:300,maxWidth:640,margin:"0 auto 44px",position:"relative" }}>
          Begin Your Journey to <em style={{ fontStyle:"italic",color:G.goldLight }}>Radiance</em>
        </h2>
        <button onClick={() => setPage("booking")} style={{ background:`linear-gradient(135deg,${G.gold},${G.goldDark})`,color:G.black,border:"none",padding:"22px 70px",cursor:"pointer",fontFamily:"'Jost',sans-serif",fontSize:12,letterSpacing:"0.26em",textTransform:"uppercase",fontWeight:600,position:"relative",boxShadow:`0 10px 50px ${G.gold}45`,transition:"all 0.35s" }}
          onMouseEnter={e => { e.currentTarget.style.boxShadow=`0 18px 70px ${G.gold}65`; e.currentTarget.style.transform="translateY(-4px)"; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow=`0 10px 50px ${G.gold}45`; e.currentTarget.style.transform="none"; }}
        >Book Your Appointment</button>
      </Reveal>
    </section>
  </div>
);

/* ─── Services Page ──────────────────────────────────────────────────────────── */
const ServicesPage = ({ setPage, setBooking }) => {
  const [activeTab, setActiveTab] = useState("all");
  const tabs = [{ id:"all",label:"All (28)",color:G.gold }, ...CATS.map(c => ({id:c.id,label:c.label,color:c.color}))];
  const displayed = activeTab === "all" ? CATS : CATS.filter(c => c.id === activeTab);
  return (
    <section style={{ padding:"150px 80px 110px",minHeight:"100vh",background:G.bg }}>
      <div style={{ maxWidth:1850,margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center",marginBottom:60 }}>
            <span className="section-label">28 Bespoke Treatments · 8 Categories</span>
            <span className="gold-line" style={{ margin:"20px auto" }} />
            <h1 style={{ fontSize:"clamp(42px,6vw,80px)",fontWeight:300,color:G.text }}>All Services</h1>
            <p style={{ marginTop:20,fontSize:16,color:G.textSub,maxWidth:560,margin:"22px auto 0",lineHeight:2,fontFamily:"'Jost',sans-serif" }}>
              Every treatment is a precisely crafted ritual — from restorative facials to immersive multi-day journeys.
            </p>
          </div>
        </Reveal>
        {/* Scrollable tab bar */}
        <div style={{ display:"flex",gap:0,flexWrap:"wrap",marginBottom:60,borderBottom:`1px solid ${G.border}`,overflowX:"auto",paddingBottom:0 }}>
          {tabs.map(c => (
            <button key={c.id} onClick={() => setActiveTab(c.id)}
              className={`cat-tab${activeTab===c.id?" active":""}`}
              style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'Jost',sans-serif",fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",padding:"14px 20px",color:activeTab===c.id?c.color:G.textMute,fontWeight:activeTab===c.id?600:400,whiteSpace:"nowrap" }}
            >{c.label}</button>
          ))}
        </div>
        {/* Categories */}
        <div key={activeTab} style={{ animation:"tabSlide 0.45s cubic-bezier(0.16,1,0.3,1) both" }}>
          {displayed.map(cat => (
            <div key={cat.id} style={{ marginBottom:90 }}>
              <Reveal>
                <div style={{ display:"flex",alignItems:"center",gap:20,marginBottom:36,paddingBottom:22,borderBottom:`1px solid ${G.border}40` }}>
                  <div style={{ width:52,height:52,borderRadius:"50%",background:`${cat.color}18`,border:`1px solid ${cat.color}45`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,color:cat.color }}>{cat.emoji}</div>
                  <div>
                    <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:32,color:G.text,fontWeight:400 }}>{cat.label}</h2>
                    <p style={{ fontFamily:"'Jost',sans-serif",fontSize:13,color:G.textMute,marginTop:4 }}>{cat.tagline}</p>
                  </div>
                  <div style={{ marginLeft:"auto",padding:"5px 18px",border:`1px solid ${cat.color}45`,color:cat.color,fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.20em",textTransform:"uppercase",flexShrink:0 }}>{cat.services.length} treatments</div>
                </div>
              </Reveal>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:3 }}>
                {cat.services.map((s,i) => (
                  <Reveal key={s.id} delay={i*80} from="bottom">
                    <ServiceCard s={s} onClick={() => { setBooking(b => ({...b,service:s,step:2})); setPage("booking"); }} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Providers ──────────────────────────────────────────────────────────────── */
const providersData = [
  {id:1,name:"Isabelle Laurent",role:"Senior Esthetician",specialty:"Facial & Skin Therapy",avail:true,initials:"IL",color:"#7c5cbf"},
  {id:2,name:"Marcus Chen",role:"Master Massage Therapist",specialty:"Deep Tissue & Gold Therapy",avail:true,initials:"MC",color:"#4db8a8"},
  {id:3,name:"Sophia Reyes",role:"Holistic Practitioner",specialty:"Body Wraps & Hydrotherapy",avail:false,initials:"SR",color:"#c4607a"},
  {id:4,name:"Alexandre Noir",role:"Scalp & Hair Specialist",specialty:"Scalp Rituals & Treatments",avail:true,initials:"AN",color:"#d4a843"},
  {id:5,name:"Mia Sinclair",role:"Wellness Director",specialty:"Bespoke & Signature Journeys",avail:true,initials:"MS",color:"#a97fe0"},
  {id:6,name:"Jin Park",role:"Hydrotherapy Expert",specialty:"Water Therapies & Renewal",avail:false,initials:"JP",color:"#6ba5d8"},
];

const ProviderCard = ({ p, onClick, selected }) => {
  const [hov, setHov] = useState(false);
  const active = selected || hov;
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background:selected?`linear-gradient(135deg,${G.surface},${p.color}22)`:hov?G.surface:G.bgCard,border:`1px solid ${active?p.color+"80":G.border}`,padding:"44px 34px",textAlign:"center",cursor:onClick?"pointer":"default",transition:"all 0.45s cubic-bezier(0.16,1,0.3,1)",transform:active?"translateY(-7px)":"none",boxShadow:active?`0 24px 70px ${p.color}28`:"none",position:"relative" }}>
      {selected && <div style={{ position:"absolute",top:14,right:14,width:26,height:26,borderRadius:"50%",background:`linear-gradient(135deg,${G.gold},${G.goldDark})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:G.black,fontWeight:700 }}>✓</div>}
      <div style={{ position:"relative",width:90,height:90,margin:"0 auto 24px" }}>
        {active && <div style={{ position:"absolute",inset:-4,borderRadius:"50%",border:`2px solid ${p.color}`,animation:"spinSlow 4s linear infinite" }} />}
        <div style={{ width:90,height:90,borderRadius:"50%",background:`linear-gradient(135deg,${p.color}45,${p.color}22)`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Cormorant Garamond',serif",fontSize:24,color:G.text,border:`2px solid ${active?p.color:G.border}`,transition:"all 0.4s",boxShadow:active?`0 0 0 6px ${p.color}22`:"none" }}>{p.initials}</div>
      </div>
      <h3 style={{ fontSize:22,fontWeight:400,color:G.text,marginBottom:6,fontFamily:"'Cormorant Garamond',serif" }}>{p.name}</h3>
      <p style={{ fontSize:10,letterSpacing:"0.24em",textTransform:"uppercase",color:p.color,marginBottom:12,fontWeight:500,fontFamily:"'Jost',sans-serif" }}>{p.role}</p>
      <p style={{ fontSize:13,color:G.textSub,marginBottom:24,lineHeight:1.8,fontFamily:"'Jost',sans-serif" }}>{p.specialty}</p>
      <span style={{ display:"inline-block",padding:"5px 18px",fontSize:9,letterSpacing:"0.22em",textTransform:"uppercase",background:p.avail?`${G.gold}18`:`${G.textMute}18`,color:p.avail?G.goldLight:G.textMute,border:`1px solid ${p.avail?G.gold+"45":G.textMute+"45"}`,fontFamily:"'Jost',sans-serif" }}>
        {p.avail?"Available":"Fully Booked"}
      </span>
    </div>
  );
};

const ProvidersPage = () => (
  <section style={{ padding:"150px 80px 110px",minHeight:"100vh",background:G.bg }}>
    <div style={{ maxWidth:1850,margin:"0 auto" }}>
      <Reveal>
        <div style={{ textAlign:"center",marginBottom:90 }}>
          <span className="section-label">Our Team</span>
          <span className="gold-line" style={{ margin:"20px auto" }} />
          <h1 style={{ fontSize:"clamp(42px,6vw,80px)",fontWeight:300,color:G.text }}>The Practitioners</h1>
          <p style={{ marginTop:20,fontSize:16,color:G.textSub,maxWidth:520,margin:"22px auto 0",lineHeight:2,fontFamily:"'Jost',sans-serif" }}>Each specialist is meticulously selected for their mastery, intuition and devotion to the art of care.</p>
        </div>
      </Reveal>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:3 }}>
        {providersData.map((p,i) => <Reveal key={p.id} delay={i*80}><ProviderCard p={p} /></Reveal>)}
      </div>
    </div>
  </section>
);

/* ─── Calendar ───────────────────────────────────────────────────────────────── */
const CalendarPicker = ({ selectedDate, onSelect }) => {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const year = viewDate.getFullYear(), month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const isDis = d => { if (!d) return true; const dt = new Date(year,month,d); return dt < new Date(today.getFullYear(),today.getMonth(),today.getDate()) || dt.getDay()===0; };
  const isSel = d => selectedDate && d && selectedDate.getFullYear()===year && selectedDate.getMonth()===month && selectedDate.getDate()===d;
  return (
    <div style={{ background:G.bgCard,border:`1px solid ${G.border}`,padding:"28px" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
        <button onClick={() => setViewDate(new Date(year,month-1,1))} style={{ background:"none",border:"none",cursor:"pointer",fontSize:22,color:G.textMute,transition:"color 0.2s" }} onMouseEnter={e=>e.currentTarget.style.color=G.gold} onMouseLeave={e=>e.currentTarget.style.color=G.textMute}>‹</button>
        <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:G.text }}>{viewDate.toLocaleString("default",{month:"long"})} {year}</span>
        <button onClick={() => setViewDate(new Date(year,month+1,1))} style={{ background:"none",border:"none",cursor:"pointer",fontSize:22,color:G.textMute,transition:"color 0.2s" }} onMouseEnter={e=>e.currentTarget.style.color=G.gold} onMouseLeave={e=>e.currentTarget.style.color=G.textMute}>›</button>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",marginBottom:8 }}>
        {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => <div key={d} style={{ textAlign:"center",fontSize:10,letterSpacing:"0.16em",color:G.textMute,padding:"0 0 8px",fontFamily:"'Jost',sans-serif" }}>{d}</div>)}
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3 }}>
        {cells.map((d,i) => (
          <button key={i} disabled={isDis(d)} onClick={() => d && !isDis(d) && onSelect(new Date(year,month,d))}
            style={{ aspectRatio:"1",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontFamily:"'Jost',sans-serif",fontWeight:300,background:isSel(d)?`linear-gradient(135deg,${G.gold},${G.goldDark})`:"transparent",color:!d?"transparent":isDis(d)?G.textMute+"40":isSel(d)?G.black:G.text,border:isSel(d)?"none":"1px solid transparent",cursor:d&&!isDis(d)?"pointer":"default",transition:"all 0.2s",borderRadius:0 }}
            onMouseEnter={e => { if (d&&!isDis(d)&&!isSel(d)) { e.currentTarget.style.background=G.gold+"22"; e.currentTarget.style.borderColor=G.gold+"45"; } }}
            onMouseLeave={e => { if (!isSel(d)) { e.currentTarget.style.background="transparent"; e.currentTarget.style.borderColor="transparent"; } }}
          >{d||""}</button>
        ))}
      </div>
    </div>
  );
};

const TIME_SLOTS = ["09:00","09:30","10:00","10:30","11:00","11:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00"];
const UNAVAIL = ["10:30","13:30","16:00"];

/* ─── Booking ────────────────────────────────────────────────────────────────── */
const ConfirmationSuccess = ({ booking, setBooking }) => (
  <section style={{ padding:"150px 80px",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:G.bg }}>
    <div className="scale-in" style={{ textAlign:"center",maxWidth:600 }}>
      <div style={{ width:100,height:100,borderRadius:"50%",border:`2px solid ${G.gold}`,margin:"0 auto 48px",display:"flex",alignItems:"center",justifyContent:"center",animation:"auraPulse 2s 3",background:`radial-gradient(circle,${G.gold}12,transparent)` }}>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none"><path d="M9 23 L19 33 L35 13" stroke={G.goldLight} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="65" strokeDashoffset="0" style={{ animation:"checkDraw 0.8s ease 0.3s both" }} /></svg>
      </div>
      <span className="section-label">Booking Confirmed</span>
      <span className="gold-line" style={{ margin:"20px auto" }} />
      <h1 style={{ fontSize:"clamp(38px,5vw,62px)",fontWeight:300,color:G.text,marginBottom:20,fontFamily:"'Cormorant Garamond',serif" }}>
        We Look Forward to<br /><em style={{ fontStyle:"italic",color:G.goldLight }}>Welcoming You</em>
      </h1>
      <p style={{ fontSize:15,color:G.textSub,lineHeight:1.9,marginBottom:56,fontFamily:"'Jost',sans-serif" }}>
        Appointment reserved. Confirmation sent to <strong style={{ color:G.text }}>{booking.email}</strong>.
      </p>
      <div style={{ background:G.bgCard,border:`1px solid ${G.border}`,padding:"40px",marginBottom:48,textAlign:"left" }}>
        {[booking.service].filter(Boolean).map(s => (
          <div key={s.name} style={{ display:"flex",justifyContent:"space-between",marginBottom:24,paddingBottom:24,borderBottom:`1px solid ${G.border}` }}>
            <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:G.text }}>{s.name}</span>
            <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:24,color:G.gold }}>{s.price}</span>
          </div>
        ))}
        {[["Practitioner",booking.provider?.name],["Date",booking.date?.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})],["Time",booking.time]].map(([k,v]) => v && (
          <div key={k} style={{ display:"flex",justifyContent:"space-between",marginBottom:14 }}>
            <span style={{ fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:G.textMute,fontFamily:"'Jost',sans-serif" }}>{k}</span>
            <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:G.text }}>{v}</span>
          </div>
        ))}
      </div>
      <button onClick={() => setBooking({step:1})} style={{ background:"none",border:`1px solid ${G.border}`,color:G.textSub,padding:"14px 44px",cursor:"pointer",fontFamily:"'Jost',sans-serif",fontSize:11,letterSpacing:"0.22em",textTransform:"uppercase",transition:"all 0.3s" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor=G.gold; e.currentTarget.style.color=G.goldLight; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.color=G.textSub; }}
      >Book Another Appointment</button>
    </div>
  </section>
);

const BookingPage = ({ booking, setBooking, showToast }) => {
  const step = booking.step || 1;
  const steps = ["Service","Provider","Date & Time","Details","Confirm"];
  const setStep = s => setBooking(b => ({...b,step:s}));
  const canNext = () => {
    if (step===1) return !!booking.service;
    if (step===2) return !!booking.provider;
    if (step===3) return !!booking.date && !!booking.time;
    if (step===4) return booking.name && booking.email && booking.phone;
    return true;
  };
  const handleConfirm = () => {
    setBooking(b => ({...b,confirmed:true}));
    // Build WhatsApp booking notification
    const waMsg = encodeURIComponent(
      `✦ AURUM ATELIER — New Booking\n\n` +
      `Service: ${booking.service?.name} (${booking.service?.price})\n` +
      `Duration: ${booking.service?.dur}\n` +
      `Practitioner: ${booking.provider?.name}\n` +
      `Date: ${booking.date?.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})}\n` +
      `Time: ${booking.time}\n\n` +
      `Guest: ${booking.name}\n` +
      `Email: ${booking.email}\n` +
      `Phone: ${booking.phone}\n` +
      (booking.notes ? `Notes: ${booking.notes}\n` : "") +
      `\n— Booked via aurumatelier.com`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${waMsg}`, "_blank", "noopener,noreferrer");
    showToast("✓ Appointment confirmed! Opening WhatsApp to complete your booking.");
  };
  if (booking.confirmed) return <ConfirmationSuccess booking={booking} setBooking={setBooking} />;

  return (
    <section style={{ padding:"130px 80px 90px",minHeight:"100vh",background:G.bg }}>
      <div style={{ maxWidth:1000,margin:"0 auto" }}>
        <Reveal>
          <div style={{ textAlign:"center",marginBottom:70 }}>
            <span className="section-label">Reserve</span>
            <span className="gold-line" style={{ margin:"20px auto" }} />
            <h1 style={{ fontSize:"clamp(38px,5vw,66px)",fontWeight:300,color:G.text,fontFamily:"'Cormorant Garamond',serif" }}>Book Your Appointment</h1>
          </div>
        </Reveal>
        {/* Step indicators */}
        <div style={{ display:"flex",alignItems:"center",marginBottom:76 }}>
          {steps.map((s,i) => { const n=i+1,done=step>n,active=step===n; return (
            <div key={s} style={{ display:"flex",alignItems:"center",flex:i<steps.length-1?1:"none" }}>
              <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:9 }}>
                <div onClick={() => done && setStep(n)} style={{ width:40,height:40,borderRadius:"50%",background:done?`linear-gradient(135deg,${G.gold},${G.goldDark})`:active?G.violet:G.bgCard,border:`1px solid ${done?G.gold:active?G.violet:G.border}`,display:"flex",alignItems:"center",justifyContent:"center",color:done?G.black:active?G.white:G.textMute,fontSize:done?15:13,fontFamily:"'Jost',sans-serif",cursor:done?"pointer":"default",transition:"all 0.35s",boxShadow:active?`0 0 24px ${G.violet}50`:"none" }}>{done?"✓":n}</div>
                <span style={{ fontSize:10,letterSpacing:"0.14em",textTransform:"uppercase",color:active?G.text:G.textMute,whiteSpace:"nowrap",fontFamily:"'Jost',sans-serif" }}>{s}</span>
              </div>
              {i<steps.length-1 && <div style={{ flex:1,height:1,background:done?`linear-gradient(90deg,${G.gold},${G.goldDark})`:G.border,margin:"0 8px",marginBottom:26,transition:"background 0.6s" }} />}
            </div>
          ); })}
        </div>
        <div className="scale-in" key={step} style={{ animation:"scaleIn 0.45s cubic-bezier(0.16,1,0.3,1) both" }}>
          {step===1 && (
            <div>
              <h2 style={{ fontSize:30,fontWeight:300,color:G.text,textAlign:"center",marginBottom:12,fontFamily:"'Cormorant Garamond',serif" }}>Choose Your Treatment</h2>
              <p style={{ textAlign:"center",color:G.textSub,fontSize:14,marginBottom:50,fontFamily:"'Jost',sans-serif" }}>Browse all 28 services across 8 categories</p>
              {CATS.map(cat => (
                <div key={cat.id} style={{ marginBottom:50 }}>
                  <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:20,paddingBottom:14,borderBottom:`1px solid ${G.border}40` }}>
                    <span style={{ fontSize:18,color:cat.color }}>{cat.emoji}</span>
                    <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:G.text }}>{cat.label}</span>
                    <span style={{ fontSize:11,color:cat.color,fontFamily:"'Jost',sans-serif",marginLeft:8,letterSpacing:"0.12em" }}>{cat.services.length} options</span>
                  </div>
                  <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:3 }}>
                    {cat.services.map(s => <ServiceCard key={s.id} s={s} minimal onClick={() => setBooking(b => ({...b,service:s}))} selected={booking.service?.id===s.id} />)}
                  </div>
                </div>
              ))}
            </div>
          )}
          {step===2 && (
            <div>
              <h2 style={{ fontSize:30,fontWeight:300,color:G.text,textAlign:"center",marginBottom:12,fontFamily:"'Cormorant Garamond',serif" }}>Select Your Practitioner</h2>
              <p style={{ textAlign:"center",color:G.textSub,fontSize:14,marginBottom:44,fontFamily:"'Jost',sans-serif" }}>Each specialist is a master of their craft</p>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:3 }}>
                {providersData.filter(p => p.avail).map(p => <ProviderCard key={p.id} p={p} selected={booking.provider?.id===p.id} onClick={() => setBooking(b => ({...b,provider:p}))} />)}
              </div>
            </div>
          )}
          {step===3 && (
            <div>
              <h2 style={{ fontSize:30,fontWeight:300,color:G.text,textAlign:"center",marginBottom:12,fontFamily:"'Cormorant Garamond',serif" }}>Select Date & Time</h2>
              <p style={{ textAlign:"center",color:G.textSub,fontSize:14,marginBottom:44,fontFamily:"'Jost',sans-serif" }}>Choose a moment that is yours</p>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:32 }}>
                <CalendarPicker selectedDate={booking.date} onSelect={d => setBooking(b => ({...b,date:d}))} />
                <div>
                  <p style={{ fontSize:10,letterSpacing:"0.24em",textTransform:"uppercase",color:G.gold,marginBottom:22,fontWeight:500,fontFamily:"'Jost',sans-serif" }}>Available Times</p>
                  {booking.date ? (
                    <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8 }}>
                      {TIME_SLOTS.map(t => { const busy=UNAVAIL.includes(t),sel=booking.time===t; return (
                        <button key={t} disabled={busy} onClick={() => !busy && setBooking(b => ({...b,time:t}))}
                          style={{ padding:"12px 6px",fontSize:12,fontFamily:"'Jost',sans-serif",background:sel?`linear-gradient(135deg,${G.gold},${G.goldDark})`:G.bgCard,border:`1px solid ${sel?G.gold:busy?G.border+"40":G.border}`,color:sel?G.black:busy?G.textMute+"60":G.text,cursor:busy?"not-allowed":"pointer",transition:"all 0.2s",textDecoration:busy?"line-through":"none" }}
                          onMouseEnter={e => { if (!busy&&!sel) { e.currentTarget.style.borderColor=G.gold; e.currentTarget.style.background=G.gold+"18"; } }}
                          onMouseLeave={e => { if (!sel) { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.background=G.bgCard; } }}
                        >{t}</button>
                      ); })}
                    </div>
                  ) : <div style={{ padding:"50px 24px",textAlign:"center",border:`1px dashed ${G.border}`,color:G.textMute,fontSize:14,fontFamily:"'Jost',sans-serif" }}>Select a date first</div>}
                </div>
              </div>
            </div>
          )}
          {step===4 && (
            <div style={{ maxWidth:580,margin:"0 auto" }}>
              <h2 style={{ fontSize:30,fontWeight:300,color:G.text,textAlign:"center",marginBottom:12,fontFamily:"'Cormorant Garamond',serif" }}>Your Details</h2>
              <p style={{ textAlign:"center",color:G.textSub,fontSize:14,marginBottom:52,fontFamily:"'Jost',sans-serif" }}>So we can personalise your experience</p>
              {[["Full Name","name","text","e.g. Isabella Moore"],["Email Address","email","email","your@email.com"],["Phone Number","phone","tel","+1 (555) 000-0000"],["Special Requests","notes","text","Preferences, allergies..."]].map(([label,field,type,ph]) => (
                <div key={field} style={{ marginBottom:28 }}>
                  <label style={{ display:"block",fontSize:10,letterSpacing:"0.24em",textTransform:"uppercase",color:G.textMute,marginBottom:10,fontFamily:"'Jost',sans-serif" }}>{label}</label>
                  <input type={type} placeholder={ph} value={booking[field]||""} onChange={e => setBooking(b => ({...b,[field]:e.target.value}))} style={{ width:"100%",padding:"15px 20px",border:`1px solid ${G.border}`,background:G.bgCard,color:G.text,fontSize:14,fontFamily:"'Jost',sans-serif",fontWeight:300,outline:"none",transition:"border 0.25s,box-shadow 0.25s" }}
                    onFocus={e => { e.currentTarget.style.borderColor=G.violetLight; e.currentTarget.style.boxShadow=`0 0 0 3px ${G.violet}22`; }}
                    onBlur={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.boxShadow="none"; }}
                  />
                </div>
              ))}
            </div>
          )}
          {step===5 && (
            <div style={{ maxWidth:600,margin:"0 auto" }}>
              <h2 style={{ fontSize:30,fontWeight:300,color:G.text,textAlign:"center",marginBottom:48,fontFamily:"'Cormorant Garamond',serif" }}>Review & Confirm</h2>
              <div style={{ background:G.bgCard,border:`1px solid ${G.border}`,padding:"44px" }}>
                <div style={{ borderBottom:`1px solid ${G.border}`,paddingBottom:24,marginBottom:24 }}>
                  <div style={{ fontSize:10,letterSpacing:"0.24em",textTransform:"uppercase",color:G.gold,marginBottom:18,fontWeight:500,fontFamily:"'Jost',sans-serif" }}>Your Appointment</div>
                  {[["Service",booking.service?.name,booking.service?.price],["Duration",booking.service?.dur],["Practitioner",booking.provider?.name],["Date",booking.date?.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})],["Time",booking.time]].map(([k,v,ex]) => v && (
                    <div key={k} style={{ display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:16 }}>
                      <span style={{ fontSize:11,letterSpacing:"0.14em",textTransform:"uppercase",color:G.textMute,fontFamily:"'Jost',sans-serif" }}>{k}</span>
                      <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:G.text }}>{v}{ex && <span style={{ color:G.goldLight }}> {ex}</span>}</span>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize:10,letterSpacing:"0.24em",textTransform:"uppercase",color:G.gold,marginBottom:18,fontWeight:500,fontFamily:"'Jost',sans-serif" }}>Guest Details</div>
                {[["Name",booking.name],["Email",booking.email],["Phone",booking.phone]].map(([k,v]) => v && (
                  <div key={k} style={{ display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:16 }}>
                    <span style={{ fontSize:11,letterSpacing:"0.14em",textTransform:"uppercase",color:G.textMute,fontFamily:"'Jost',sans-serif" }}>{k}</span>
                    <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:G.text }}>{v}</span>
                  </div>
                ))}
              </div>
              <button onClick={handleConfirm} style={{ width:"100%",marginTop:28,padding:"20px",background:`linear-gradient(135deg,${G.gold},${G.goldDark})`,border:"none",color:G.black,cursor:"pointer",fontFamily:"'Jost',sans-serif",fontSize:12,letterSpacing:"0.26em",textTransform:"uppercase",fontWeight:600,animation:"auraPulse 2s infinite",boxShadow:`0 10px 50px ${G.gold}45`,transition:"all 0.35s" }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 18px 70px ${G.gold}65`; }}
                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow=`0 10px 50px ${G.gold}45`; }}
              >Confirm My Appointment</button>
            </div>
          )}
        </div>
        {step < 5 && (
          <div style={{ display:"flex",justifyContent:"space-between",marginTop:70 }}>
            {step > 1 ? <button onClick={() => setStep(step-1)} style={{ background:"none",border:`1px solid ${G.border}`,color:G.textSub,padding:"13px 40px",cursor:"pointer",fontFamily:"'Jost',sans-serif",fontSize:11,letterSpacing:"0.22em",textTransform:"uppercase",transition:"all 0.28s" }} onMouseEnter={e => { e.currentTarget.style.borderColor=G.gold; e.currentTarget.style.color=G.goldLight; }} onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.color=G.textSub; }}>← Back</button> : <div />}
            <button disabled={!canNext()} onClick={() => setStep(step+1)} style={{ background:canNext()?`linear-gradient(135deg,${G.gold},${G.goldDark})`:G.bgCard,border:"none",color:canNext()?G.black:G.textMute,padding:"15px 58px",cursor:canNext()?"pointer":"not-allowed",fontFamily:"'Jost',sans-serif",fontSize:11,letterSpacing:"0.22em",textTransform:"uppercase",fontWeight:canNext()?600:300,boxShadow:canNext()?`0 6px 34px ${G.gold}32`:"none",transition:"all 0.35s" }}
              onMouseEnter={e => { if (canNext()) { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow=`0 12px 50px ${G.gold}55`; } }}
              onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow=canNext()?`0 6px 34px ${G.gold}32`:"none"; }}
            >Continue →</button>
          </div>
        )}
      </div>
    </section>
  );
};

/* ─── Contact Page with Google Maps ─────────────────────────────────────────── */
const ContactPage = ({ showToast }) => {
  const [form, setForm] = useState({name:"",email:"",phone:"",subject:"",message:""});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focus, setFocus] = useState(null);
  const [hovCard, setHovCard] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 80); return () => clearTimeout(t); }, []);

  const handleSend = () => {
    if (!form.name||!form.email||!form.message) return;
    setSending(true);
    // Open WhatsApp with prefilled message
    const waUrl = buildWAUrl(form);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setForm({name:"",email:"",phone:"",subject:"",message:""});
      showToast("✓ Opening WhatsApp — your message is ready to send!");
      setTimeout(() => setSent(false), 6000);
    }, 900);
  };

  const IS = f => ({ width:"100%",padding:"16px 20px",border:`1px solid ${focus===f?G.violetLight:G.border}`,background:focus===f?G.surface:G.bg,color:G.text,fontSize:14,fontFamily:"'Jost',sans-serif",fontWeight:300,outline:"none",transition:"all 0.3s",boxShadow:focus===f?`0 0 0 3px ${G.violet}22,0 4px 24px ${G.violet}12`:"none" });

  const cards = [
    {icon:"📍",label:"Visit Us",l1:"14 Rue de la Paix",l2:"Paris 75001, France",color:G.gold},
    {icon:"🕐",label:"Hours",l1:"Mon–Sat: 9:00–20:00",l2:"Sunday: 10:00–18:00",color:G.violetLight},
    {icon:"📞",label:"Telephone",l1:"8147416275",l2:"Direct line",color:G.teal},
    {icon:"✉️",label:"Email",l1:"reserve@aurumatelier.com",l2:"Reply within 24 h",color:G.rose},
  ];

  return (
    <section style={{ minHeight:"100vh",background:G.bg,position:"relative",overflow:"hidden",paddingBottom:0 }}>
      {/* BG orbs */}
      {[["-5%","3%",520,G.violet,"spinSlow 45s"],["-9%","6%",320,G.gold,"spinSlow 28s linear infinite reverse"],["auto","4%",380,G.violet,"orbDrift 22s"]].map(([b,r,w,c,a],i) => (
        <div key={i} style={{ position:"absolute",top:i===2?undefined:"6%",bottom:i===2?"8%":undefined,right:r,width:w,height:w,borderRadius:"50%",border:i<2?`1px solid ${c}15`:undefined,background:i===2?`radial-gradient(circle,${c}08,transparent 70%)`:undefined,animation:`${a} infinite`,pointerEvents:"none" }} />
      ))}

      {/* Contact hero with image */}
      <div style={{ position:"relative",minHeight:420,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden" }}>
        <div style={{ position:"absolute",inset:0 }}>
          <img src={IMG.contact} alt="contact" style={{ width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 30%",filter:"brightness(0.22)",transform:vis?"scale(1)":"scale(1.1)",transition:"transform 2.2s ease" }} />
          <div style={{ position:"absolute",inset:0,background:`linear-gradient(180deg,${G.bg}20 0%,${G.bg}90 60%,${G.bg} 100%)` }} />
          <div style={{ position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 100%,${G.violet}22 0%,transparent 60%)` }} />
        </div>
        <div style={{ position:"relative",textAlign:"center",padding:"160px 80px 80px",animation:vis?"contactIn 1s cubic-bezier(0.16,1,0.3,1) both":"none" }}>
          <span className="section-label">We'd Love to Hear from You</span>
          <span className="gold-line" style={{ margin:"22px auto" }} />
          <h1 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(52px,8vw,96px)",fontWeight:300,color:G.text,lineHeight:0.95,marginBottom:24 }}>
            Get in <em style={{ fontStyle:"italic",color:G.goldLight }}>Touch</em>
          </h1>
          <p style={{ fontFamily:"'Jost',sans-serif",fontSize:16,color:G.textSub,maxWidth:520,margin:"0 auto",lineHeight:1.9,fontWeight:300 }}>
            Every extraordinary experience begins with a conversation. Reach out and let us craft yours.
          </p>
        </div>
      </div>

      <div style={{ maxWidth:1300,margin:"0 auto",padding:"0 80px" }}>
        {/* Info cards */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:3,marginTop:-44,position:"relative",zIndex:10 }}>
          {cards.map((card,i) => (
            <Reveal key={card.label} delay={i*80}>
              <div onMouseEnter={() => setHovCard(i)} onMouseLeave={() => setHovCard(null)}
                style={{ background:hovCard===i?`linear-gradient(135deg,${G.surface},${card.color}18)`:G.bgCard,border:`1px solid ${hovCard===i?card.color+"60":G.border}`,padding:"32px 26px",transition:"all 0.45s cubic-bezier(0.16,1,0.3,1)",transform:hovCard===i?"translateY(-8px)":"none",boxShadow:hovCard===i?`0 20px 60px ${card.color}22`:"none",position:"relative",overflow:"hidden" }}>
                <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${card.color},transparent)`,opacity:hovCard===i?1:0,transition:"opacity 0.4s" }} />
                <div style={{ width:46,height:46,borderRadius:"50%",background:`${card.color}18`,border:`1px solid ${card.color}40`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,marginBottom:16,transition:"transform 0.4s,box-shadow 0.4s",transform:hovCard===i?"scale(1.12) rotate(12deg)":"none",boxShadow:hovCard===i?`0 0 22px ${card.color}40`:"none" }}>{card.icon}</div>
                <div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.26em",textTransform:"uppercase",color:card.color,fontWeight:600,marginBottom:10 }}>{card.label}</div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:17,color:G.text,lineHeight:1.6 }}>{card.l1}</div>
                <div style={{ fontFamily:"'Jost',sans-serif",fontSize:12,color:G.textMute,marginTop:4 }}>{card.l2}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Brand + Form */}
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1.6fr",gap:3,marginTop:3 }}>
          {/* Brand left */}
          <Reveal from="left">
            <div style={{ background:G.bgCard,border:`1px solid ${G.border}`,padding:"60px 52px",position:"relative",overflow:"hidden",height:"100%" }}>
              <div style={{ position:"absolute",bottom:0,left:0,width:240,height:240,background:`radial-gradient(circle,${G.gold}08,transparent 70%)`,pointerEvents:"none" }} />
              <div style={{ position:"absolute",top:0,right:0,width:180,height:180,background:`radial-gradient(circle,${G.violet}08,transparent 70%)`,pointerEvents:"none" }} />
              <div style={{ marginBottom:40 }}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:36,letterSpacing:"0.18em",color:G.text,fontWeight:400,marginBottom:4 }}>AURUM</div>
                <div style={{ fontFamily:"'Jost',sans-serif",fontSize:9,letterSpacing:"0.40em",color:G.gold,textTransform:"uppercase" }}>Atelier & Spa</div>
                <div style={{ width:40,height:1,background:`linear-gradient(90deg,${G.gold},transparent)`,marginTop:14 }} />
              </div>
              <p style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:19,color:G.textSub,lineHeight:1.85,marginBottom:36,fontStyle:"italic",fontWeight:300 }}>
                "A sanctuary for those who believe exceptional care is not a luxury — it is a necessity."
              </p>
              <p style={{ fontFamily:"'Jost',sans-serif",fontSize:14,color:G.textMute,lineHeight:1.9,marginBottom:44 }}>
                Located in the heart of Paris, Aurum Atelier offers 28 bespoke wellness treatments. Our team is here to craft your perfect experience.
              </p>
              {[{l:"Book an Appointment",i:"◈",c:G.gold},{l:"8147416275",i:"◎",c:G.teal},{l:"reserve@aurumatelier.com",i:"◇",c:G.violetLight}].map((x,i) => (
                <div key={i} style={{ display:"flex",alignItems:"center",gap:14,marginBottom:16 }}>
                  <span style={{ fontSize:14,color:x.c }}>{x.i}</span>
                  <span style={{ fontFamily:"'Jost',sans-serif",fontSize:14,color:G.textSub }}>{x.l}</span>
                </div>
              ))}
              <div style={{ marginTop:36 }}>
                <div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.26em",textTransform:"uppercase",color:G.textMute,marginBottom:16 }}>Follow Our Journey</div>
                <div style={{ display:"flex",gap:10 }}>
                  {[{l:"Ig",c:G.rose},{l:"Fb",c:G.violet},{l:"Tw",c:G.teal},{l:"Pt",c:G.gold}].map((s,i) => (
                    <div key={i} style={{ width:40,height:40,border:`1px solid ${G.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Jost',sans-serif",fontSize:12,color:G.textMute,cursor:"pointer",transition:"all 0.3s",fontWeight:500 }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor=s.c; e.currentTarget.style.color=s.c; e.currentTarget.style.background=`${s.c}14`; e.currentTarget.style.boxShadow=`0 4px 20px ${s.c}30`; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.color=G.textMute; e.currentTarget.style.background="transparent"; e.currentTarget.style.boxShadow="none"; }}
                    >{s.l}</div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact form right */}
          <Reveal from="right">
            <div style={{ background:G.bgCard,border:`1px solid ${G.border}`,padding:"60px 56px",position:"relative",overflow:"hidden",height:"100%" }}>
              <div style={{ position:"absolute",top:0,right:0,width:200,height:200,background:`linear-gradient(225deg,${G.violet}12,transparent)`,pointerEvents:"none" }} />
              <div style={{ marginBottom:44 }}>
                <span style={{ fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.30em",textTransform:"uppercase",color:G.gold,fontWeight:500 }}>Send a Message</span>
                <div style={{ width:40,height:1,background:`linear-gradient(90deg,${G.gold},transparent)`,marginTop:12,marginBottom:14 }} />
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:38,fontWeight:300,color:G.text,lineHeight:1.1 }}>
                  Let's Start a<br /><em style={{ fontStyle:"italic",color:G.goldLight }}>Conversation</em>
                </h3>
                <p style={{ fontFamily:"'Jost',sans-serif",fontSize:14,color:G.textSub,lineHeight:1.9,marginTop:12 }}>Fill in the form and your message will open pre-filled in WhatsApp for an instant reply.</p>
                {/* WhatsApp badge */}
                <div style={{ display:"inline-flex",alignItems:"center",gap:8,marginTop:14,background:"#25D36618",border:"1px solid #25D36650",padding:"6px 14px" }}>
                  <svg viewBox="0 0 32 32" width="16" height="16" fill="#25D366"><path d="M16 2C8.268 2 2 8.268 2 16c0 2.52.69 4.878 1.89 6.9L2 30l7.36-1.86A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm6.36 19.38c-.35-.17-2.06-1.01-2.38-1.13-.32-.11-.55-.17-.78.18s-.9 1.13-1.1 1.36c-.2.22-.4.25-.74.08-.35-.17-1.47-.54-2.8-1.72-1.03-.92-1.73-2.06-1.93-2.41-.2-.35-.02-.54.15-.71.15-.15.35-.4.52-.6.17-.2.22-.34.33-.57.11-.22.06-.42-.03-.6-.08-.17-.78-1.88-1.07-2.57-.28-.67-.57-.58-.78-.59-.2-.01-.42-.01-.65-.01-.22 0-.58.08-.88.42-.3.34-1.16 1.13-1.16 2.76s1.19 3.2 1.35 3.42c.17.22 2.34 3.57 5.67 5.01.79.34 1.41.54 1.89.69.8.25 1.52.22 2.09.13.64-.1 1.96-.8 2.24-1.57.28-.77.28-1.43.2-1.57-.08-.14-.3-.22-.65-.39z"/></svg>
                  <span style={{ fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.16em",color:"#25D366",fontWeight:500 }}>Connects via WhatsApp</span>
                </div>
              </div>
              {sent && (
                <div style={{ padding:"24px 28px",marginBottom:32,background:"linear-gradient(135deg,#25D36618,#128C7E12)",border:"1px solid #25D36660",display:"flex",alignItems:"center",gap:16,animation:"scaleIn 0.5s ease both" }}>
                  <div style={{ width:48,height:48,borderRadius:"50%",background:"linear-gradient(135deg,#25D36640,#128C7E40)",border:"1px solid #25D36670",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                    <svg viewBox="0 0 32 32" width="24" height="24" fill="#25D366"><path d="M16 2C8.268 2 2 8.268 2 16c0 2.52.69 4.878 1.89 6.9L2 30l7.36-1.86A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm6.36 19.38c-.35-.17-2.06-1.01-2.38-1.13-.32-.11-.55-.17-.78.18s-.9 1.13-1.1 1.36c-.2.22-.4.25-.74.08-.35-.17-1.47-.54-2.8-1.72-1.03-.92-1.73-2.06-1.93-2.41-.2-.35-.02-.54.15-.71.15-.15.35-.4.52-.6.17-.2.22-.34.33-.57.11-.22.06-.42-.03-.6-.08-.17-.78-1.88-1.07-2.57-.28-.67-.57-.58-.78-.59-.2-.01-.42-.01-.65-.01-.22 0-.58.08-.88.42-.3.34-1.16 1.13-1.16 2.76s1.19 3.2 1.35 3.42c.17.22 2.34 3.57 5.67 5.01.79.34 1.41.54 1.89.69.8.25 1.52.22 2.09.13.64-.1 1.96-.8 2.24-1.57.28-.77.28-1.43.2-1.57-.08-.14-.3-.22-.65-.39z"/></svg>
                  </div>
                  <div>
                    <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:G.text }}>WhatsApp Opening…</div>
                    <div style={{ fontFamily:"'Jost',sans-serif",fontSize:13,color:G.textSub }}>Your message is pre-filled and ready to send.</div>
                  </div>
                </div>
              )}
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20 }}>
                {[["Full Name","name","text","e.g. Isabelle Laurent"],["Email","email","email","your@email.com"]].map(([lbl,f,t,ph]) => (
                  <div key={f}>
                    <label style={{ display:"block",fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.26em",textTransform:"uppercase",color:focus===f?G.violetLight:G.textMute,marginBottom:9,transition:"color 0.3s",fontWeight:500 }}>{lbl}</label>
                    <input type={t} className="contact-input" value={form[f]} placeholder={ph} onChange={e=>setForm(x=>({...x,[f]:e.target.value}))} onFocus={()=>setFocus(f)} onBlur={()=>setFocus(null)} style={IS(f)} />
                  </div>
                ))}
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20 }}>
                {[["Phone","phone","tel","+33 1 00 00 00 00"],["Subject","subject","text","How can we help?"]].map(([lbl,f,t,ph]) => (
                  <div key={f}>
                    <label style={{ display:"block",fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.26em",textTransform:"uppercase",color:focus===f?G.violetLight:G.textMute,marginBottom:9,transition:"color 0.3s",fontWeight:500 }}>{lbl}</label>
                    <input type={t} className="contact-input" value={form[f]} placeholder={ph} onChange={e=>setForm(x=>({...x,[f]:e.target.value}))} onFocus={()=>setFocus(f)} onBlur={()=>setFocus(null)} style={IS(f)} />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom:34 }}>
                <label style={{ display:"block",fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.26em",textTransform:"uppercase",color:focus==="message"?G.violetLight:G.textMute,marginBottom:9,transition:"color 0.3s",fontWeight:500 }}>Your Message</label>
                <textarea rows={5} className="contact-input" value={form.message} placeholder="Tell us about your desired experience, preferences, or any questions..." onChange={e=>setForm(x=>({...x,message:e.target.value}))} onFocus={()=>setFocus("message")} onBlur={()=>setFocus(null)} style={{...IS("message"),resize:"none",lineHeight:1.7}} />
              </div>
              <button onClick={handleSend} disabled={sending||!form.name||!form.email||!form.message}
                style={{ width:"100%",padding:"20px",background:sending?"linear-gradient(135deg,#128C7E,#25D366)":(!form.name||!form.email||!form.message)?G.surface:"linear-gradient(135deg,#25D366,#128C7E)",border:`1px solid ${(!form.name||!form.email||!form.message)?G.border:"transparent"}`,color:sending?G.white:(!form.name||!form.email||!form.message)?G.textMute:G.white,cursor:sending||(!form.name||!form.email||!form.message)?"not-allowed":"pointer",fontFamily:"'Jost',sans-serif",fontSize:11,letterSpacing:"0.28em",textTransform:"uppercase",fontWeight:600,boxShadow:(sending||!form.name||!form.email||!form.message)?"none":"0 10px 50px #25D36650",display:"flex",alignItems:"center",justifyContent:"center",gap:14,transition:"all 0.4s" }}
                onMouseEnter={e => { if (!sending&&form.name&&form.email&&form.message) { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 18px 70px #25D36670"; } }}
                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow=(form.name&&form.email&&form.message)?"0 10px 50px #25D36650":"none"; }}
              >
                {sending ? (
                  <><span style={{ width:18,height:18,border:`2px solid ${G.white}35`,borderTopColor:G.white,borderRadius:"50%",animation:"spinSlow 0.8s linear infinite",display:"inline-block" }} />Opening WhatsApp…</>
                ) : (
                  <><svg viewBox="0 0 32 32" width="18" height="18" fill="white" style={{ flexShrink:0 }}><path d="M16 2C8.268 2 2 8.268 2 16c0 2.52.69 4.878 1.89 6.9L2 30l7.36-1.86A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm6.36 19.38c-.35-.17-2.06-1.01-2.38-1.13-.32-.11-.55-.17-.78.18s-.9 1.13-1.1 1.36c-.2.22-.4.25-.74.08-.35-.17-1.47-.54-2.8-1.72-1.03-.92-1.73-2.06-1.93-2.41-.2-.35-.02-.54.15-.71.15-.15.35-.4.52-.6.17-.2.22-.34.33-.57.11-.22.06-.42-.03-.6-.08-.17-.78-1.88-1.07-2.57-.28-.67-.57-.58-.78-.59-.2-.01-.42-.01-.65-.01-.22 0-.58.08-.88.42-.3.34-1.16 1.13-1.16 2.76s1.19 3.2 1.35 3.42c.17.22 2.34 3.57 5.67 5.01.79.34 1.41.54 1.89.69.8.25 1.52.22 2.09.13.64-.1 1.96-.8 2.24-1.57.28-.77.28-1.43.2-1.57-.08-.14-.3-.22-.65-.39z"/></svg>Send via WhatsApp</>
                )}
              </button>
              <p style={{ marginTop:18,fontFamily:"'Jost',sans-serif",fontSize:12,color:G.textMute,textAlign:"center",lineHeight:1.8 }}>We never share your information.</p>
            </div>
          </Reveal>
        </div>

        {/* ── GOOGLE MAPS EMBED — real Paris location ── */}
        <div style={{ marginTop:3,position:"relative",overflow:"hidden",border:`1px solid ${G.border}` }}>
          {/* Top overlay bar */}
          <div style={{ position:"absolute",top:0,left:0,right:0,zIndex:10,background:`linear-gradient(180deg,${G.bgDeep}f0,${G.bgDeep}80,transparent)`,padding:"20px 32px 40px",pointerEvents:"none" }}>
            <div style={{ display:"flex",alignItems:"center",gap:16,flexWrap:"wrap" }}>
              <div style={{ width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${G.gold},${G.goldDark})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,boxShadow:`0 4px 20px ${G.gold}55`,animation:"pinBounce 2.5s ease-in-out infinite" }}>📍</div>
              <div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:G.text,fontWeight:400 }}>14 Rue de la Paix, Paris</div>
                <div style={{ fontFamily:"'Jost',sans-serif",fontSize:11,color:G.textMute,marginTop:2,letterSpacing:"0.06em" }}>1st Arrondissement · Near Place Vendôme & Opéra</div>
              </div>
              <div style={{ marginLeft:"auto",display:"flex",gap:24 }}>
                {[{i:"🚇",t:"Opéra · 3 min"},{i:"🚗",t:"Parking nearby"},{i:"✈️",t:"CDG · 35 min"}].map((x,i) => (
                  <div key={i} style={{ display:"flex",alignItems:"center",gap:7,fontFamily:"'Jost',sans-serif",fontSize:11,color:G.textSub }}>
                    <span>{x.i}</span><span>{x.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Real Google Maps iframe */}
          <iframe
            className="map-frame"
            title="Aurum Atelier — 14 Rue de la Paix, Paris"
            width="100%" height="500"
            style={{ display:"block",border:"none" }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2285703892886!2d2.3299671!3d48.8701699!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e38e5f72a33%3A0xc9d8df53a4e5eb8c!2s14%20Rue%20de%20la%20Paix%2C%2075002%20Paris%2C%20France!5e0!3m2!1sen!2sus!4v1699900000000!5m2!1sen!2sus"
          />

          {/* Bottom overlay */}
          <div style={{ position:"absolute",bottom:0,left:0,right:0,background:`linear-gradient(0deg,${G.bgDeep}f0,transparent)`,padding:"30px 32px 22px",pointerEvents:"none" }}>
            <div style={{ display:"flex",gap:40,flexWrap:"wrap" }}>
              {[{i:"📅",k:"Mon–Sat",v:"9:00 – 20:00"},{i:"📅",k:"Sunday",v:"10:00 – 18:00"},{i:"📞",k:"Direct",v:"8147416275"},{i:"✉️",k:"Email",v:"reserve@aurumatelier.com"}].map((x,i) => (
                <div key={i} style={{ display:"flex",gap:10,alignItems:"center" }}>
                  <span style={{ fontSize:15 }}>{x.i}</span>
                  <div>
                    <div style={{ fontFamily:"'Jost',sans-serif",fontSize:9,letterSpacing:"0.22em",textTransform:"uppercase",color:G.textMute }}>{x.k}</div>
                    <div style={{ fontFamily:"'Jost',sans-serif",fontSize:13,color:G.text,marginTop:2 }}>{x.v}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── Footer ─────────────────────────────────────────────────────────────────── */
const Footer = ({ setPage }) => (
  <footer style={{ background:G.bgDeep,color:G.text,padding:"90px 80px 50px",borderTop:`1px solid ${G.border}50` }}>
    <div style={{ maxWidth:1850,margin:"0 auto" }}>
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr 1.2fr 1fr",gap:60,marginBottom:70 }}>
        <div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:30,letterSpacing:"0.16em",marginBottom:6,color:G.text,fontWeight:400 }}>AURUM</div>
          <div style={{ fontFamily:"'Jost',sans-serif",fontSize:9,letterSpacing:"0.40em",color:G.gold,marginBottom:24,textTransform:"uppercase" }}>Atelier & Spa</div>
          <p style={{ fontFamily:"'Jost',sans-serif",fontSize:13,color:G.textMute,lineHeight:2,maxWidth:280,fontWeight:300 }}>A sanctuary of luxury and wellness in the heart of Paris. Where the exceptional becomes routine.</p>
          <div style={{ marginTop:28,display:"flex",gap:10 }}>
            {["◈","◇","◉"].map((ic,i) => (
              <div key={i} style={{ width:36,height:36,border:`1px solid ${G.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:G.textMute,cursor:"pointer",transition:"all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=G.gold; e.currentTarget.style.color=G.goldLight; e.currentTarget.style.boxShadow=`0 4px 16px ${G.gold}30`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=G.border; e.currentTarget.style.color=G.textMute; e.currentTarget.style.boxShadow="none"; }}
              >{ic}</div>
            ))}
          </div>
        </div>
        {[
          ["Navigate",[["Home","home"],["Services","services"],["Providers","providers"],["Contact","contact"],["Booking","booking"]]],
          ["All Categories",[...CATS.map(c=>[c.label])]],
          ["Visit Us",[["14 Rue de la Paix"],["Paris, France"],["Mon–Sat: 9–20:00"],["Sun: 10–18:00"],["8147416275"],["reserve@aurumatelier.com"]]],
        ].map(([title,items]) => (
          <div key={title}>
            <div style={{ fontFamily:"'Jost',sans-serif",fontSize:10,letterSpacing:"0.28em",textTransform:"uppercase",color:G.gold,marginBottom:28,fontWeight:500 }}>{title}</div>
            {items.map(([label,key]) => (
              <div key={label} style={{ marginBottom:12 }}>
                {key ? (
                  <button onClick={() => setPage(key)} style={{ background:"none",border:"none",color:G.textMute,fontSize:13,cursor:"pointer",transition:"color 0.25s",fontFamily:"'Jost',sans-serif",letterSpacing:"0.04em",fontWeight:300 }}
                    onMouseEnter={e => e.currentTarget.style.color=G.goldLight}
                    onMouseLeave={e => e.currentTarget.style.color=G.textMute}
                  >{label}</button>
                ) : <span style={{ color:G.textMute,fontSize:13,fontFamily:"'Jost',sans-serif",fontWeight:300 }}>{label}</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop:`1px solid ${G.border}50`,paddingTop:36,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
        <span style={{ fontFamily:"'Jost',sans-serif",fontSize:12,color:G.textMute,letterSpacing:"0.1em",fontWeight:300 }}>© 2025 Aurum Atelier & Spa. All rights reserved.</span>
        <span style={{ fontSize:24,background:`linear-gradient(135deg,${G.gold},${G.violetLight})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>✦</span>
      </div>
    </div>
  </footer>
);

/* ─── App ────────────────────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("home");
  const [booking, setBooking] = useState({step:1});
  const [toast, setToast] = useState(null);
  const showToast = msg => setToast(msg);

  // For non-home pages, scroll to top normally.
  // For home, the snap-container handles its own scroll.
  useEffect(() => {
    if (page !== "home") {
      window.scrollTo({top:0,behavior:"smooth"});
    }
  }, [page]);

  const navigateTo = p => {
    if (p==="booking" && booking.confirmed) setBooking({step:1});
    setPage(p);
  };

  return (
    <>
      <GlobalStyle />
      <ScrollProgress />
      <Navbar page={page} setPage={navigateTo} />
      <main className="fade-in">
        {page==="home"      && <HomePage     setPage={navigateTo} setBooking={setBooking} />}
        {page==="services"  && <ServicesPage  setPage={navigateTo} setBooking={setBooking} />}
        {page==="providers" && <ProvidersPage />}
        {page==="booking"   && <BookingPage   booking={booking} setBooking={setBooking} showToast={showToast} />}
        {page==="contact"   && <ContactPage   showToast={showToast} />}
      </main>
      {page !== "home" && <Footer setPage={navigateTo} />}
      {page === "home" && (
        <div style={{ background:G.bgDeep }}>
          <Footer setPage={navigateTo} />
        </div>
      )}
      <ScrollTop />
      <WhatsAppFAB />
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
    </>
  );
}