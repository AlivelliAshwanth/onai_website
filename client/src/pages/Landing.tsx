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
  ArrowRight
} from "lucide-react";
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaAws, 
  FaDocker 
} from "react-icons/fa";
import { SiPostgresql, SiTailwindcss, SiTypescript } from "react-icons/si";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Landing() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        {/* Soft color blobs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[128px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[128px] pointer-events-none" />

        <div className="container max-w-5xl mx-auto relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div variants={fadeIn} className="inline-block">
              <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/8 text-primary text-sm font-medium tracking-wide uppercase">
                Future-Ready Technology
              </span>
            </motion.div>
            
            <motion.h1 
              variants={fadeIn}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter leading-[1.1] text-foreground"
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

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="text-lg px-8 py-6 rounded-full bg-primary text-white hover:bg-primary/90 font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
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
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 relative bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-foreground">Our Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive technical solutions tailored to modern challenges.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { 
                icon: <Code2 className="w-8 h-8 text-primary" />, 
                title: "Web Development", 
                desc: "Modern, responsive web applications built with React and Next.js.",
                bg: "bg-pink-50"
              },
              { 
                icon: <BrainCircuit className="w-8 h-8 text-accent" />, 
                title: "AI Products", 
                desc: "Intelligent features powered by LLMs and machine learning models.",
                bg: "bg-blue-50"
              },
              { 
                icon: <Layers className="w-8 h-8 text-pink-400" />, 
                title: "CMS Solutions", 
                desc: "Custom content management systems for complete control.",
                bg: "bg-rose-50"
              },
              { 
                icon: <LineChart className="w-8 h-8 text-sky-500" />, 
                title: "Data Analysis", 
                desc: "Turn raw data into actionable insights with visualization dashboards.",
                bg: "bg-sky-50"
              },
              { 
                icon: <Database className="w-8 h-8 text-blue-500" />, 
                title: "Database Management", 
                desc: "Optimized schema design and management for high-performance data.",
                bg: "bg-blue-50"
              },
              { 
                icon: <Cloud className="w-8 h-8 text-indigo-400" />, 
                title: "Cloud Computing", 
                desc: "Scalable infrastructure and deployment on AWS, Azure, or GCP.",
                bg: "bg-indigo-50"
              },
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                variants={fadeIn}
                className="bg-white border border-gray-100 p-8 rounded-2xl hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-300 group cursor-default"
              >
                <div className={`mb-6 p-3 ${service.bg} rounded-xl inline-block group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-gradient-to-br from-pink-50 via-white to-blue-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">
                Why partner with <span className="text-primary">ournextai</span>?
              </motion.h2>
              <motion.p variants={fadeIn} className="text-muted-foreground text-lg mb-8 leading-relaxed">
                We don't just write code; we build digital assets that drive growth. Our approach combines technical excellence with business strategy.
              </motion.p>
              
              <motion.ul className="space-y-6">
                {[
                  "Industry-grade security and performance standards",
                  "AI-first mindset for future-proof solutions",
                  "Scalable architecture that grows with you",
                  "Direct communication with senior engineers"
                ].map((item, i) => (
                  <motion.li key={i} variants={fadeIn} className="flex items-start gap-4">
                    <div className="mt-1 p-1 rounded-full bg-primary/10 text-primary">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-lg text-foreground">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
            
            <div className="relative">
              <div className="aspect-square rounded-full bg-gradient-to-tr from-primary/10 via-accent/5 to-transparent blur-3xl absolute inset-0" />
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm translate-y-8"
                >
                  <div className="text-4xl font-bold text-primary mb-2">99%</div>
                  <div className="text-sm text-muted-foreground">Uptime Guarantee</div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
                >
                  <div className="text-4xl font-bold text-accent mb-2">2x</div>
                  <div className="text-sm text-muted-foreground">Faster Delivery</div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm translate-y-8"
                >
                  <div className="text-4xl font-bold text-pink-400 mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Support System</div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
                >
                  <div className="text-4xl font-bold text-foreground mb-2">10+</div>
                  <div className="text-sm text-muted-foreground">Tech Stacks</div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-foreground">How We Work</h2>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {[
                { step: "01", title: "Idea", desc: "Consultation & Strategy" },
                { step: "02", title: "Design", desc: "UI/UX & Prototyping" },
                { step: "03", title: "Develop", desc: "Agile Coding Sprints" },
                { step: "04", title: "Deploy", desc: "CI/CD & Launch" },
                { step: "05", title: "Support", desc: "Maintenance & Scale" },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative bg-white md:bg-transparent p-6 md:p-0 rounded-xl border md:border-none border-gray-100 z-10 text-center group"
                >
                  <div className="w-12 h-12 mx-auto bg-white border border-primary/20 rounded-full flex items-center justify-center text-primary font-mono font-bold mb-4 shadow-sm shadow-primary/10 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech" className="py-24 bg-gradient-to-br from-blue-50 via-white to-pink-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-12 text-muted-foreground">
            Powered by modern technologies
          </h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-gray-400">
            <FaReact className="w-10 h-10 md:w-14 md:h-14 hover:text-[#61DAFB] transition-colors cursor-help" title="React" />
            <SiTypescript className="w-10 h-10 md:w-14 md:h-14 hover:text-[#3178C6] transition-colors cursor-help" title="TypeScript" />
            <SiTailwindcss className="w-10 h-10 md:w-14 md:h-14 hover:text-[#06B6D4] transition-colors cursor-help" title="Tailwind" />
            <FaNodeJs className="w-10 h-10 md:w-14 md:h-14 hover:text-[#339933] transition-colors cursor-help" title="Node.js" />
            <FaPython className="w-10 h-10 md:w-14 md:h-14 hover:text-[#3776AB] transition-colors cursor-help" title="Python" />
            <SiPostgresql className="w-10 h-10 md:w-14 md:h-14 hover:text-[#4169E1] transition-colors cursor-help" title="PostgreSQL" />
            <FaDocker className="w-10 h-10 md:w-14 md:h-14 hover:text-[#2496ED] transition-colors cursor-help" title="Docker" />
            <FaAws className="w-10 h-10 md:w-14 md:h-14 hover:text-[#FF9900] transition-colors cursor-help" title="AWS" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-pink-50/60 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-blue-50/60 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground">
                Ready to build <br />
                the <span className="text-gradient">future?</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg">
                Tell us about your project. We'll analyze your requirements and propose a tailored solution.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-primary -rotate-45" />
                  </div>
                  <span>New York, NY (HQ)</span>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-primary -rotate-45" />
                  </div>
                  <span>hello@ournextai.com</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
              }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-100 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ournextai. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
