import { ShieldCheck, Target, Eye, Lightbulb, Github, Linkedin, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const About = () => (
  <div className="min-h-screen bg-background">
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-12">
        <Link to="/" className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-foreground text-lg">Health Oracle</span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-body text-muted-foreground">
          <Link to="/sources" className="hover:text-foreground transition-colors">Sources</Link>
          <Link to="/alerts" className="hover:text-foreground transition-colors">Alerts</Link>
          <Link to="/about" className="text-foreground font-semibold">About</Link>
          <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
        </div>
      </div>
    </nav>

    <div className="pt-20 pb-16 max-w-4xl mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">About Health Oracle</h1>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            AI-powered health misinformation detection built for a world that needs truth.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
          {[
            { icon: Target, title: "Our Mission", text: "To combat health misinformation by providing instant, AI-powered verification of health claims against authoritative global sources." },
            { icon: Eye, title: "Our Vision", text: "A world where every person can access accurate health information, regardless of their location, language, or literacy level." },
            { icon: Lightbulb, title: "Our Approach", text: "Cross-referencing claims against WHO, CDC, PubMed, verified news, and social media using advanced AI to deliver trust scores." },
          ].map((item) => (
            <div key={item.title} className="border-2 border-foreground p-6">
              <item.icon className="w-6 h-6 text-primary mb-3" />
              <h2 className="font-display font-bold text-foreground text-lg mb-2">{item.title}</h2>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="mb-14">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6 text-center">How It Works</h2>
          <div className="space-y-4">
            {[
              { step: "01", title: "Submit a Health Claim", desc: "Enter any health-related statement, rumor, or social media post you want verified." },
              { step: "02", title: "AI Cross-References Sources", desc: "Our AI engine checks the claim against WHO databases, peer-reviewed journals, CDC guidelines, and verified news." },
              { step: "03", title: "Get a Trust Score", desc: "Receive a detailed verdict with confidence percentage, source citations, and a clear Verified / Unverified / Misleading label." },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start border border-border bg-card p-5">
                <span className="font-display text-3xl font-bold text-primary shrink-0">{item.step}</span>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground font-body">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Creator */}
        <div className="border-2 border-foreground p-8 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">Built By</h2>
          <p className="font-body font-semibold text-foreground text-lg">Hassan Oladipupo Ismail</p>
          <p className="text-sm text-muted-foreground font-body mt-1">Digital Health Innovator · Frontend Web Developer</p>
          <p className="text-sm text-muted-foreground font-body">Founder, Webibyte & HIT² Lab (Health Tech)</p>
          <p className="text-sm text-muted-foreground font-body">Lagos, Nigeria</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <a href="https://github.com/hassanismailtech" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://linkedin.com/in/hassanismailtech" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="https://medium.com/@hassanismailtech" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Globe className="w-5 h-5" /></a>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
);

export default About;
