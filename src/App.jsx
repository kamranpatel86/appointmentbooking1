import { useState, useEffect, useCallback } from "react";

// ─── Dummy Data ───────────────────────────────────────────────────────────────
const SERVICES = [
  { id: 1, name: "General Consultation", duration: "30 mins", price: "$50", description: "A comprehensive one-on-one session to address your general health queries and concerns.", icon: "🩺", color: "from-blue-500 to-blue-600" },
  { id: 2, name: "Deep Tissue Massage", duration: "60 mins", price: "$90", description: "Targeted muscle relief with firm pressure techniques to release chronic tension.", icon: "💆", color: "from-purple-500 to-purple-600" },
  { id: 3, name: "Dental Checkup", duration: "45 mins", price: "$75", description: "Thorough oral examination, cleaning, and X-rays for a healthy smile.", icon: "🦷", color: "from-teal-500 to-teal-600" },
  { id: 4, name: "Skin Care Therapy", duration: "50 mins", price: "$85", description: "Personalized facial treatment using premium products tailored to your skin type.", icon: "✨", color: "from-pink-500 to-pink-600" },
  { id: 5, name: "Nutritional Counseling", duration: "40 mins", price: "$65", description: "Expert dietary advice and a personalized meal plan to achieve your wellness goals.", icon: "🥗", color: "from-green-500 to-green-600" },
  { id: 6, name: "Mental Health Session", duration: "60 mins", price: "$100", description: "Confidential therapy session to manage stress, anxiety, and emotional well-being.", icon: "🧠", color: "from-indigo-500 to-indigo-600" },
];

const PROVIDERS = [
  { id: 1, name: "Dr. Anika Sharma", specialty: "General Physician", available: true, initials: "AS", color: "bg-blue-100 text-blue-700", serviceIds: [1, 5] },
  { id: 2, name: "Marcus T. Wells", specialty: "Massage Therapist", available: true, initials: "MW", color: "bg-purple-100 text-purple-700", serviceIds: [2] },
  { id: 3, name: "Dr. Priya Nair", specialty: "Dentist", available: false, initials: "PN", color: "bg-teal-100 text-teal-700", serviceIds: [3] },
  { id: 4, name: "Sofia Mendes", specialty: "Skin Care Specialist", available: true, initials: "SM", color: "bg-pink-100 text-pink-700", serviceIds: [4] },
  { id: 5, name: "James O'Brien", specialty: "Nutritionist", available: true, initials: "JO", color: "bg-green-100 text-green-700", serviceIds: [5, 1] },
  { id: 6, name: "Dr. Lena Kovacs", specialty: "Psychologist", available: false, initials: "LK", color: "bg-indigo-100 text-indigo-700", serviceIds: [6] },
];

const TIME_SLOTS = ["09:00 AM","10:00 AM","11:00 AM","12:00 PM","02:00 PM","03:00 PM","04:00 PM","05:00 PM"];
const UNAVAILABLE_SLOTS = ["11:00 AM", "02:00 PM"];

const STEPS = ["Service","Provider","Date & Time","Your Details","Confirm"];

// ─── Utility / Shared Components ─────────────────────────────────────────────
function cn(...classes) { return classes.filter(Boolean).join(" "); }

function useAnimatedMount() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 30); return () => clearTimeout(t); }, []);
  return visible;
}

