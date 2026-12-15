import { AlertTriangle, ShieldCheck, Clock, MapPin, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface HealthAlert {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "high" | "medium" | "low";
  date: string;
  region: string;
  source: string;
  category: string;
}

const alerts: HealthAlert[] = [
  {
    id: "1",
    title: "H5N1 Bird Flu: New Human Cases in Southeast Asia",
    description: "WHO confirms 3 new human cases of H5N1 avian influenza in Vietnam and Cambodia. Close monitoring of poultry workers and enhanced surveillance recommended.",
    severity: "critical",
    date: "March 7, 2026",
    region: "Southeast Asia",
    source: "WHO",
    category: "Outbreak",
  },
  {
    id: "2",
    title: "Measles Outbreak Declared in 3 European Countries",
    description: "France, Romania, and Italy report rising measles cases among unvaccinated children. Travel advisory issued for affected regions.",
    severity: "high",
    date: "March 6, 2026",
    region: "Europe",
    source: "ECDC",
    category: "Outbreak",
  },
  {
    id: "3",
    title: "Updated COVID-19 Booster Recommendations for 2026",
    description: "CDC issues updated booster guidance targeting the KP.3.2 variant. Recommended for adults 65+ and immunocompromised individuals.",
    severity: "medium",
    date: "March 5, 2026",
    region: "Global",
    source: "CDC",
    category: "Guidance",
  },
  {
    id: "4",
    title: "Mpox Clade Ib: Global Emergency Status Under Review",
    description: "WHO reviewing global health emergency status for Mpox Clade Ib following sustained transmission in Central Africa and imported cases in Europe.",
    severity: "high",
    date: "March 4, 2026",
    region: "Central Africa, Europe",
    source: "WHO",
    category: "Emergency",
  },
  {
    id: "5",
    title: "New WHO Guidance on Antimicrobial Resistance",
    description: "WHO publishes updated guidelines for antimicrobial stewardship, urging healthcare systems to reduce unnecessary antibiotic prescriptions.",
    severity: "low",
    date: "March 3, 2026",
    region: "Global",
    source: "WHO",
    category: "Guidance",
  },
  {
    id: "6",
    title: "Cholera Surge in East Africa",
    description: "Rising cholera cases reported in Kenya, Ethiopia, and Somalia linked to flooding and displacement. Emergency vaccination campaigns underway.",
    severity: "critical",
    date: "March 2, 2026",
    region: "East Africa",
    source: "Africa CDC",
    category: "Outbreak",
  },
];

const severityStyles: Record<string, string> = {
  critical: "bg-[hsl(var(--misleading))] text-[hsl(var(--destructive-foreground))]",
  high: "bg-[hsl(var(--unverified))] text-white",
  medium: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]",
  low: "bg-muted text-muted-foreground",
};

const Alerts = () => (
  <div className="min-h-screen bg-background">
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-12">
        <Link to="/" className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-foreground text-lg">Health Oracle</span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-body text-muted-foreground">
          <Link to="/sources" className="hover:text-foreground transition-colors">Sources</Link>
          <Link to="/alerts" className="text-foreground font-semibold">Alerts</Link>
          <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
          <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
        </div>
      </div>
    </nav>

    <div className="pt-20 pb-16 max-w-4xl mx-auto px-4">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 mb-3">
          <AlertTriangle className="w-5 h-5 text-[hsl(var(--misleading))]" />
          <span className="text-xs font-body font-bold tracking-widest uppercase text-[hsl(var(--misleading))]">Live Alerts</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">Health Alerts & Outbreaks</h1>
        <p className="text-muted-foreground font-body max-w-xl mx-auto">
          Real-time disease outbreak notices, public health advisories, and emergency declarations from trusted global sources.
        </p>
      </div>

      <div className="space-y-4">
        {alerts.map((alert, i) => (
          <motion.article
            key={alert.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.35 }}
            className="border border-border bg-card p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h2 className="font-display font-bold text-foreground text-lg leading-snug">{alert.title}</h2>
              <span className={`px-2.5 py-0.5 text-[10px] font-body font-bold uppercase tracking-wider shrink-0 ${severityStyles[alert.severity]}`}>
                {alert.severity}
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed mb-3">{alert.description}</p>
            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-body">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{alert.date}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{alert.region}</span>
              <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3" />{alert.category}</span>
              <span className="font-semibold text-foreground">{alert.source}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </div>
);

export default Alerts;
