import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  Building2,
  Home,
  Warehouse,
  Hammer,
  Palette,
  Ruler,
  KeyRound,
  Building,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowRight,
  Shield,
  Award,
  Users,
  Clock,
  CheckCircle2,
  Star,
  ChevronRight,
} from "lucide-react";
import heroBuilding from "@/assets/hero-building.jpg";
import projectVilla from "@/assets/project-villa.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";
import projectApartment from "@/assets/project-apartment.jpg";
import projectInfra from "@/assets/project-infra.jpg";
import projectInterior from "@/assets/project-interior.jpg";
import projectOngoing from "@/assets/project-ongoing.jpg";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

/* ---------- Data ---------- */

const services = [
  { icon: Home, title: "Residential Construction", desc: "Turnkey homes crafted with premium materials and precision engineering." },
  { icon: Building2, title: "Commercial Buildings", desc: "Corporate towers and workplaces built for performance and prestige." },
  { icon: Building, title: "Luxury Villas", desc: "Bespoke villas that blend architectural artistry with modern living." },
  { icon: Warehouse, title: "Apartments", desc: "High-rise apartment complexes engineered for comfort and durability." },
  { icon: Hammer, title: "Renovation", desc: "Restoring and reimagining existing spaces with meticulous detail." },
  { icon: Palette, title: "Interior Works", desc: "Signature interiors that translate your vision into refined reality." },
  { icon: Ruler, title: "Structural Engineering", desc: "Certified structural design that ensures strength and longevity." },
  { icon: KeyRound, title: "Turnkey Projects", desc: "End-to-end delivery — from blueprint to handover, seamlessly executed." },
];

const completedProjects = [
  { name: "The Aurora Residences", location: "Bengaluru", year: 2024, img: projectApartment, tag: "Residential" },
  { name: "Meridian Business Tower", location: "Hyderabad", year: 2023, img: projectCommercial, tag: "Commercial" },
  { name: "Villa Solaris", location: "Chennai", year: 2024, img: projectVilla, tag: "Villa" },
  { name: "Skyline Interior Suite", location: "Mumbai", year: 2023, img: projectInterior, tag: "Interior" },
  { name: "Coastal Expressway Link", location: "Kochi", year: 2022, img: projectInfra, tag: "Infrastructure" },
];

const ongoingProjects = [
  { name: "The Emerald Heights", location: "Bengaluru", year: 2026, img: projectOngoing, tag: "Residential" },
  { name: "CMPM Tech Park Phase II", location: "Hyderabad", year: 2026, img: projectCommercial, tag: "Commercial" },
  { name: "Riverside Villas", location: "Coimbatore", year: 2025, img: projectVilla, tag: "Villa" },
];

const stats = [
  { value: "15+", label: "Years Experience", icon: Clock },
  { value: "500+", label: "Projects Completed", icon: Award },
  { value: "200+", label: "Skilled Workers", icon: Users },
  { value: "100%", label: "Client Satisfaction", icon: CheckCircle2 },
];

const reasons = [
  { icon: Shield, title: "Uncompromised Quality", desc: "Every material sourced and every joint inspected to exceed industry standards." },
  { icon: Clock, title: "On-Time Delivery", desc: "A proven track record of handing over projects when we promise — often earlier." },
  { icon: Award, title: "Award-Winning Design", desc: "Collaborations with visionary architects for spaces that stand apart." },
  { icon: Users, title: "Expert Team", desc: "200+ engineers, craftsmen and specialists dedicated to your project." },
  { icon: CheckCircle2, title: "Transparent Pricing", desc: "Detailed BOQs, milestone billing — no hidden costs, ever." },
  { icon: Star, title: "Post-Handover Care", desc: "Comprehensive warranty and dedicated support long after keys change hands." },
];

const testimonials = [
  {
    quote: "CMPM delivered our headquarters six weeks ahead of schedule — with a finish that genuinely feels world-class.",
    name: "Anitha Rao",
    role: "Managing Director, Rao Textiles",
  },
  {
    quote: "From the first blueprint to the final walkthrough, their team treated our villa like their own home. Extraordinary work.",
    name: "Karthik Menon",
    role: "Homeowner, Chennai",
  },
  {
    quote: "The transparency, the craftsmanship, the follow-through. CMPM is now our exclusive construction partner.",
    name: "Priya Shankar",
    role: "COO, Meridian Developers",
  },
];

/* ---------- Reusable ---------- */