function FadeIn({ children, delay = 0, className = "" }) {
  const v = useAnimatedMount();
  return (
    <div className={cn("transition-all duration-700", v ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6", className)}
      style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Button({ children, onClick, variant = "primary", className = "", disabled = false, type = "button" }) {
  const base = "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700 shadow-md hover:shadow-lg focus:ring-violet-500",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-400",
    ghost: "text-gray-600 hover:bg-gray-100 focus:ring-gray-400",
    danger: "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 focus:ring-red-400",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cn(base, variants[variant], className)}>
      {children}
    </button>
  );
}

function Input({ label, type = "text", value, onChange, placeholder, error, required }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium text-gray-700">{label}{required && <span className="text-red-500 ml-1">*</span>}</label>}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        className={cn("w-full px-4 py-2.5 rounded-xl border text-sm bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-violet-400 focus:border-violet-400",
          error ? "border-red-400 bg-red-50" : "border-gray-300 hover:border-gray-400")}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder, error, required }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium text-gray-700">{label}{required && <span className="text-red-500 ml-1">*</span>}</label>}
      <textarea
        value={value} onChange={onChange} placeholder={placeholder} rows={4}
        className={cn("w-full px-4 py-2.5 rounded-xl border text-sm bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-violet-400 focus:border-violet-400 resize-none",
          error ? "border-red-400 bg-red-50" : "border-gray-300 hover:border-gray-400")}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function Card({ children, className = "", hover = false, selected = false }) {
  return (
    <div className={cn(
      "bg-white rounded-2xl border transition-all duration-300",
      hover && "cursor-pointer hover:-translate-y-1 hover:shadow-lg",
      selected ? "border-violet-500 ring-2 ring-violet-200 shadow-md" : "border-gray-200 shadow-sm",
      className
    )}>
      {children}
    </div>
  );
}

