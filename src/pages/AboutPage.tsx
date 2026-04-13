import Footer from "@/components/layout/Footer";
import { Sparkles, Users, TrendingUp } from "lucide-react";

export default function AboutPage() {
  return (
    <div>
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          The infrastructure for the next generation of <span className="gradient-text">founders</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
          CollabBridge connects visionary founders with talented contributors and forward-thinking investors. Our AI-powered platform streamlines the journey from idea to funded startup.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Sparkles, title: "For Founders", desc: "Post your raw idea and let AI structure it into a compelling pitch. Build your dream team effortlessly." },
            { icon: Users, title: "For Contributors", desc: "Discover projects that match your skills. Upload your resume and get AI-matched to the best opportunities." },
            { icon: TrendingUp, title: "For Investors", desc: "Browse vetted startups, track your portfolio, and invest in the next big thing with confidence." },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-xl border border-border bg-card text-left">
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-4">
                <item.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
