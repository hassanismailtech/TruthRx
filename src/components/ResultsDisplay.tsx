import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, ShieldX, ExternalLink, BookOpen, Globe, MessageSquare, Building2 } from "lucide-react";

export type TrustLevel = "verified" | "unverified" | "misleading";
export type SourceType = "WHO" | "Journal" | "Social Media" | "News";

export interface VerificationResult {
  id: string;
  claim: string;
  verdict: string;
  trustLevel: TrustLevel;
  confidence: number;
  sources: {
    name: string;
    type: SourceType;
    url: string;
  }[];
  summary: string;
}

const trustConfig: Record<TrustLevel, { icon: typeof ShieldCheck; label: string; color: string }> = {
  verified: { icon: ShieldCheck, label: "Verified", color: "text-verified" },
  unverified: { icon: ShieldAlert, label: "Unverified", color: "text-unverified" },
  misleading: { icon: ShieldX, label: "Misleading", color: "text-misleading" },
};

const sourceIcons: Record<SourceType, typeof Globe> = {
  WHO: Building2,
  Journal: BookOpen,
  "Social Media": MessageSquare,
  News: Globe,
};

interface ResultsDisplayProps {
  results: VerificationResult[];
}

const ResultsDisplay = ({ results }: ResultsDisplayProps) => {
  if (!results.length) return null;

  return (
    <section className="max-w-3xl mx-auto px-4 pb-12">
      <h2 className="font-display text-2xl font-bold text-foreground mb-1">
        Verification Results
      </h2>
      <div className="w-16 h-0.5 bg-primary mb-6" />

      <div className="space-y-6">
        {results.map((result, i) => {
          const config = trustConfig[result.trustLevel];
          const Icon = config.icon;

          return (
            <motion.article
              key={result.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.35 }}
              className="border border-border bg-card p-6 rounded-sm"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-display font-semibold text-foreground text-lg leading-snug">
                  {result.claim}
                </h3>
                <span className={`flex items-center gap-1.5 px-3 py-1 text-xs font-body font-bold uppercase tracking-wide shrink-0 ${
                  result.trustLevel === "verified" ? "badge-verified" : 
                  result.trustLevel === "unverified" ? "badge-unverified" : "badge-misleading"
                }`}>
                  <Icon className="w-3.5 h-3.5" />
                  {config.label}
                </span>
              </div>

              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
                {result.summary}
              </p>

              {/* Confidence */}
              <div className="mb-4">
                <div className="flex justify-between text-xs font-body text-muted-foreground mb-1">
                  <span>Confidence</span>
                  <span className="font-semibold text-foreground">{result.confidence}%</span>
                </div>
                <div className="h-1.5 bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.confidence}%` }}
                    transition={{ delay: i * 0.08 + 0.2, duration: 0.5 }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>

              {/* Sources */}
              <div className="flex flex-wrap gap-2">
                {result.sources.map((source) => {
                  const SIcon = sourceIcons[source.type];
                  return (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border text-xs font-body text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
                    >
                      <SIcon className="w-3.5 h-3.5" />
                      {source.name}
                      <ExternalLink className="w-3 h-3 opacity-40" />
                    </a>
                  );
                })}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default ResultsDisplay;
