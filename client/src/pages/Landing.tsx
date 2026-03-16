import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { 
  Code2, 
  BrainCircuit, 
  Database, 
  Cloud, 
  LineChart, 
  Layers, 
  CheckCircle2, 
  ArrowRight,
  Shield,
  Zap,
  Globe,
  Users,
  Star,
  ChevronDown,
  MessageSquare,
  TrendingUp,
  Lock,
  Cpu
} from "lucide-react";
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaAws, 
  FaDocker 
} from "react-icons/fa";
import { SiPostgresql, SiTailwindcss, SiTypescript, SiOpenai, SiVercel } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";

const PARTICLES = [
  { x: "12%", y: "20%", size: 3, delay: 0,    dur: 6  },
  { x: "25%", y: "75%", size: 2, delay: 1.2,  dur: 8  },
  { x: "38%", y: "45%", size: 4, delay: 2.5,  dur: 7  },
  { x: "55%", y: "18%", size: 2, delay: 0.8,  dur: 9  },
  { x: "68%", y: "65%", size: 3, delay: 3,    dur: 6.5},
  { x: "80%", y: "30%", size: 2, delay: 1.5,  dur: 8  },
  { x: "88%", y: "80%", size: 4, delay: 0.3,  dur: 7.5},
  { x: "5%",  y: "55%", size: 2, delay: 2,    dur: 9  },
  { x: "45%", y: "88%", size: 3, delay: 1,    dur: 6  },
  { x: "72%", y: "12%", size: 2, delay: 3.5,  dur: 7  },
  { x: "18%", y: "40%", size: 3, delay: 0.6,  dur: 8.5},
  { x: "92%", y: "50%", size: 2, delay: 2.8,  dur: 6  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const services = [
  {
    icon: <Code2 className="w-7 h-7 text-white" />,
    iconGradient: "from-blue-500 to-blue-700",
    tag: "Core",
    tagColor: "bg-blue-100 text-blue-700",
    title: "Web Development",
    desc: "Blazing-fast, responsive web apps built to convert visitors into customers.",
    features: ["React / Next.js", "TypeScript & Tailwind", "SEO-optimised builds", "Mobile-first design"],
    cardGradient: "from-blue-50/80 to-white",
    accent: "border-blue-200",
    glow: "shadow-blue-100",
    numberColor: "text-blue-200",
  },
  {
    icon: <BrainCircuit className="w-7 h-7 text-white" />,
    iconGradient: "from-indigo-500 to-violet-600",
    tag: "AI",
    tagColor: "bg-indigo-100 text-indigo-700",
    title: "AI Products",
    desc: "Custom AI features — chatbots, recommendation engines, and intelligent automation.",
    features: ["LLM integration (GPT-4, Claude)", "RAG pipelines", "Fine-tuning & training", "AI workflow automation"],
    cardGradient: "from-indigo-50/80 to-white",
    accent: "border-indigo-200",
    glow: "shadow-indigo-100",
    numberColor: "text-indigo-200",
  },
  {
    icon: <Layers className="w-7 h-7 text-white" />,
    iconGradient: "from-pink-500 to-rose-500",
    tag: "CMS",
    tagColor: "bg-pink-100 text-pink-700",
    title: "CMS Solutions",
    desc: "Headless or traditional CMS platforms built for editors, not developers.",
    features: ["Sanity / Contentful / Custom", "Role-based access", "Media management", "API-first architecture"],
    cardGradient: "from-pink-50/80 to-white",
    accent: "border-pink-200",
    glow: "shadow-pink-100",
    numberColor: "text-pink-200",
  },
  {
    icon: <LineChart className="w-7 h-7 text-white" />,
    iconGradient: "from-sky-500 to-cyan-600",
    tag: "Analytics",
    tagColor: "bg-sky-100 text-sky-700",
    title: "Data & Analytics",
    desc: "Transform raw data into strategic dashboards and predictive insights.",
    features: ["Real-time dashboards", "Data pipeline setup", "Business intelligence", "Predictive modelling"],
    cardGradient: "from-sky-50/80 to-white",
    accent: "border-sky-200",
    glow: "shadow-sky-100",
    numberColor: "text-sky-200",
  },
  {
    icon: <Database className="w-7 h-7 text-white" />,
    iconGradient: "from-blue-600 to-blue-800",
    tag: "Backend",
    tagColor: "bg-blue-100 text-blue-800",
    title: "Database Engineering",
    desc: "Optimised schemas, migrations, and high-availability setups for scale.",
    features: ["PostgreSQL / MongoDB", "Query optimisation", "Backup & disaster recovery", "Multi-region replication"],
    cardGradient: "from-blue-50/60 to-white",
    accent: "border-blue-300",
    glow: "shadow-blue-100",
    numberColor: "text-blue-200",
  },
  {
    icon: <Cloud className="w-7 h-7 text-white" />,
    iconGradient: "from-indigo-400 to-blue-600",
    tag: "Cloud",
    tagColor: "bg-indigo-100 text-indigo-700",
    title: "Cloud & DevOps",
    desc: "End-to-end cloud infrastructure, CI/CD pipelines, and container orchestration.",
    features: ["AWS / GCP / Azure", "Docker & Kubernetes", "CI/CD automation", "Cost optimisation"],
    cardGradient: "from-indigo-50/60 to-white",
    accent: "border-indigo-200",
    glow: "shadow-indigo-100",
    numberColor: "text-indigo-200",
  },
];

const stats = [
  { value: "150+", label: "Projects Delivered", icon: <TrendingUp className="w-5 h-5" /> },
  { value: "99.9%", label: "Uptime SLA", icon: <Shield className="w-5 h-5" /> },
  { value: "2×", label: "Faster Time-to-Market", icon: <Zap className="w-5 h-5" /> },
  { value: "40+", label: "Global Clients", icon: <Globe className="w-5 h-5" /> },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CTO, Finova Labs",
    avatar: "SM",
    stars: 5,
    text: "ournextai built our AI-driven underwriting engine in just 6 weeks. The quality of their code and architecture is best-in-class. We've seen a 40% reduction in decision time."
  },
  {
    name: "James Okonkwo",
    role: "Founder, Shopflow",
    avatar: "JO",
    stars: 5,
    text: "They rebuilt our entire e-commerce platform and integrated a product recommendation AI. Revenue per session jumped 28% within the first month of launch."
  },
  {
    name: "Priya Nair",
    role: "Head of Product, MedSync",
    avatar: "PN",
    stars: 5,
    text: "Communication was excellent throughout. They understood our compliance requirements and delivered a HIPAA-ready system on time. I can't recommend them enough."
  },
];

const faqs = [
  {
    question: "How long does a typical project take?",
    answer: "Timelines depend on scope. A standard web app takes 4–8 weeks. AI integrations and enterprise platforms typically run 8–16 weeks. We'll give you a precise estimate after the discovery call."
  },
  {
    question: "Do you work with early-stage startups?",
    answer: "Absolutely. We love working with founders to shape product ideas from the ground up — from MVP to scale. We offer flexible engagement models suited to early-stage budgets."
  },
  {
    question: "What AI models and platforms do you work with?",
    answer: "We're model-agnostic. We work with OpenAI (GPT-4, o1), Anthropic Claude, Mistral, Llama, and custom fine-tuned models. We pick what's right for your use case, not what's trendy."
  },
  {
    question: "Do you offer post-launch support?",
    answer: "Yes. We provide ongoing maintenance, performance monitoring, and iterative feature development. All our projects come with a 30-day post-launch warranty as standard."
  },
  {
    question: "How do you handle data privacy and security?",
    answer: "Security is built in from day one. We follow OWASP standards, implement encryption at rest and in transit, and can work to GDPR, HIPAA, or SOC 2 compliance requirements."
  },
];

export default function Landing() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      setMouse({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <Navbar />

      {/* ─── Hero ─── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden"
      >
        {/* Aurora blobs */}
        <div className="aurora-blob-1 absolute -top-32 -left-32 w-[700px] h-[700px] bg-blue-400/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="aurora-blob-2 absolute top-1/2 -right-40 w-[600px] h-[600px] bg-indigo-400/15 rounded-full blur-[110px] pointer-events-none" />
        <div className="aurora-blob-3 absolute -bottom-20 left-1/3 w-[500px] h-[500px] bg-pink-300/12 rounded-full blur-[90px] pointer-events-none" />

        {/* Mouse-tracking spotlight */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mouse.x}% ${mouse.y}%, rgba(59,130,246,0.10), transparent 70%)`,
          }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

        {/* Floating particles */}
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              background: i % 3 === 0
                ? "rgba(59,130,246,0.6)"
                : i % 3 === 1
                ? "rgba(99,102,241,0.5)"
                : "rgba(236,72,153,0.4)",
              boxShadow: `0 0 ${p.size * 3}px ${p.size}px ${i % 3 === 0 ? "rgba(59,130,246,0.3)" : i % 3 === 1 ? "rgba(99,102,241,0.3)" : "rgba(236,72,153,0.25)"}`,
              animation: `float-particle ${p.dur}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}

        {/* Rotating ring decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none opacity-[0.04]">
          <div className="w-full h-full rounded-full border-2 border-blue-600" style={{ animation: "spin-slow 40s linear infinite" }} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none opacity-[0.06]">
          <div className="w-full h-full rounded-full border border-indigo-500" style={{ animation: "spin-slow 25s linear infinite reverse" }} />
        </div>

        <div className="container max-w-5xl mx-auto relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-8">
            <motion.div variants={fadeIn} className="inline-block">
              <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-semibold tracking-wide uppercase">
                Future-Ready Technology
              </span>
            </motion.div>

            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter leading-[1.08] text-foreground"
            >
              From Ideas to <br />
              <span className="text-gradient">Intelligent Systems</span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed"
            >
              We engineer high-end software & AI solutions that transform businesses.
              Scalable, secure, and built for tomorrow.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="text-lg px-8 py-6 rounded-full bg-primary text-white hover:bg-primary/90 font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/35 transition-all hover:-translate-y-0.5"
              >
                Start Your Project
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                className="text-lg px-8 py-6 rounded-full border-gray-200 hover:bg-gray-50 text-foreground"
              >
                Explore Services
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={fadeIn} className="flex flex-wrap items-center justify-center gap-6 pt-4 text-muted-foreground text-sm">
              <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-primary" /> SOC 2 Ready</span>
              <span className="w-px h-4 bg-gray-200" />
              <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-primary" /> GDPR Compliant</span>
              <span className="w-px h-4 bg-gray-200" />
              <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-primary" /> 99.9% Uptime SLA</span>
              <span className="w-px h-4 bg-gray-200" />
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-primary" /> 40+ Global Clients</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── Impact Stats Bar ─── */}
      <section className="py-16 bg-gradient-to-r from-primary to-blue-700">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center"
          >
            {stats.map((s, i) => (
              <motion.div key={i} variants={fadeIn} className="flex flex-col items-center gap-2">
                <div className="p-2 bg-white/10 rounded-xl mb-1">{s.icon}</div>
                <div className="text-4xl md:text-5xl font-display font-bold">{s.value}</div>
                <div className="text-blue-100 text-sm font-medium">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section id="services" className="py-24 md:py-32 relative bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-foreground">Our Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              End-to-end technical solutions — from pixel-perfect interfaces to production-grade AI infrastructure.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((s, idx) => (
              <motion.div
                key={idx}
                variants={fadeIn}
                className={`relative bg-gradient-to-br ${s.cardGradient} border ${s.accent} rounded-3xl overflow-hidden hover:shadow-2xl ${s.glow} transition-all duration-500 group cursor-default flex flex-col hover:-translate-y-1`}
              >
                {/* Large background number */}
                <div className={`absolute top-4 right-5 text-8xl font-black ${s.numberColor} select-none pointer-events-none leading-none`}>
                  {String(idx + 1).padStart(2, "0")}
                </div>

                <div className="p-7 flex flex-col flex-1 relative z-10">
                  {/* Icon + tag row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.iconGradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      {s.icon}
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${s.tagColor} uppercase tracking-wider`}>{s.tag}</span>
                  </div>

                  <h3 className="text-xl font-bold mb-2.5 text-foreground">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6 text-sm">{s.desc}</p>

                  {/* Divider */}
                  <div className={`h-px w-full bg-gradient-to-r ${s.iconGradient} opacity-20 mb-5`} />

                  <ul className="mt-auto space-y-2.5">
                    {s.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-2.5 text-sm text-foreground/70">
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${s.iconGradient} flex items-center justify-center shrink-0`}>
                          <CheckCircle2 className="w-3 h-3 text-white" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom hover reveal bar */}
                <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${s.iconGradient} transition-all duration-500`} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Why Choose Us ─── */}
      <section id="why-us" className="py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.p variants={fadeIn} className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Why Us</motion.p>
              <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">
                Built for outcomes, <br />not just deliverables
              </motion.h2>
              <motion.p variants={fadeIn} className="text-muted-foreground text-lg mb-10 leading-relaxed">
                We don't just ship code — we own the outcome. Every engagement starts with a deep understanding of your business goals, not your feature list.
              </motion.p>

              <motion.ul className="space-y-5">
                {[
                  { icon: <Shield className="w-5 h-5" />, text: "Industry-grade security and performance standards built in from day one" },
                  { icon: <BrainCircuit className="w-5 h-5" />, text: "AI-first mindset — every product is designed to be intelligent and adaptive" },
                  { icon: <TrendingUp className="w-5 h-5" />, text: "Scalable architecture that grows with your user base without rewrites" },
                  { icon: <MessageSquare className="w-5 h-5" />, text: "Direct access to senior engineers — no account managers in the middle" },
                  { icon: <Zap className="w-5 h-5" />, text: "Rapid iterations with weekly demos so you're always in the loop" },
                ].map((item, i) => (
                  <motion.li key={i} variants={fadeIn} className="flex items-start gap-4">
                    <div className="mt-0.5 p-2 rounded-xl bg-primary/10 text-primary shrink-0">
                      {item.icon}
                    </div>
                    <span className="text-base text-foreground leading-relaxed">{item.text}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "150+", label: "Projects shipped", sub: "across 12 industries", color: "text-primary" },
                { value: "99.9%", label: "Uptime guarantee", sub: "across all hosted services", color: "text-primary" },
                { value: "< 48h", label: "Response time", sub: "for all support tickets", color: "text-accent" },
                { value: "4.9★", label: "Client satisfaction", sub: "average across all projects", color: "text-primary" },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i }}
                  className={`bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow ${i % 2 === 0 ? "translate-y-4" : ""}`}
                >
                  <div className={`text-3xl font-bold ${card.color} mb-1`}>{card.value}</div>
                  <div className="text-sm font-semibold text-foreground">{card.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{card.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Process ─── */}
      <section id="process" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Process</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-foreground">How We Work</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">A proven 5-step framework that keeps projects on track and stakeholders aligned.</p>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/25 to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { step: "01", title: "Discover", desc: "Deep-dive into your goals, users, and constraints.", icon: <Users className="w-5 h-5" /> },
                { step: "02", title: "Design", desc: "Wireframes, prototypes, and system architecture.", icon: <Cpu className="w-5 h-5" /> },
                { step: "03", title: "Develop", desc: "Agile sprints with weekly demos and reviews.", icon: <Code2 className="w-5 h-5" /> },
                { step: "04", title: "Deploy", desc: "CI/CD pipeline, staging, QA, and production launch.", icon: <Cloud className="w-5 h-5" /> },
                { step: "05", title: "Scale", desc: "Monitoring, optimisation, and iterative growth.", icon: <TrendingUp className="w-5 h-5" /> },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12 }}
                  className="relative z-10 text-center group"
                >
                  <div className="w-16 h-16 mx-auto bg-white border-2 border-gray-100 rounded-2xl flex flex-col items-center justify-center mb-4 shadow-sm group-hover:border-primary group-hover:shadow-md group-hover:shadow-primary/10 transition-all duration-300">
                    <div className="text-primary">{item.icon}</div>
                    <span className="text-[10px] font-mono text-muted-foreground">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1.5 text-foreground">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed px-2">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-14"
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Client Stories</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">Trusted by builders worldwide</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col"
              >
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star key={si} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-6 flex-1 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Tech Stack ─── */}
      <section id="tech" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-muted-foreground text-sm font-semibold uppercase tracking-widest mb-10">
            Powered by industry-leading technologies
          </p>
          <div className="flex flex-wrap justify-center gap-10 md:gap-14 text-gray-300">
            {[
              { Icon: FaReact, label: "React", color: "#61DAFB" },
              { Icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
              { Icon: SiTailwindcss, label: "Tailwind", color: "#06B6D4" },
              { Icon: FaNodeJs, label: "Node.js", color: "#339933" },
              { Icon: FaPython, label: "Python", color: "#3776AB" },
              { Icon: SiOpenai, label: "OpenAI", color: "#10A37F" },
              { Icon: SiPostgresql, label: "PostgreSQL", color: "#4169E1" },
              { Icon: FaDocker, label: "Docker", color: "#2496ED" },
              { Icon: FaAws, label: "AWS", color: "#FF9900" },
              { Icon: SiVercel, label: "Vercel", color: "#000000" },
            ].map(({ Icon, label, color }, i) => (
              <div key={i} className="flex flex-col items-center gap-2 group cursor-default">
                <Icon
                  className="w-9 h-9 md:w-12 md:h-12 transition-colors duration-200"
                  style={{ color: "currentColor" }}
                  title={label}
                  onMouseEnter={e => (e.currentTarget.style.color = color)}
                  onMouseLeave={e => (e.currentTarget.style.color = "")}
                />
                <span className="text-xs text-gray-400 group-hover:text-gray-600 transition-colors">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="py-20 bg-gradient-to-r from-primary via-blue-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
              Have a project in mind?
            </h2>
            <p className="text-blue-100 text-lg max-w-xl mx-auto mb-8">
              Let's turn your idea into a production-ready product. Book a free 30-minute discovery call — no strings attached.
            </p>
            <Button
              size="lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="text-lg px-10 py-6 rounded-full bg-white text-primary hover:bg-blue-50 font-bold shadow-xl transition-all hover:-translate-y-0.5"
            >
              Book a Free Call <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-14"
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Common questions</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-3"
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="border border-gray-100 rounded-2xl overflow-hidden bg-white hover:border-primary/20 transition-colors"
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-foreground">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-primary" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-muted-foreground leading-relaxed text-sm border-t border-gray-50 pt-4">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Contact ─── */}
      <section id="contact" className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Get In Touch</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
                Ready to build <br />
                the <span className="text-gradient">future?</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
                Tell us about your project. We'll review your requirements and get back to you within 24 hours with a tailored proposal.
              </p>

              <div className="space-y-4">
                {[
                  { label: "Headquarters", value: "New York, NY" },
                  { label: "Email", value: "hello@ournextai.com" },
                  { label: "Response Time", value: "Within 24 hours" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-primary -rotate-45" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">{item.label}</div>
                      <div className="text-sm font-semibold text-foreground">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="py-10 border-t border-gray-100 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Cpu className="w-4 h-4 text-primary" />
              </div>
              <span className="font-display font-bold text-foreground">ournext<span className="text-primary">ai</span></span>
            </div>
            <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} ournextai. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
