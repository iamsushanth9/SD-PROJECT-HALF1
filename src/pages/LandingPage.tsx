import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/layout/Footer";
import { Sparkles, Search, FileText, MessageSquare, TrendingUp, ArrowRight, Zap, Users, DollarSign } from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI-Powered Project Structuring", desc: "Turn raw ideas into professional project roadmaps instantly with AI." },
  { icon: Search, title: "Semantic Project Search", desc: "Find projects based on intent and skill compatibility, not just keywords." },
  { icon: FileText, title: "Resume Skill Extraction", desc: "Upload your resume and let AI extract your skills and match you to projects." },
  { icon: MessageSquare, title: "Real-Time Collaboration Chat", desc: "Communicate with your team in project-specific chat channels." },
  { icon: TrendingUp, title: "Investment Tracking", desc: "Automated tracking for contributions, equity, and investor stakes." },
];

const steps = [
  { num: "01", title: "Founder Posts Idea", desc: "Share your raw startup idea and let AI structure it into a compelling project.", icon: Zap },
  { num: "02", title: "Contributors Join", desc: "Talented builders discover and apply to projects matching their skills.", icon: Users },
  { num: "03", title: "Investors Fund", desc: "Investors browse vetted projects and fund the most promising ones.", icon: DollarSign },
  { num: "04", title: "Teams Collaborate", desc: "Real-time chat, task management, and equity tracking in one place.", icon: MessageSquare },
];

const testimonials = [
  { name: "Sarah Chen", role: "Founder, EcoTrack AI", quote: "CollabBridge helped me structure my idea and find an incredible CTO within two weeks." },
  { name: "James Park", role: "Full-Stack Developer", quote: "I discovered three amazing projects that perfectly matched my skills. Now I'm a co-founder." },
  { name: "Maria Gonzalez", role: "Angel Investor", quote: "The investment tracking and project vetting tools save me hours of due diligence." },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <motion.div className="relative max-w-4xl mx-auto text-center" {...fadeUp}>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase mb-6">
            <Sparkles className="h-3 w-3" /> AI-Powered Collaboration
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-6">
            Connect Ideas, Talent, and{" "}
            <span className="gradient-text">Investment</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            The bridge between visionaries, builders, and backers. CollabBridge uses AI to structure your startup and find your perfect team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button variant="hero" size="lg" className="h-12 px-8 text-base" onClick={() => navigate("/signup")}>
              Get Started <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button variant="hero-outline" size="lg" className="h-12 px-8 text-base" onClick={() => navigate("/explore")}>
              Explore Projects
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 pb-24">
        <motion.div className="text-center mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold tracking-tight mb-3">Powerful Features</h2>
          <p className="text-muted-foreground">Everything you need to build, collaborate, and grow.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card hover:shadow-elevated transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-secondary/50 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold tracking-tight mb-3">How It Works</h2>
            <p className="text-muted-foreground">From idea to funded startup in four simple steps.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 rounded-xl bg-card border border-border"
              >
                <span className="text-5xl font-black text-primary/10 absolute top-4 right-4">{s.num}</span>
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-4">
                  <s.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-24">
        <motion.div className="text-center mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold tracking-tight mb-3">What People Say</h2>
          <p className="text-muted-foreground">Trusted by founders, builders, and investors.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card"
            >
              <p className="text-sm leading-relaxed text-muted-foreground mb-4 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <motion.div
          className="max-w-3xl mx-auto text-center rounded-2xl gradient-primary p-12"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground mb-4">Ready to Build the Future?</h2>
          <p className="text-primary-foreground/80 mb-8">Join thousands of founders, contributors, and investors on CollabBridge.</p>
          <Button
            variant="hero-outline"
            size="lg"
            className="h-12 px-8 text-base bg-card/10 border-primary-foreground/20 text-primary-foreground hover:bg-card/20"
            onClick={() => navigate("/signup")}
          >
            Get Started Free <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
