import { useState, useCallback } from "react";
import HeroSearch from "@/components/HeroSearch";
import AlertsTicker from "@/components/AlertsTicker";
import ResultsDisplay, { VerificationResult } from "@/components/ResultsDisplay";
import TrustSources from "@/components/TrustSources";
import SearchHistory, { HistoryEntry } from "@/components/SearchHistory";
import { Activity, Github, Linkedin, Globe } from "lucide-react";
import { Link } from "react-router-dom";

// Mock results for demo
const mockResults: Record<string, VerificationResult[]> = {
  default: [
    {
      id: "1",
      claim: "Claim requires verification against current evidence",
      verdict: "Mixed evidence found",
      trustLevel: "unverified",
      confidence: 62,
      sources: [
        { name: "WHO Database", type: "WHO", url: "https://www.who.int" },
        { name: "PubMed Central", type: "Journal", url: "https://pubmed.ncbi.nlm.nih.gov" },
      ],
      summary:
        "Current evidence from peer-reviewed sources shows mixed results. WHO has not issued a definitive statement on this specific claim. Further research is recommended before drawing conclusions.",
    },
    {
      id: "2",
      claim: "Related public health advisory",
      verdict: "Verified by WHO",
      trustLevel: "verified",
      confidence: 94,
      sources: [
        { name: "WHO Official", type: "WHO", url: "https://www.who.int" },
        { name: "The Lancet", type: "Journal", url: "https://www.thelancet.com" },
        { name: "Reuters Health", type: "News", url: "https://www.reuters.com/business/healthcare-pharmaceuticals" },
      ],
      summary:
        "This claim has been confirmed by multiple authoritative sources including the World Health Organization and peer-reviewed publications in The Lancet.",
    },
  ],
  "COVID-19": [
    {
      id: "c1",
      claim: "COVID-19 vaccines are safe and effective",
      verdict: "Verified",
      trustLevel: "verified",
      confidence: 97,
      sources: [
        { name: "WHO", type: "WHO", url: "https://www.who.int/emergencies/diseases/novel-coronavirus-2019/covid-19-vaccines" },
        { name: "NEJM", type: "Journal", url: "https://www.nejm.org" },
        { name: "CDC", type: "WHO", url: "https://www.cdc.gov/coronavirus" },
      ],
      summary:
        "Extensive clinical trials and real-world data from billions of administered doses confirm COVID-19 vaccines significantly reduce severe illness, hospitalization, and death.",
    },
  ],
  "Vaccine Safety": [
    {
      id: "v1",
      claim: "Vaccines cause autism",
      verdict: "Debunked",
      trustLevel: "misleading",
      confidence: 99,
      sources: [
        { name: "WHO Fact Sheet", type: "WHO", url: "https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization" },
        { name: "BMJ Study", type: "Journal", url: "https://www.bmj.com" },
        { name: "Twitter Claims", type: "Social Media", url: "https://twitter.com" },
      ],
      summary:
        "This claim has been thoroughly debunked. The original 1998 study was retracted due to fraud. Multiple large-scale studies involving millions of children found no link between vaccines and autism.",
    },
  ],
};

const Index = () => {
  const [results, setResults] = useState<VerificationResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const handleSearch = useCallback((query: string) => {
    setIsLoading(true);
    setTimeout(() => {
      const res = mockResults[query] || mockResults.default;
      setResults(res);
      setIsLoading(false);
      setHistory((prev) => [
        { query, timestamp: new Date(), resultCount: res.length },
        ...prev.filter((h) => h.query !== query).slice(0, 9),
      ]);
    }, 1200);
  }, []);

  const handleClearHistory = useCallback(() => setHistory([]), []);

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-12">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-foreground text-lg">Health Oracle</span>
          </div>
          <div className="flex items-center gap-5 text-sm font-body text-muted-foreground">
            <Link to="/sources" className="hidden sm:inline hover:text-foreground transition-colors">Sources</Link>
            <Link to="/alerts" className="hidden sm:inline hover:text-foreground transition-colors">Alerts</Link>
            <Link to="/about" className="hidden sm:inline hover:text-foreground transition-colors">About</Link>
            <Link to="/contact" className="hidden sm:inline hover:text-foreground transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      <div className="pt-12">
        <HeroSearch onSearch={handleSearch} isLoading={isLoading} />
        <AlertsTicker />

        <div className="py-6">
          <ResultsDisplay results={results} />
        </div>

        <SearchHistory history={history} onSelect={handleSearch} onClear={handleClearHistory} />
        <TrustSources />

        {/* Developer / Creator Info */}
        <footer className="border-t-2 border-foreground">
          <div className="max-w-6xl mx-auto px-4 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-display font-bold text-foreground text-lg mb-2">Health Oracle</h4>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  AI-powered health misinformation detection. Cross-references claims against WHO, CDC, PubMed, and verified news sources.
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground mb-2">Built By</h4>
                <p className="text-sm font-body text-foreground font-medium">Hassan Oladipupo Ismail</p>
                <p className="text-xs text-muted-foreground font-body mt-1">
                  Digital Health Innovator · Frontend Web Developer
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  Founder, Webibyte &amp; HIT² Lab (Health Tech)
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  Lagos, Nigeria
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <a href="https://github.com/hassanismailtech" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="https://linkedin.com/in/hassanismailtech" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="https://medium.com/@hassanismailtech" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground mb-2">Disclaimer</h4>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">
                  Health Oracle uses AI to cross-reference claims. Always consult qualified healthcare professionals for medical decisions. This tool is for informational purposes only.
                </p>
              </div>
            </div>
            <div className="border-t border-border mt-8 pt-4 text-center">
              <p className="text-xs text-muted-foreground font-body">
                © {new Date().getFullYear()} Health Oracle by HassanIsmailTech. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
