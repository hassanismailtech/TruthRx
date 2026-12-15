import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";

interface HeroSearchProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

const HeroSearch = ({ onSearch, isLoading }: HeroSearchProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <section className="relative flex flex-col items-center justify-center px-4 pt-28 pb-12 border-b-2 border-foreground">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 text-center max-w-3xl"
      >
        <span className="inline-block text-xs font-body font-semibold tracking-widest uppercase text-primary mb-4">
          AI-Powered Health Verification
        </span>

        <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-4 text-foreground">
          Health Oracle
        </h1>

        <p className="text-muted-foreground text-base mb-8 max-w-xl mx-auto font-body leading-relaxed">
          Fact-check health claims against WHO databases, peer-reviewed journals,
          and verified public health sources in seconds.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto">
          <div className="relative border-2 border-foreground bg-card rounded-sm transition-all focus-within:border-primary">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='e.g. "Is ivermectin effective against COVID-19?"'
              className="w-full bg-transparent pl-12 pr-28 py-4 text-foreground placeholder:text-muted-foreground/60 font-body focus:outline-none text-sm"
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 bg-primary text-primary-foreground font-body font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isLoading ? "Checking…" : "Verify"}
            </button>
          </div>
        </form>

        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {["COVID-19", "Monkeypox", "Vaccine Safety", "Bird Flu H5N1"].map((tag) => (
            <button
              key={tag}
              onClick={() => { setQuery(tag); onSearch(tag); }}
              className="px-3 py-1 text-xs font-body font-medium text-muted-foreground border border-border hover:border-primary hover:text-primary transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSearch;
