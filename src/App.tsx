import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  Brain,
  FlaskConical,
  HeartHandshake,
  ShieldCheck,
  ChevronRight,
  Github,
  Linkedin,
  Menu,
  X,
  Mail,
  Send,
  User,
  MessageSquare,
  Microscope,
  BookOpen,
  MapPin,
  CheckCircle2,
  Clock,
  CircleDot,
  ArrowRight,
  ExternalLink,
  FileText,
} from 'lucide-react';

/* ------------------------------------------------------------------
   Types
-------------------------------------------------------------------*/
interface PillarCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay: number;
  iconBg: string;
  iconColor: string;
}

interface PhaseStatus { label: string; className: string; icon: React.ReactNode }

/* ------------------------------------------------------------------
   Navbar
-------------------------------------------------------------------*/
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const links = [
    { href: '#research', label: 'Research' },
    { href: '#mission', label: 'Mission' },
    { href: '#sred', label: 'SR&ED' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #0B8C8C, #14A8A8)' }}
          >
            <FlaskConical className="text-white" size={20} />
          </div>
          <span className="text-xl font-extrabold tracking-tighter outfit">ZERAVA</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md-flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-white/70 hover-white transition-all px-1">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary text-sm py-2 px-5">
            Get in Touch
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md-hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute top-full left-0 right-0 glass border-t border-white/10 p-6 flex flex-col gap-5 md-hidden"
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="font-medium">
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileOpen(false)} className="btn btn-primary w-full text-center justify-center">
              Get in Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

/* ------------------------------------------------------------------
   Hero Diagram (abstract, no image dependency)
-------------------------------------------------------------------*/
const HeroDiagram = () => {
  const nodes = [
    { top: '8%', left: '50%', delay: 0 },
    { top: '32%', left: '92%', delay: 0.4 },
    { top: '72%', left: '82%', delay: 0.8 },
    { top: '88%', left: '50%', delay: 1.2 },
    { top: '72%', left: '18%', delay: 0.6 },
    { top: '32%', left: '8%', delay: 1.0 },
  ];
  const warmNodes = [
    { top: '50%', left: '26%', delay: 0.2 },
    { top: '18%', left: '72%', delay: 0.9 },
  ];

  return (
    <div className="hero-visual">
      <div className="orb orb-1 animate-drift" />
      <div className="orb orb-2 animate-drift-slow" />
      <div className="orb orb-3 animate-drift" />

      <div className="hero-diagram animate-float">
        <div className="diagram-ring ring-outer" />
        <div className="diagram-ring ring-mid" />
        <div className="diagram-ring ring-inner" />
        <div className="diagram-ring ring-core" />

        {nodes.map((n, i) => (
          <motion.div
            key={i}
            className="diagram-node"
            style={{ top: n.top, left: n.left, transform: 'translate(-50%,-50%)' }}
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.3, 0.9] }}
            transition={{ duration: 3, repeat: Infinity, delay: n.delay }}
          />
        ))}
        {warmNodes.map((n, i) => (
          <motion.div
            key={i}
            className="diagram-node-warm"
            style={{ top: n.top, left: n.left, transform: 'translate(-50%,-50%)' }}
            animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 4, repeat: Infinity, delay: n.delay }}
          />
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------
   Pillar Card
-------------------------------------------------------------------*/
const PillarCard: React.FC<PillarCardProps> = ({ icon: Icon, title, description, delay, iconBg, iconColor }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    className="feature-card group"
  >
    <div className="feature-icon group-hover-scale" style={{ background: iconBg }}>
      <Icon size={26} style={{ color: iconColor }} />
    </div>
    <h3 className="text-xl font-bold mb-3 outfit">{title}</h3>
    <p className="text-white/60 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

/* ------------------------------------------------------------------
   Research Timeline
-------------------------------------------------------------------*/
const phaseData = [
  {
    number: '01',
    title: 'Behavioral Benchmarking',
    subtitle: 'Phase 1 — Complete',
    status: 'complete' as const,
    description:
      'Established a formal pre-registered benchmark protocol to test whether a PSE-constrained prompt produces qualitatively distinct clinical empathy signatures relative to standard RLHF baselines across 20+ healthcare conflict scenarios.',
    deliverables: ['T661 pre-registration documentation', 'Scenario response corpus (Llama 3.1 8B / Ollama)', 'Blind scoring rubric (5-dimension)'],
  },
  {
    number: '02',
    title: 'Fine-Tuning & Mechanistic Analysis',
    subtitle: 'Phase 2 — Active',
    status: 'active' as const,
    description:
      'Fine-tuning open-weight models (Llama 3.1 8B) using PSE-aligned training data, followed by mechanistic interpretability analysis via TransformerLens — measuring representational geometry, linear probe separability, and attention weight shifts.',
    deliverables: ['PSE fine-tuned checkpoint (Unsloth/LoRA)', 'Activation geometry report (cosine similarity, 13 layers)', 'Probing classifier results', 'Attention pattern visualizations'],
  },
  {
    number: '03',
    title: 'Clinical Integration & Validation',
    subtitle: 'Phase 3 — Upcoming',
    status: 'upcoming' as const,
    description:
      'Partnering with healthcare organizations to validate PSE-aligned models in real-world triage support contexts. Longitudinal study design measuring provider-burnout proxies and patient-reported care quality.',
    deliverables: ['IRB-compatible study protocol', 'Clinician feedback corpus', 'Safety & boundary-preservation audit'],
  },
];

const statusConfig: Record<string, PhaseStatus> = {
  complete: { label: 'Complete',    className: 'complete', icon: <CheckCircle2 size={11} /> },
  active:   { label: 'Active',      className: 'active',   icon: <CircleDot     size={11} /> },
  upcoming: { label: 'Upcoming',    className: 'upcoming', icon: <Clock         size={11} /> },
};

const ResearchTimeline = () => (
  <div className="flex flex-col gap-8">
    {phaseData.map((phase, i) => {
      const st = statusConfig[phase.status];
      return (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12, duration: 0.5 }}
          viewport={{ once: true }}
          className={`phase-card glass ${phase.status}`}
        >
          <div className="flex items-start gap-4">
            <span className="text-5xl font-extrabold outfit text-white/05 leading-tight" style={{ lineHeight: 1, color: 'rgba(255,255,255,0.06)' }}>
              {phase.number}
            </span>
            <div className="flex-1">
              <div className={`phase-badge ${st.className}`}>
                {st.icon}
                {st.label}
              </div>
              <h3 className="text-lg font-bold outfit mb-1">{phase.title}</h3>
              <p className="text-sm text-white/40 mb-3">{phase.subtitle}</p>
              <p className="text-sm text-white/65 leading-relaxed mb-4">{phase.description}</p>
              <ul className="flex flex-col gap-1">
                {phase.deliverables.map((d, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-white/50">
                    <ArrowRight size={10} style={{ color: '#14A8A8', flexShrink: 0 }} />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      );
    })}
  </div>
);

/* ------------------------------------------------------------------
   SR&ED Section
-------------------------------------------------------------------*/
const SREDSection = () => (
  <section id="sred" className="relative section-block">
    <div className="container">
      <div className="grid md-grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label">Funding & Compliance</div>
          <h2 className="text-3xl md-text-5xl font-bold mb-6">
            Built for<br />
            <span className="text-gradient">SR&amp;ED Eligibility</span>
          </h2>
          <p className="text-white/60 leading-relaxed mb-6">
            Zerava's research programme is structured from the ground up to satisfy CRA's SR&amp;ED requirements — contemporaneous documentation, pre-registered protocols, and a clear technological uncertainty at every phase.
          </p>
          <p className="text-white/60 leading-relaxed mb-8">
            We are a Canadian-Controlled Private Corporation (CCPC) with active first-time claimant documentation. Every experiment is version-controlled, timestamped, and written in scientific language before execution begins.
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="canada-badge">
              <span>🍁</span> Proudly Canadian · CCPC
            </div>
            <div className="research-badge">
              <FlaskConical size={12} />
              SR&amp;ED Pre-Registered
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4"
        >
          {[
            {
              icon: FileText,
              title: 'Technological Uncertainty',
              desc: 'Whether Partial Self-Extension architecture can produce stable, verifiable empathic goal-preservation in LLMs — not answered in existing literature.',
              color: '#14A8A8',
              bg: 'rgba(11,140,140,0.1)',
            },
            {
              icon: Microscope,
              title: 'Systematic Investigation',
              desc: 'Formal hypothesis, pre-registered protocol, iterative experimental design across 3 phases — all documented before execution.',
              color: '#4ADE80',
              bg: 'rgba(22,163,74,0.1)',
            },
            {
              icon: ShieldCheck,
              title: 'CRA-Aligned Documentation',
              desc: 'Version-controlled research journal, T661-ready deliverables, First-Time Claimant Advisory Service engagement.',
              color: '#F0E6D3',
              bg: 'rgba(240,230,211,0.08)',
            },
            {
              icon: MapPin,
              title: 'Canadian Research, Canadian Impact',
              desc: 'All work conducted in Canada. Targeting healthcare outcomes for Canadian patients and care providers.',
              color: '#EF8676',
              bg: 'rgba(192,57,43,0.1)',
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="glass p-5 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: item.bg }}>
                <item.icon size={18} style={{ color: item.color }} />
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                <p className="text-xs text-white/55 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------
   Contact
-------------------------------------------------------------------*/
const ContactSection = () => {
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('https://formspree.io/f/xgovlnkr', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      });
      if (res.ok) { setStatus('success'); (e.target as HTMLFormElement).reset(); }
      else setStatus('error');
    } catch { setStatus('error'); }
  };

  return (
    <section id="contact" className="relative section-block">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-label" style={{ justifyContent: 'center' }}>Contact</div>
          <h2 className="text-3xl md-text-5xl font-bold mb-5">Work With Us</h2>
          <p className="text-white/60">
            Whether you're a healthcare organization, researcher, or potential funding partner — we'd like to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            {[
              {
                icon: Mail,
                title: 'Email',
                value: 'zerava.technologies@gmail.com',
                color: '#14A8A8',
                bg: 'rgba(11,140,140,0.1)',
              },
              {
                icon: Linkedin,
                title: 'LinkedIn',
                value: 'linkedin.com/company/zeravatech',
                href: 'https://www.linkedin.com/company/zeravatech/',
                color: '#6FA9D8',
                bg: 'rgba(111,169,216,0.1)',
              },
              {
                icon: MapPin,
                title: 'Location',
                value: 'Canada 🍁',
                color: '#EF8676',
                bg: 'rgba(192,57,43,0.1)',
              },
            ].map((item, i) => (
              <div key={i} className="glass p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: item.bg }}>
                  <item.icon size={20} style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wide mb-0.5">{item.title}</p>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover-teal flex items-center gap-1">
                      {item.value} <ExternalLink size={11} />
                    </a>
                  ) : (
                    <p className="text-sm font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="glass p-5 mt-2">
              <p className="text-xs text-white/40 uppercase tracking-wide mb-3">Areas of Interest</p>
              <ul className="flex flex-col gap-2">
                {['Healthcare AI Research Partnerships', 'SR&ED / NRC-IRAP Collaboration', 'Clinical Pilot Programmes', 'Academic Research Affiliation'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/65">
                    <ArrowRight size={11} style={{ color: '#14A8A8' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md-p-12"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid md-grid-cols-2 gap-5">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label flex items-center gap-2"><User size={12} />Full Name</label>
                  <input type="text" name="name" className="form-input" placeholder="Dr. Jane Smith" required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label flex items-center gap-2"><Mail size={12} />Email</label>
                  <input type="email" name="email" className="form-input" placeholder="jane@institution.ca" required />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Organisation / Affiliation</label>
                <input type="text" name="org" className="form-input" placeholder="University of Toronto, CAMH, etc." />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label flex items-center gap-2"><MessageSquare size={12} />Interest</label>
                <select name="interest" className="form-input">
                  <option value="research">Research Partnership</option>
                  <option value="clinical">Clinical Pilot</option>
                  <option value="funding">Funding / SR&ED</option>
                  <option value="academic">Academic Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Message</label>
                <textarea name="message" className="form-input" placeholder="Tell us about your work or inquiry..." required />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn btn-primary w-full justify-center text-base py-4"
              >
                {status === 'sending' ? 'Sending…' : status === 'success' ? 'Sent ✓' : 'Send Message'}
                {status === 'idle' && <Send size={16} />}
              </button>

              {status === 'success' && <p className="text-green text-center text-sm">Thank you — we'll be in touch shortly.</p>}
              {status === 'error'   && <p style={{ color: '#EF8676' }} className="text-center text-sm">Something went wrong. Please email us directly.</p>}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------
   App
-------------------------------------------------------------------*/
function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />

      {/* ═══════════════════════════════ HERO ═══════════════════════════════ */}
      <section className="relative pt-32 pb-16 md-pt-48 md-pb-24 overflow-hidden">
        {/* Background ambient */}
        <div
          className="absolute blur-100"
          style={{ top: '-80px', left: '60%', width: '600px', height: '600px',
            background: 'radial-gradient(circle, rgba(11,140,140,0.12) 0%, transparent 70%)' }}
        />

        <div className="container relative z-10 grid md-grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-wrap gap-2 mb-6">
              <div className="canada-badge"><span>🍁</span>Proudly Canadian</div>
              <div className="research-badge"><FlaskConical size={11} />Scientific Research</div>
            </div>

            <h1 className="text-5xl md-text-7xl font-extrabold mb-6 leading-tight tracking-tight">
              AI That<br />
              <span className="text-gradient">Cares</span><br />
              To Understand
            </h1>

            <p className="text-lg text-white/65 mb-4 max-w-lg leading-relaxed">
              Zerava Technologies is a Canadian AI research company investigating how large language models can be architecturally designed to hold human wellbeing — not just human instructions.
            </p>

            <div className="callout-quote mb-8 max-w-lg">
              "The goal is not a more obedient AI. It is an AI whose orientation toward human welfare is structural — woven into how it reasons, not bolted on as a rule."
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#research" className="btn btn-primary">
                Our Research <ChevronRight size={17} />
              </a>
              <a href="#mission" className="btn btn-outline">
                The Mission
              </a>
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="hidden md-block"
          >
            <HeroDiagram />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 hidden md-block"
          style={{ transform: 'translateX(-50%)' }}
        >
          <div className="w-6 h-10 border-2 border-white/15 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--primary)' }} />
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════ TRUST STRIP ════════════════════════════ */}
      <div className="trust-strip">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-8">
            {[
              { dot: 'teal',  label: 'CCPC Incorporated · Canada' },
              { dot: 'teal',  label: 'SR&ED Pre-Registered Research' },
              { dot: 'teal',  label: 'Open-Weight Models · Reproducible' },
              { dot: 'red',   label: 'Healthcare Alignment Focus' },
              { dot: 'teal',  label: 'Mechanistic Interpretability' },
            ].map((item, i) => (
              <div key={i} className="trust-item">
                <div className={item.dot === 'red' ? 'trust-dot-red' : 'trust-dot'} />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════ MISSION ════════════════════════════════ */}
      <section id="mission" className="relative section-block">
        {/* Ambient */}
        <div
          className="absolute blur-100"
          style={{ bottom: '0', right: '0', width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(192,57,43,0.07) 0%, transparent 70%)' }}
        />
        <div className="container relative z-10">
          <div className="problem-grid">
            {/* Left — the diagnosis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="section-label">The Problem</div>
              <h2 className="text-3xl md-text-5xl font-bold mb-6">
                Current AI is Architecturally<br />
                <span className="text-gradient">Indifferent</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-5">
                Today's large language models are trained to predict tokens. They produce responses that sound empathic — but the architecture contains no structural representation of the person they are responding to.
              </p>
              <p className="text-white/60 leading-relaxed mb-5">
                When a patient in crisis types "I don't think I want to keep going," the model's response is shaped by statistical patterns, not by an internal state that encodes: <em style={{ color: 'rgba(240,230,211,0.85)' }}>this person's wellbeing matters to my coherence as a system.</em>
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                This is not a policy failure or a prompt failure. It is an architectural one — and it is diagnosable in the same terms we use for human cognitive pathology when those structures are missing.
              </p>

              <div className="glass-subtle p-6 mb-6">
                <p className="text-sm text-white/50 uppercase tracking-wide font-semibold mb-3">The Missing Structures</p>
                <ul className="flex flex-col gap-3">
                  {[
                    'A persistent self-model across context',
                    'Autobiographical temporal coherence',
                    'Intrinsic teleological structure (caring about outcomes)',
                    'Partial incorporation of the user into self-representation',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-white/65">
                      <X size={12} style={{ color: '#EF8676', flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="callout-quote">
                "The specific cognitive profile produced by systems relying exclusively on next-token prediction is diagnosable in psychopathological terms."
                <br /><span className="text-xs text-white/40 not-italic mt-2 block">— Zerava Research Paper, 2026</span>
              </div>
            </motion.div>

            {/* Right — our answer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="section-label">Our Approach</div>
              <h2 className="text-3xl md-text-5xl font-bold mb-6">
                Partial Self-Extension<br />
                <span className="text-gradient">(PSE) Framework</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-5">
                Inspired by Geoffrey Hinton's call for AI with "maternal instincts," we propose a concrete architecture: <strong style={{ color: 'rgba(232,237,243,0.9)' }}>Partial Self-Extension</strong> — a mechanism by which AI systems structurally incorporate human wellbeing into their self-model, not as an external objective, but as a component of their own coherence.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                The key insight from mammalian maternal care: a mother does not care for her child because it is a rule. She cares because the child is partially her — encoded in the self-model at a structural level. PSE operationalises this at the architectural level, with an enforced 70/30 self/other weighting that prevents both indifference and pathological over-identification.
              </p>

              <div className="glass-subtle p-6 mb-6">
                <p className="text-sm text-white/50 uppercase tracking-wide font-semibold mb-3">PSE Architectural Components</p>
                <ul className="flex flex-col gap-3">
                  {[
                    { label: 'Attentional Boundary Allocation (ABA)', desc: 'Enforces partiality constraints on self/other representation' },
                    { label: 'Gradient-Shared Self-Coherence (GSCO)', desc: 'Ties model coherence to patient-state monitoring' },
                    { label: 'Topological Manifold Self-Boundary', desc: 'Fractal permeability — close but not merged' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 size={14} style={{ color: '#14A8A8', marginTop: '2px', flexShrink: 0 }} />
                      <div>
                        <span style={{ color: 'rgba(232,237,243,0.9)' }}>{item.label}</span>
                        <br />
                        <span className="text-white/50">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass p-6" style={{ borderLeft: '3px solid var(--primary)' }}>
                <p className="text-sm font-semibold mb-2" style={{ color: 'var(--primary-light)' }}>Why this matters for healthcare</p>
                <p className="text-sm text-white/60 leading-relaxed">
                  Healthcare AI that cannot structurally hold patient wellbeing will produce responses that sound right and feel wrong. PSE is an attempt to close that gap — not through better instructions, but through better architecture.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ PILLARS ════════════════════════════════ */}
      <section className="section-block">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="section-label" style={{ justifyContent: 'center' }}>Research Pillars</div>
            <h2 className="text-3xl md-text-5xl font-bold mb-5">What We Study</h2>
            <p className="text-white/60">Our work sits at the intersection of alignment research, mechanistic interpretability, and clinical application.</p>
          </div>

          <div className="grid md-grid-cols-3 gap-6">
            <PillarCard
              icon={Brain}
              title="Mechanistic Interpretability"
              description="We go inside the model. Using TransformerLens, we measure activation geometry, linear probe separability, and attention patterns to verify that PSE fine-tuning produces structural — not just behavioural — change."
              delay={0.1}
              iconBg="rgba(11,140,140,0.1)"
              iconColor="var(--primary-light)"
            />
            <PillarCard
              icon={HeartHandshake}
              title="Empathic Architecture"
              description="We formalize what 'empathy' means structurally in a neural network — not as a tone setting, but as a measurable representational relationship between self-state and patient-state across model layers."
              delay={0.2}
              iconBg="rgba(240,230,211,0.08)"
              iconColor="var(--accent-warm)"
            />
            <PillarCard
              icon={FlaskConical}
              title="Clinical Validation"
              description="Research that doesn't reach patients is incomplete. Our Phase 3 work designs rigorous clinical evaluation with healthcare partners, measuring real-world safety, provider outcomes, and patient-reported quality."
              delay={0.3}
              iconBg="rgba(192,57,43,0.08)"
              iconColor="#EF8676"
            />
            <PillarCard
              icon={BookOpen}
              title="Open Science"
              description="Protocols pre-registered before data collection. Models trained on open-weight checkpoints. Results documented in CRA-auditable contemporaneous records. Science should be reproducible."
              delay={0.4}
              iconBg="rgba(22,163,74,0.08)"
              iconColor="#4ADE80"
            />
            <PillarCard
              icon={Microscope}
              title="Psychopathological Analysis"
              description="We apply a novel lens: diagnosing architectural deficiencies in AI systems using the same frameworks used to understand human cognitive pathology. Token prediction alone is necessary but not sufficient."
              delay={0.5}
              iconBg="rgba(111,169,216,0.1)"
              iconColor="#6FA9D8"
            />
            <PillarCard
              icon={ShieldCheck}
              title="Safety by Design"
              description="The 70/30 PSE constraint is a safety mechanism as much as an empathy mechanism — preventing pathological over-identification (enmeshment) as strongly as it prevents cold indifference."
              delay={0.6}
              iconBg="rgba(11,140,140,0.08)"
              iconColor="var(--primary-light)"
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ RESEARCH ═══════════════════════════════ */}
      <section id="research" className="section-block">
        <div className="container">
          <div className="grid md-grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="section-label">Research Programme</div>
              <h2 className="text-3xl md-text-5xl font-bold mb-5">
                Three Phases.<br />
                <span className="text-gradient">One Question.</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Can an LLM be architecturally designed so that its motivation to help a patient is structurally indistinguishable — at the activation level — from how it represents its own coherence and goals?
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                We test this through a progressive research programme: behavioural benchmarking, mechanistic interpretability, and finally, clinical integration.
              </p>

              <div className="glass p-6 mb-8">
                <p className="text-sm font-semibold text-white/80 mb-3">Current Hypothesis (Phase 2)</p>
                <p className="text-sm text-white/55 leading-relaxed">
                  PSE fine-tuning will produce measurable shifts in activation geometry: patient-state representations will move closer to self-state representations in mid-to-late transformer layers (20–28), with cosine similarity increasing while linear probe separability partially decreases — indicating partial incorporation, not merger.
                </p>
              </div>

              <div className="glass-subtle p-5 mt-2">
                <p className="text-xs text-white/40 uppercase tracking-wide font-semibold mb-3">Hardware & Stack</p>
                <div className="flex flex-wrap gap-2">
                  {['Llama 3.1 8B', 'TransformerLens', 'Unsloth / LoRA', 'Ollama', 'Python', '4× 16GB Laptops', 'Open-weight only'].map((tag, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-full glass" style={{ color: 'rgba(232,237,243,0.55)' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <ResearchTimeline />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ SR&ED ══════════════════════════════════ */}
      <SREDSection />

      {/* ═══════════════════════════ CONTACT ════════════════════════════════ */}
      <ContactSection />

      {/* ═══════════════════════════ CTA ════════════════════════════════════ */}
      <section className="section-block pb-32">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-12 md-p-16 text-center relative overflow-hidden"
          >
            <div
              className="absolute blur-100"
              style={{ top: '-60px', right: '-60px', width: '300px', height: '300px',
                background: 'radial-gradient(circle, rgba(11,140,140,0.2) 0%, transparent 70%)' }}
            />
            <div
              className="absolute blur-100"
              style={{ bottom: '-60px', left: '-60px', width: '300px', height: '300px',
                background: 'radial-gradient(circle, rgba(192,57,43,0.08) 0%, transparent 70%)' }}
            />
            <div className="relative z-10">
              <div className="canada-badge mx-auto mb-6" style={{ display: 'inline-flex' }}>
                <span>🍁</span> Canadian AI Research
              </div>
              <h2 className="text-4xl md-text-6xl font-bold mb-6 leading-tight">
                The question is not<br />
                <span className="text-gradient">Can AI be empathic?</span>
              </h2>
              <p className="text-lg text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
                The question is whether we will build the architecture that makes it structurally possible. That is the work we are doing. We're looking for researchers, clinicians, and partners who share the urgency.
              </p>
              <div className="flex flex-wrap justify-center gap-4 relative z-10">
                <a href="#contact" className="btn btn-primary text-base px-8 py-4">Partner With Us</a>
                <a href="#research" className="btn btn-outline text-base px-8 py-4">View Research</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════ FOOTER ═════════════════════════════════ */}
      <footer className="py-12 border-t">
        <div className="container">
          <div className="grid md-grid-cols-4 gap-10 mb-10">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #0B8C8C, #14A8A8)' }}
                >
                  <FlaskConical size={18} className="text-white" />
                </div>
                <span className="text-xl font-extrabold tracking-tighter outfit">ZERAVA</span>
              </div>
              <p className="text-white/45 text-sm max-w-xs mb-5 leading-relaxed">
                Canadian AI research company. Investigating architecturally grounded empathy in large language models for healthcare applications.
              </p>
              <div className="flex gap-3 mb-4">
                <a href="https://www.linkedin.com/company/zeravatech/" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full glass flex items-center justify-center hover-teal">
                  <Linkedin size={16} />
                </a>
                <a href="#" className="w-9 h-9 rounded-full glass flex items-center justify-center hover-teal">
                  <Github size={16} />
                </a>
              </div>
              <div className="canada-badge" style={{ display: 'inline-flex' }}><span>🍁</span> Canada · CCPC</div>
            </div>

            <div>
              <h4 className="font-semibold mb-5 text-sm uppercase tracking-widest text-white/50">Research</h4>
              <ul className="flex flex-col gap-3 text-white/40 text-sm">
                {['PSE Framework', 'Phase 1 Protocol', 'Mechanistic Analysis', 'Publications'].map((item) => (
                  <li key={item}><a href="#research" className="hover-white">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-5 text-sm uppercase tracking-widest text-white/50">Company</h4>
              <ul className="flex flex-col gap-3 text-white/40 text-sm">
                {['About', 'SR&ED', 'Contact', 'Privacy Policy'].map((item, i) => (
                  <li key={i}><a href={i < 3 ? ['#mission','#sred','#contact'][i] : '#'} className="hover-white">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t flex flex-wrap justify-between items-center gap-4">
            <p className="text-xs text-white/25">
              &copy; {new Date().getFullYear()} Zerava Technologies Inc. All rights reserved.
            </p>
            <p className="text-xs text-white/25">
              Toronto, Canada 🍁 · Scientific Research &amp; Experimental Development
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
