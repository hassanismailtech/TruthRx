import { Building2, BookOpen, Globe, MessageSquare, ExternalLink, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const sourceCategories = [
  {
    icon: Building2,
    title: "Official Health Organizations",
    description: "Data from globally recognized public health authorities.",
    sources: [
      { name: "World Health Organization (WHO)", url: "https://www.who.int", desc: "Global health leadership, disease outbreak tracking, and official health guidelines." },
      { name: "Centers for Disease Control (CDC)", url: "https://www.cdc.gov", desc: "U.S.-based disease prevention, health statistics, and vaccination data." },
      { name: "European Centre for Disease Prevention and Control (ECDC)", url: "https://www.ecdc.europa.eu", desc: "EU infectious disease surveillance and risk assessment." },
      { name: "Africa CDC", url: "https://africacdc.org", desc: "Continental public health agency for African Union member states." },
    ],
  },
  {
    icon: BookOpen,
    title: "Peer-Reviewed Journals & Research",
    description: "Verified scientific literature and clinical studies.",
    sources: [
      { name: "PubMed / PubMed Central", url: "https://pubmed.ncbi.nlm.nih.gov", desc: "Biomedical literature from MEDLINE, life science journals, and online books." },
      { name: "The Lancet", url: "https://www.thelancet.com", desc: "Leading independent medical journal with high-impact clinical research." },
      { name: "New England Journal of Medicine (NEJM)", url: "https://www.nejm.org", desc: "Premier source of peer-reviewed medical research and reviews." },
      { name: "BMJ (British Medical Journal)", url: "https://www.bmj.com", desc: "Evidence-based clinical research and medical education." },
    ],
  },
  {
    icon: Globe,
    title: "Trusted News & Fact-Checkers",
    description: "Verified health reporting from credible media outlets.",
    sources: [
      { name: "Reuters Health", url: "https://www.reuters.com/business/healthcare-pharmaceuticals", desc: "Trusted international health and pharmaceutical news coverage." },
      { name: "AP News Health", url: "https://apnews.com/health", desc: "Fact-based global health reporting from the Associated Press." },
      { name: "Full Fact", url: "https://fullfact.org", desc: "Independent UK fact-checking organization." },
      { name: "Africa Check", url: "https://africacheck.org", desc: "Non-partisan fact-checking organization promoting accuracy in Africa." },
    ],
  },
  {
    icon: MessageSquare,
    title: "Social Media Monitoring",
    description: "Cross-referenced claims from public social posts.",
    sources: [
      { name: "Twitter/X Health Posts", url: "https://twitter.com", desc: "Monitoring trending health claims and misinformation on X." },
      { name: "Facebook Health Groups", url: "https://www.facebook.com", desc: "Tracking viral health misinformation in public groups." },
      { name: "WhatsApp Tip Line", url: "https://faq.whatsapp.com", desc: "User-reported health rumors for verification." },
      { name: "TikTok Health Trends", url: "https://www.tiktok.com", desc: "Monitoring health-related viral content and claims." },
    ],
  },
];

const Sources = () => (
  <div className="min-h-screen bg-background">
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-12">
        <Link to="/" className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-foreground text-lg">Health Oracle</span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-body text-muted-foreground">
          <Link to="/sources" className="text-foreground font-semibold">Sources</Link>
          <Link to="/alerts" className="hover:text-foreground transition-colors">Alerts</Link>
          <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
          <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
        </div>
      </div>
    </nav>

    <div className="pt-20 pb-16 max-w-5xl mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">Our Sources</h1>
        <p className="text-muted-foreground font-body max-w-xl mx-auto">
          Every claim verified by Health Oracle is cross-referenced against these authoritative sources for maximum accuracy.
        </p>
      </div>

      <div className="space-y-12">
        {sourceCategories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ci * 0.1, duration: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border-2 border-foreground flex items-center justify-center">
                <cat.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">{cat.title}</h2>
                <p className="text-xs text-muted-foreground font-body">{cat.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {cat.sources.map((src) => (
                <a
                  key={src.name}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-border bg-card p-4 hover:border-primary transition-colors group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-body font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{src.name}</h3>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                  </div>
                  <p className="text-xs text-muted-foreground font-body mt-1 leading-relaxed">{src.desc}</p>
                </a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default Sources;