function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative py-24 px-6 sm:px-10 lg:px-20 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, subtitle, center = true }: { eyebrow: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`mb-14 ${center ? "text-center" : ""}`}
    >
      <div className={`flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary ${center ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-primary/60" />
        {eyebrow}
        <span className="h-px w-8 bg-primary/60" />
      </div>
      <h2 className="mt-4 text-4xl sm:text-5xl font-semibold">
        {title.split("|").map((part, i) =>
          i % 2 ? (
            <span key={i} className="text-gold-gradient">{part}</span>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </h2>
      {subtitle && <p className={`mt-4 text-lg text-muted-foreground ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{subtitle}</p>}
    </motion.div>
  );
}

/* ---------- Navigation ---------- */

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Why Us", "#why"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-20 py-4">
        <div className="glass rounded-2xl px-5 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[oklch(0.85_0.16_90)] to-[oklch(0.60_0.14_75)] flex items-center justify-center shadow-[var(--shadow-gold)]">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-widest">CMPM</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground -mt-0.5">Constructions</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-foreground/80 hover:text-primary transition-colors">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.85_0.16_90)] to-[oklch(0.70_0.14_75)] px-4 py-2 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] hover:scale-[1.03] transition"
          >
            Get a Quote <ArrowRight className="h-4 w-4" />
          </a>
          <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
            <div className="space-y-1.5">
              <span className="block h-0.5 w-6 bg-primary" />
              <span className="block h-0.5 w-6 bg-primary" />
              <span className="block h-0.5 w-4 bg-primary ml-auto" />
            </div>
          </button>
        </div>
        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-4 flex flex-col gap-3">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="text-sm text-foreground/80 hover:text-primary">
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const particles = Array.from({ length: 24 });

  return (
    <div id="top" ref={ref} className="relative min-h-screen overflow-hidden bg-hero">
      {/* Background image with cinematic zoom */}
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img
          src={heroBuilding}
          alt="Luxury building under construction at dusk"
          width={1920}
          height={1280}
          className="h-full w-full object-cover opacity-60 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 grid-blueprint opacity-40" />
      </motion.div>

      {/* Floating construction particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/60 animate-float-particle"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 8) * 0.7}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* SVG tower cranes */}
      <div className="absolute top-24 left-6 sm:left-16 opacity-40 animate-crane-swing">
        <Crane className="h-56 w-56 sm:h-72 sm:w-72" />
      </div>
      <div className="absolute top-32 right-6 sm:right-20 opacity-30 animate-crane-swing" style={{ animationDelay: "1.5s" }}>
        <Crane className="h-44 w-44 sm:h-56 sm:w-56 scale-x-[-1]" />
      </div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 min-h-screen flex items-center px-6 sm:px-10 lg:px-20 pt-32">
        <div className="mx-auto max-w-7xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Building since 2010
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05]">
              Welcome to <br />
              <span className="text-gold-gradient">CMPM Constructions</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-foreground/80 max-w-2xl">
              Trusted Experts in <span className="text-primary">Residential</span>,{" "}
              <span className="text-primary">Commercial</span> &{" "}
              <span className="text-primary">Infrastructure</span> Projects.
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.35em] text-muted-foreground">
              Building Strong Foundations. Creating Better Futures.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.85_0.16_90)] to-[oklch(0.70_0.14_75)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] hover:scale-[1.04] transition"
              >
                View Our Projects
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-foreground hover:border-primary/40 transition"
              >
                Request a Free Quote
              </a>
            </div>
          </motion.div>

          {/* Floating blueprint card */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="hidden lg:block absolute right-20 bottom-24 glass-gold rounded-2xl p-5 w-72"
            style={{ transform: "perspective(1000px)" }}
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Ruler className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Live Site</div>
                <div className="text-sm font-semibold">Emerald Heights · Floor 24</div>
              </div>
            </div>
            <div className="mt-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "72%" }}
                transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[oklch(0.85_0.16_90)] to-[oklch(0.60_0.14_75)]"
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>Concrete pour · Level 24</span>
              <span className="text-primary">72%</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="h-8 w-px bg-gradient-to-b from-primary to-transparent"
        />
      </div>
    </div>
  );
}

