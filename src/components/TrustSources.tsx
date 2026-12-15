import { Building2, BookOpen, Globe, MessageSquare, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const sources = [
  { icon: Building2, label: "WHO & CDC", desc: "Official health organizations" },
  { icon: BookOpen, label: "PubMed & Journals", desc: "Peer-reviewed research" },
  { icon: Globe, label: "Trusted News", desc: "Verified health reporting" },
  { icon: MessageSquare, label: "Social Media", desc: "Cross-checked public posts" },
];

const TrustSources = () => (
  <section className="max-w-5xl mx-auto px-4 py-16 border-t border-border">
    <div className="text-center mb-10">
      <div className="inline-flex items-center gap-2 mb-3">
        <ShieldCheck className="w-5 h-5 text-primary" />
        <span className="text-xs font-body font-bold tracking-widest uppercase text-primary">Trusted Sources</span>
      </div>
      <h2 className="font-display text-3xl font-bold text-foreground">
        Multi-Source Verification
      </h2>
      <p className="text-muted-foreground font-body mt-2 max-w-lg mx-auto text-sm">
        Every claim is cross-referenced against multiple authoritative sources for maximum accuracy.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {sources.map((source, i) => (
        <motion.div
          key={source.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.35 }}
          className="border border-border bg-card p-6 text-center hover:border-primary transition-colors group"
        >
          <div className="w-12 h-12 border border-border flex items-center justify-center mx-auto mb-4 group-hover:border-primary group-hover:text-primary transition-colors">
            <source.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <h3 className="font-display font-semibold text-foreground mb-1">{source.label}</h3>
          <p className="text-xs text-muted-foreground font-body">{source.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default TrustSources;