function Toast({ message, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white border border-green-200 text-green-800 px-5 py-3 rounded-2xl shadow-xl animate-bounce-in">
      <span className="text-lg">✅</span>
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600 ml-2 text-lg leading-none">&times;</button>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["home","services","providers","booking","contact"];

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => setPage("home")} className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-md">A</div>
          <span className="font-bold text-gray-900 text-lg">AppoBook</span>
        </button>
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <button key={l} onClick={() => setPage(l)}
              className={cn("px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all",
                page === l ? "bg-violet-50 text-violet-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900")}>
              {l === "booking" ? "Book Now" : l.charAt(0).toUpperCase() + l.slice(1)}
            </button>
          ))}
        </div>
        <div className="hidden md:block">
          <Button onClick={() => setPage("booking")}>Book Appointment</Button>
        </div>
        <button className="md:hidden p-2 rounded-xl hover:bg-gray-100" onClick={() => setMenuOpen(!menuOpen)}>
          <div className={cn("w-5 h-0.5 bg-gray-700 mb-1.5 transition-all", menuOpen && "rotate-45 translate-y-2")} />
          <div className={cn("w-5 h-0.5 bg-gray-700 mb-1.5 transition-all", menuOpen && "opacity-0")} />
          <div className={cn("w-5 h-0.5 bg-gray-700 transition-all", menuOpen && "-rotate-45 -translate-y-2")} />
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 flex flex-col gap-1">
          {links.map(l => (
            <button key={l} onClick={() => { setPage(l); setMenuOpen(false); }}
              className={cn("w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium capitalize transition-all",
                page === l ? "bg-violet-50 text-violet-700" : "text-gray-600 hover:bg-gray-100")}>
              {l === "booking" ? "Book Now" : l.charAt(0).toUpperCase() + l.slice(1)}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">A</div>
            <span className="font-bold text-white text-lg">AppoBook</span>
          </div>
          <p className="text-sm leading-relaxed">Modern appointment booking for modern lives. Simple, fast, and reliable.</p>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">Quick Links</p>
          {["home","services","providers","booking","contact"].map(l => (
            <button key={l} onClick={() => setPage(l)} className="block text-sm hover:text-white capitalize mb-1 transition-colors">{l === "booking" ? "Book Now" : l.charAt(0).toUpperCase() + l.slice(1)}</button>
          ))}
        </div>
        <div>
          <p className="text-white font-semibold mb-3">Contact</p>
          <p className="text-sm">📍 123 Wellness Ave, Bengaluru</p>
          <p className="text-sm mt-1">📞 +91 98765 43210</p>
          <p className="text-sm mt-1">📧 hello@appobook.in</p>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-600">© 2026 AppoBook. All rights reserved.</div>
    </footer>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  const steps = [
    { icon: "🔍", title: "Choose a Service", desc: "Browse our wide range of health & wellness services." },
    { icon: "👤", title: "Pick a Provider", desc: "Select your preferred specialist from our expert team." },
    { icon: "📅", title: "Book a Slot", desc: "Pick a convenient date and time that fits your schedule." },
    { icon: "✅", title: "Get Confirmed", desc: "Receive an instant confirmation for your appointment." },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white">
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute rounded-full bg-white"
              style={{ width: Math.random()*80+20, height: Math.random()*80+20, top: `${Math.random()*100}%`, left: `${Math.random()*100}%`, opacity: Math.random()*0.3 }} />
          ))}
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-36 text-center">
          <FadeIn>
            <span className="inline-block bg-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-white/30">
              ✨ Your Health, Our Priority
            </span>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
              Book Appointments<br />
              <span className="text-yellow-300">Effortlessly</span>
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
              Connect with top-rated health and wellness professionals in minutes. No waiting, no hassle — just care when you need it.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => setPage("booking")}
                className="bg-white text-violet-700 font-bold px-8 py-3.5 rounded-2xl hover:bg-yellow-50 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200 text-base">
                Book Now →
              </button>
              <button onClick={() => setPage("services")}
                className="bg-white/10 border border-white/30 text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/20 backdrop-blur-sm transition-all duration-200 text-base">
                Explore Services
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[["10K+","Appointments Booked"],["50+","Expert Providers"],["98%","Satisfaction Rate"],["24/7","Support Available"]].map(([num, label]) => (
            <div key={label}>
              <p className="text-2xl font-extrabold text-violet-700">{num}</p>
              <p className="text-xs text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services overview */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="text-violet-600 font-semibold text-sm mb-2">WHAT WE OFFER</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Services</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">From routine checkups to specialized therapies — we've got every aspect of your wellness covered.</p>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <FadeIn key={s.id} delay={i * 60}>
              <Card hover className="p-6 group">
                <div className={cn("w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center text-2xl mb-4 shadow-sm", s.color)}>
                  {s.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{s.name}</h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{s.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">⏱ {s.duration}</span>
                  <span className="text-sm font-bold text-violet-700">{s.price}</span>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button onClick={() => setPage("services")}>View All Services</Button>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-br from-gray-50 to-violet-50/30 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="text-violet-600 font-semibold text-sm mb-2">SIMPLE PROCESS</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">How It Works</h2>
              <p className="text-gray-500 mt-3">Get your appointment booked in four easy steps.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="relative text-center group">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-white border-2 border-violet-100 flex items-center justify-center text-3xl shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 mb-4">
                    {step.icon}
                  </div>
                  <div className="absolute top-8 left-[calc(50%+32px)] hidden lg:block w-full h-0.5 bg-violet-100" style={{ display: i < 3 ? undefined : "none" }} />
                  <span className="inline-block bg-violet-600 text-white text-xs font-bold w-5 h-5 rounded-full mb-2">{i + 1}</span>
                  <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button onClick={() => setPage("booking")}>Get Started</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Services Page ────────────────────────────────────────────────────────────
function ServicesPage({ setPage, setBookingService }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <FadeIn>
        <div className="text-center mb-12">
          <p className="text-violet-600 font-semibold text-sm mb-2">EXPLORE</p>
          <h1 className="text-4xl font-extrabold text-gray-900">All Services</h1>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Expert care across multiple disciplines. Choose a service to begin your booking.</p>
        </div>
      </FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s, i) => (
          <FadeIn key={s.id} delay={i * 60}>
            <Card hover className="p-6 flex flex-col group">
              <div className={cn("w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl mb-5 shadow-md", s.color)}>
                {s.icon}
              </div>
              <h2 className="font-bold text-gray-900 text-lg mb-2">{s.name}</h2>
              <p className="text-sm text-gray-500 flex-1 mb-4">{s.description}</p>
              <div className="flex items-center gap-3 text-sm text-gray-600 mb-5">
                <span className="bg-gray-100 px-3 py-1 rounded-full">⏱ {s.duration}</span>
                <span className="bg-violet-50 text-violet-700 font-semibold px-3 py-1 rounded-full">{s.price}</span>
              </div>
              <Button onClick={() => { setBookingService(s); setPage("booking"); }} className="w-full">
                Select Service →
              </Button>
            </Card>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

// ─── Providers Page ───────────────────────────────────────────────────────────
function ProvidersPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <FadeIn>
        <div className="text-center mb-12">
          <p className="text-violet-600 font-semibold text-sm mb-2">MEET THE TEAM</p>
          <h1 className="text-4xl font-extrabold text-gray-900">Our Providers</h1>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">Skilled professionals dedicated to your health and wellbeing.</p>
        </div>
      </FadeIn>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROVIDERS.map((p, i) => (
          <FadeIn key={p.id} delay={i * 60}>
            <Card hover className="p-6 text-center group">
              <div className={cn("w-20 h-20 mx-auto rounded-full flex items-center justify-center text-2xl font-bold mb-4 group-hover:scale-105 transition-transform duration-300", p.color)}>
                {p.initials}
              </div>
              <h3 className="font-bold text-gray-900 text-lg">{p.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{p.specialty}</p>
              <span className={cn("inline-block text-xs font-semibold px-3 py-1 rounded-full", p.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600")}>
                {p.available ? "● Available" : "● Busy"}
              </span>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400">Specializes in</p>
                <div className="flex flex-wrap justify-center gap-1 mt-1">
                  {SERVICES.filter(s => p.serviceIds.includes(s.id)).map(s => (
                    <span key={s.id} className="text-xs bg-violet-50 text-violet-700 px-2 py-0.5 rounded-full">{s.name}</span>
                  ))}
                </div>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

// ─── Booking Flow ─────────────────────────────────────────────────────────────
function ProgressBar({ currentStep }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between relative">
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 z-0" />
        <div className="absolute top-4 left-0 h-0.5 bg-gradient-to-r from-violet-600 to-indigo-500 z-0 transition-all duration-500"
          style={{ width: `${((currentStep) / (STEPS.length - 1)) * 100}%` }} />
        {STEPS.map((label, i) => (
          <div key={label} className="relative z-10 flex flex-col items-center gap-1">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300",
              i < currentStep ? "bg-violet-600 border-violet-600 text-white" :
              i === currentStep ? "bg-white border-violet-600 text-violet-700 ring-4 ring-violet-100" :
              "bg-white border-gray-300 text-gray-400"
            )}>
              {i < currentStep ? "✓" : i + 1}
            </div>
            <span className={cn("text-xs font-medium hidden sm:block", i <= currentStep ? "text-violet-700" : "text-gray-400")}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepWrapper({ children }) {
  const v = useAnimatedMount();
  return (
    <div className={cn("transition-all duration-500", v ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6")}>
      {children}
    </div>
  );
}

function Step1({ booking, update, onNext }) {
  return (
    <StepWrapper>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose a Service</h2>
      <p className="text-gray-500 text-sm mb-6">Select the service you'd like to book.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SERVICES.map(s => (
          <Card key={s.id} hover selected={booking.service?.id === s.id}
            className="p-4 cursor-pointer" onClick={() => update("service", s)}>
            <div className="flex items-start gap-3">
              <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-xl shrink-0", s.color)}>{s.icon}</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{s.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.duration} · {s.price}</p>
              </div>
              {booking.service?.id === s.id && <span className="ml-auto text-violet-600 text-lg">✓</span>}
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-6 flex justify-end">
        <Button onClick={onNext} disabled={!booking.service}>Continue →</Button>
      </div>
    </StepWrapper>
  );
}

function Step2({ booking, update, onNext, onBack }) {
  const eligible = PROVIDERS.filter(p => p.serviceIds.includes(booking.service?.id));
  return (
    <StepWrapper>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Select a Provider</h2>
      <p className="text-gray-500 text-sm mb-6">Pick your preferred specialist for <span className="font-semibold text-violet-700">{booking.service?.name}</span>.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {eligible.map(p => (
          <Card key={p.id} hover={p.available} selected={booking.provider?.id === p.id}
            className={cn("p-4", !p.available && "opacity-50 cursor-not-allowed")}
            onClick={() => p.available && update("provider", p)}>
            <div className="flex items-center gap-3">
              <div className={cn("w-12 h-12 rounded-full flex items-center justify-center font-bold shrink-0", p.color)}>{p.initials}</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{p.name}</p>
                <p className="text-xs text-gray-500">{p.specialty}</p>
                <span className={cn("text-xs font-medium", p.available ? "text-green-600" : "text-red-500")}>
                  {p.available ? "● Available" : "● Busy"}
                </span>
              </div>
              {booking.provider?.id === p.id && <span className="ml-auto text-violet-600 text-lg">✓</span>}
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-6 flex justify-between">
        <Button variant="outline" onClick={onBack}>← Back</Button>
        <Button onClick={onNext} disabled={!booking.provider}>Continue →</Button>
      </div>
    </StepWrapper>
  );
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

function Step3({ booking, update, onNext, onBack }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const selectDate = (day) => {
    const d = new Date(viewYear, viewMonth, day);
    if (d < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return;
    update("date", d);
    update("time", null);
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const isToday = (d) => d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
  const isPast = (d) => new Date(viewYear, viewMonth, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const isSelected = (d) => booking.date && booking.date.getDate() === d && booking.date.getMonth() === viewMonth && booking.date.getFullYear() === viewYear;

  return (
    <StepWrapper>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Pick a Date & Time</h2>
      <p className="text-gray-500 text-sm mb-6">Select your preferred slot.</p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Calendar */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors">‹</button>
            <p className="font-semibold text-gray-900 text-sm">{monthNames[viewMonth]} {viewYear}</p>
            <button onClick={nextMonth} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors">›</button>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => (
              <div key={d} className="text-center text-xs text-gray-400 font-medium py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {[...Array(firstDay)].map((_, i) => <div key={`e${i}`} />)}
            {[...Array(daysInMonth)].map((_, i) => {
              const d = i + 1;
              const past = isPast(d);
              const sel = isSelected(d);
              const tod = isToday(d);
              return (
                <button key={d} onClick={() => selectDate(d)} disabled={past}
                  className={cn(
                    "h-8 w-full rounded-lg text-xs font-medium transition-all duration-150",
                    past ? "text-gray-300 cursor-not-allowed" :
                    sel ? "bg-violet-600 text-white shadow-md" :
                    tod ? "border-2 border-violet-400 text-violet-700 hover:bg-violet-50" :
                    "hover:bg-violet-50 text-gray-700"
                  )}>
                  {d}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Time slots */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">
            {booking.date ? `Available times — ${booking.date.toDateString()}` : "Select a date first"}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {TIME_SLOTS.map(slot => {
              const unavail = UNAVAILABLE_SLOTS.includes(slot);
              const sel = booking.time === slot;
              return (
                <button key={slot} disabled={!booking.date || unavail}
                  onClick={() => update("time", slot)}
                  className={cn(
                    "py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border",
                    unavail ? "border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50" :
                    !booking.date ? "border-gray-200 text-gray-300 cursor-not-allowed" :
                    sel ? "border-violet-600 bg-violet-600 text-white shadow-md" :
                    "border-gray-200 text-gray-700 hover:border-violet-400 hover:text-violet-700 hover:bg-violet-50"
                  )}>
                  {unavail ? <s className="text-gray-300">{slot}</s> : slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <Button variant="outline" onClick={onBack}>← Back</Button>
        <Button onClick={onNext} disabled={!booking.date || !booking.time}>Continue →</Button>
      </div>
    </StepWrapper>
  );
}

function Step4({ booking, update, onNext, onBack }) {
  const [errors, setErrors] = useState({});
  const validate = () => {
    const e = {};
    if (!booking.name?.trim()) e.name = "Name is required";
    if (!booking.email?.trim() || !/\S+@\S+\.\S+/.test(booking.email)) e.email = "Valid email required";
    if (!booking.phone?.trim() || !/^\+?[\d\s\-]{7,}$/.test(booking.phone)) e.phone = "Valid phone required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleNext = () => { if (validate()) onNext(); };
  return (
    <StepWrapper>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Details</h2>
      <p className="text-gray-500 text-sm mb-6">Enter your contact information to complete the booking.</p>
      <div className="max-w-lg space-y-4">
        <Input label="Full Name" value={booking.name || ""} onChange={e => update("name", e.target.value)} placeholder="Riya Patel" error={errors.name} required />
        <Input label="Email Address" type="email" value={booking.email || ""} onChange={e => update("email", e.target.value)} placeholder="riya@example.com" error={errors.email} required />
        <Input label="Phone Number" type="tel" value={booking.phone || ""} onChange={e => update("phone", e.target.value)} placeholder="+91 98765 43210" error={errors.phone} required />
        <Input label="Additional Notes (optional)" value={booking.notes || ""} onChange={e => update("notes", e.target.value)} placeholder="Anything we should know?" />
      </div>
      <div className="mt-6 flex justify-between">
        <Button variant="outline" onClick={onBack}>← Back</Button>
        <Button onClick={handleNext}>Review Booking →</Button>
      </div>
    </StepWrapper>
  );
}

function Step5({ booking, onConfirm, onBack, loading, success }) {
  if (success) {
    return (
      <StepWrapper>
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center text-4xl mb-6 animate-bounce">✅</div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Booking Confirmed!</h2>
          <p className="text-gray-500 max-w-sm mx-auto">Your appointment has been booked. A confirmation has been sent to <strong>{booking.email}</strong>.</p>
          <div className="mt-8 inline-block bg-violet-50 border border-violet-200 rounded-2xl px-6 py-4 text-sm text-left">
            <p><span className="text-gray-500">Service:</span> <strong>{booking.service?.name}</strong></p>
            <p className="mt-1"><span className="text-gray-500">Provider:</span> <strong>{booking.provider?.name}</strong></p>
            <p className="mt-1"><span className="text-gray-500">Date:</span> <strong>{booking.date?.toDateString()}</strong></p>
            <p className="mt-1"><span className="text-gray-500">Time:</span> <strong>{booking.time}</strong></p>
          </div>
        </div>
      </StepWrapper>
    );
  }

  return (
    <StepWrapper>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Confirm Your Booking</h2>
      <p className="text-gray-500 text-sm mb-6">Please review your details before confirming.</p>
      <Card className="p-6 max-w-lg">
        <div className="space-y-3 text-sm">
          {[
            ["Service", `${booking.service?.icon} ${booking.service?.name}`],
            ["Provider", booking.provider?.name],
            ["Date", booking.date?.toDateString()],
            ["Time", booking.time],
            ["Price", booking.service?.price],
            ["Name", booking.name],
            ["Email", booking.email],
            ["Phone", booking.phone],
            ...(booking.notes ? [["Notes", booking.notes]] : []),
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
              <span className="text-gray-500 font-medium">{k}</span>
              <span className="text-gray-900 font-semibold text-right max-w-xs">{v}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className="mt-6 flex justify-between">
        <Button variant="outline" onClick={onBack}>← Edit Details</Button>
        <Button onClick={onConfirm} disabled={loading}>
          {loading ? "Confirming…" : "Confirm Booking ✓"}
        </Button>
      </div>
    </StepWrapper>
  );
}

function BookingPage({ initialService }) {
  const emptyBooking = { service: initialService || null, provider: null, date: null, time: null, name: "", email: "", phone: "", notes: "" };
  const [step, setStep] = useState(initialService ? 1 : 0);
  const [booking, setBooking] = useState(emptyBooking);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = useCallback((key, val) => setBooking(b => ({ ...b, [key]: val })), []);
  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => s - 1);

  const confirm = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 1600);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <FadeIn>
        <div className="text-center mb-10">
          <p className="text-violet-600 font-semibold text-sm mb-2">BOOK APPOINTMENT</p>
          <h1 className="text-4xl font-extrabold text-gray-900">Schedule Your Visit</h1>
        </div>
      </FadeIn>
      <Card className="p-6 md:p-10">
        {!success && <ProgressBar currentStep={step} />}
        {step === 0 && <Step1 booking={booking} update={update} onNext={next} />}
        {step === 1 && <Step2 booking={booking} update={update} onNext={next} onBack={back} />}
        {step === 2 && <Step3 booking={booking} update={update} onNext={next} onBack={back} />}
        {step === 3 && <Step4 booking={booking} update={update} onNext={next} onBack={back} />}
        {step === 4 && <Step5 booking={booking} onConfirm={confirm} onBack={back} loading={loading} success={success} />}
      </Card>
    </div>
  );
}

// ─── Contact Page ─────────────────────────────────────────────────────────────
function ContactPage({ showToast }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    setSent(true);
    showToast("Message sent! We'll be in touch soon.");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <FadeIn>
        <div className="text-center mb-12">
          <p className="text-violet-600 font-semibold text-sm mb-2">GET IN TOUCH</p>
          <h1 className="text-4xl font-extrabold text-gray-900">Contact Us</h1>
          <p className="text-gray-500 mt-3">Have questions? We'd love to hear from you.</p>
        </div>
      </FadeIn>
      <div className="grid md:grid-cols-2 gap-10">
        <FadeIn delay={100}>
          <Card className="p-8 h-full">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Send a Message</h2>
            <div className="space-y-4">
              <Input label="Your Name" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Riya Patel" error={errors.name} required />
              <Input label="Email Address" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="riya@example.com" error={errors.email} required />
              <Textarea label="Your Message" value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} placeholder="How can we help you?" error={errors.message} required />
              <Button onClick={submit} className="w-full">
                {sent ? "✓ Sent!" : "Send Message"}
              </Button>
            </div>
          </Card>
        </FadeIn>
        <FadeIn delay={200}>
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Business Hours</h2>
              <div className="space-y-2 text-sm">
                {[["Monday – Friday","9:00 AM – 6:00 PM"],["Saturday","10:00 AM – 4:00 PM"],["Sunday","Closed"]].map(([day, hours]) => (
                  <div key={day} className="flex justify-between">
                    <span className="text-gray-600">{day}</span>
                    <span className={cn("font-medium", hours === "Closed" ? "text-red-500" : "text-gray-900")}>{hours}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Find Us</h2>
              <div className="bg-gradient-to-br from-violet-50 to-indigo-100 rounded-xl h-44 flex items-center justify-center text-gray-500 text-sm border border-violet-200">
                📍 123 Wellness Ave, Bengaluru, Karnataka 560001
              </div>
              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <p>📞 +91 98765 43210</p>
                <p>📧 hello@appobook.in</p>
              </div>
            </Card>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [bookingService, setBookingService] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => setToast(msg);
  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const handleSetBookingService = (s) => {
    setBookingService(s);
    navigate("booking");
  };

  useEffect(() => {
    if (page !== "booking") setBookingService(null);
  }, [page]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar page={page} setPage={navigate} />
      <main>
        {page === "home" && <HomePage setPage={navigate} />}
        {page === "services" && <ServicesPage setPage={navigate} setBookingService={handleSetBookingService} />}
        {page === "providers" && <ProvidersPage />}
        {page === "booking" && <BookingPage key={bookingService?.id} initialService={bookingService} />}
        {page === "contact" && <ContactPage showToast={showToast} />}
      </main>
      <Footer setPage={navigate} />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