function Crane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeWidth="1" style={{ color: "oklch(0.80 0.14 85)" }}>
      {/* Mast */}
      <line x1="100" y1="20" x2="100" y2="180" strokeWidth="2" />
      <line x1="95" y1="20" x2="95" y2="180" />
      <line x1="105" y1="20" x2="105" y2="180" />
      {/* Cross braces on mast */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1="95" y1={30 + i * 18} x2="105" y2={40 + i * 18} />
      ))}
      {/* Jib (horizontal arm) */}
      <line x1="20" y1="30" x2="180" y2="30" strokeWidth="2" />
      <line x1="20" y1="38" x2="180" y2="38" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={25 + i * 15} y1="30" x2={32 + i * 15} y2="38" />
      ))}
      {/* Counter jib triangle */}
      <line x1="100" y1="10" x2="20" y2="30" />
      <line x1="100" y1="10" x2="180" y2="30" />
      {/* Hook line */}
      <line x1="60" y1="38" x2="60" y2="90" />
      <rect x="55" y="90" width="10" height="6" fill="currentColor" opacity="0.4" />
    </svg>
  );
}

/* ---------- About ---------- */

function About() {
  return (
    <Section id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden glass p-2">
            <img src={projectVilla} alt="Signature villa by CMPM" width={1200} height={900} loading="lazy" className="rounded-2xl w-full h-[520px] object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-4 sm:-right-8 glass-gold rounded-2xl p-6 w-56 shadow-[var(--shadow-gold)]">
            <div className="text-4xl font-semibold text-gold-gradient">15+</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Years defining the skyline</div>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="About CMPM"
            title="Craftsmanship that|| stands the test of time."
            center={false}
          />
          <p className="text-lg text-muted-foreground leading-relaxed">
            CMPM Constructions has spent over a decade transforming visions into landmark structures. From
            intimate villas to commercial towers and infrastructure that connects cities, we combine engineering
            precision with an unwavering commitment to craft.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Every project is led by dedicated architects, structural engineers and site managers — supported by
            200+ skilled craftsmen. The result: buildings that don't just meet expectations, they redefine them.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {["ISO 9001 Certified", "Green Building Council", "500+ Handovers", "Zero-Delay Guarantee"].map((b) => (
              <div key={b} className="flex items-center gap-3 glass rounded-xl px-4 py-3">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span className="text-sm">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Services ---------- */

function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Our Services"
        title="A full spectrum of|| construction expertise."
        subtitle="Eight specialised disciplines under one roof — engineered to deliver every project end-to-end."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="group glass rounded-2xl p-6 hover:border-primary/40 transition cursor-pointer"
          >
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 flex items-center justify-center group-hover:animate-pulse-gold">
              <s.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            <div className="mt-5 flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition">
              Learn more <ChevronRight className="h-3 w-3" />
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Stats ---------- */

function Stats() {
  return (
    <Section className="!py-16">
      <div className="glass-gold rounded-3xl p-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="text-center"
          >
            <s.icon className="h-6 w-6 text-primary mx-auto" />
            <div className="mt-3 text-4xl sm:text-5xl font-semibold text-gold-gradient">{s.value}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Projects ---------- */

function ProjectCard({ p, i }: { p: typeof completedProjects[number]; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: i * 0.08 }}
      className="group relative overflow-hidden rounded-3xl glass"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={p.img}
          alt={p.name}
          width={1200}
          height={900}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <span className="absolute top-4 left-4 glass-gold rounded-full px-3 py-1 text-[10px] uppercase tracking-widest text-primary">
          {p.tag}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold">{p.name}</h3>
        <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{p.location}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{p.year}</span>
        </div>
        <button className="mt-5 inline-flex items-center gap-1 text-sm text-primary hover:gap-2 transition-all">
          Learn More <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}

function Projects() {
  const [tab, setTab] = useState<"completed" | "ongoing">("completed");
  const list = tab === "completed" ? completedProjects : ongoingProjects;

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Our Portfolio"
        title="Projects that|| define our promise."
        subtitle="A selection of landmark builds — each one a testament to precision, aesthetics and trust."
      />

      <div className="mb-10 flex justify-center">
        <div className="glass rounded-full p-1 inline-flex">
          {(["completed", "ongoing"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-2 text-sm rounded-full transition capitalize ${
                tab === t
                  ? "bg-gradient-to-r from-[oklch(0.85_0.16_90)] to-[oklch(0.70_0.14_75)] text-primary-foreground shadow-[var(--shadow-gold)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}
      </div>
    </Section>
  );
}

/* ---------- Why Choose ---------- */

function WhyUs() {
  return (
    <Section id="why">
      <SectionHeading
        eyebrow="Why Choose CMPM"
        title="Six reasons clients|| build with us — twice."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
            className="glass rounded-2xl p-6 hover:border-primary/40 transition"
          >
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 shrink-0 rounded-xl glass-gold flex items-center justify-center">
                <r.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-base font-semibold">{r.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Testimonials ---------- */

function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading eyebrow="Client Voices" title="Trust, engineered|| into every project." />
      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass rounded-2xl p-7 flex flex-col"
          >
            <div className="flex gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, s) => <Star key={s} className="h-4 w-4 fill-current" />)}
            </div>
            <blockquote className="mt-5 text-base leading-relaxed text-foreground/90 flex-1">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-6 pt-5 border-t border-white/10">
              <div className="text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact Us"
        title="Let's build something|| exceptional together."
        subtitle="Tell us about your project — our team will respond within one business day with a personalised proposal."
      />

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Info */}
        <div className="lg:col-span-2 space-y-4">
          {[
            { icon: Phone, label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
            { icon: Mail, label: "Email", value: "hello@cmpmconstructions.com", href: "mailto:hello@cmpmconstructions.com" },
            { icon: MapPin, label: "Office", value: "42 Skyline Avenue, Bengaluru 560001, India" },
          ].map((c) => (
            <a key={c.label} href={c.href} className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-primary/40 transition block">
              <div className="h-11 w-11 rounded-xl glass-gold flex items-center justify-center shrink-0">
                <c.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                <div className="mt-1 text-sm font-medium">{c.value}</div>
              </div>
            </a>
          ))}

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="glass rounded-2xl p-5 flex items-center gap-4 border-emerald-500/30 hover:border-emerald-500/60 transition"
          >
            <div className="h-11 w-11 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">WhatsApp Us</div>
              <div className="text-xs text-muted-foreground">Instant response · 9am – 8pm</div>
            </div>
            <ArrowRight className="h-4 w-4 text-emerald-400" />
          </a>

          <div className="glass rounded-2xl overflow-hidden">
            <iframe
              title="CMPM Office"
              src="https://www.google.com/maps?q=Bengaluru&output=embed"
              className="w-full h-56"
              loading="lazy"
            />
          </div>
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="lg:col-span-3 glass rounded-3xl p-8"
        >
          <h3 className="text-2xl font-semibold">Request a Free Quote</h3>
          <p className="mt-1 text-sm text-muted-foreground">All fields optional except contact.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <Field label="Full Name" name="name" />
            <Field label="Phone" name="phone" type="tel" />
            <Field label="Email" name="email" type="email" className="sm:col-span-2" />
            <Field label="Project Type" name="type" placeholder="Villa · Apartment · Commercial …" className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Project Details</label>
              <textarea
                rows={4}
                className="mt-2 w-full rounded-xl bg-input/40 border border-white/10 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 transition"
                placeholder="Location, timeline, approximate budget…"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.85_0.16_90)] to-[oklch(0.70_0.14_75)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] hover:scale-[1.03] transition"
          >
            {sent ? "Thank you — we'll be in touch" : "Send Enquiry"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({
  label, name, type = "text", placeholder, className = "",
}: { label: string; name: string; type?: string; placeholder?: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl bg-input/40 border border-white/10 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 transition"
      />
    </div>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-16 px-6 sm:px-10 lg:px-20 py-12">
      <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[oklch(0.85_0.16_90)] to-[oklch(0.60_0.14_75)] flex items-center justify-center">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <div className="font-semibold tracking-widest">CMPM CONSTRUCTIONS</div>
              <div className="text-xs text-muted-foreground">Building Strong Foundations.</div>
            </div>
          </div>
          <p className="mt-5 text-muted-foreground max-w-xs">
            Premium builders of residential, commercial and infrastructure projects across India.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Navigate</div>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            <li><a href="#about" className="hover:text-primary">About</a></li>
            <li><a href="#services" className="hover:text-primary">Services</a></li>
            <li><a href="#projects" className="hover:text-primary">Projects</a></li>
            <li><a href="#contact" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-primary">Reach Us</div>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            <li>+91 98765 43210</li>
            <li>hello@cmpmconstructions.com</li>
            <li>42 Skyline Avenue, Bengaluru</li>
          </ul>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-white/5 text-xs text-muted-foreground flex flex-wrap justify-between gap-3">
        <span>© {new Date().getFullYear()} CMPM Constructions. All rights reserved.</span>
        <span>Crafted with precision.</span>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_10px_30px_-5px_rgba(16,185,129,0.6)] hover:scale-110 transition animate-pulse-gold"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </a>
    </footer>
  );
}

/* ---------- Page ---------- */

function LandingPage() {
  return (
    <main className="relative overflow-hidden">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Projects />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
