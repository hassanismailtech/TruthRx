import { Clock, X, ChevronRight } from "lucide-react";

export interface HistoryEntry {
  query: string;
  timestamp: Date;
  resultCount: number;
}

interface SearchHistoryProps {
  history: HistoryEntry[];
  onSelect: (query: string) => void;
  onClear: () => void;
}

const SearchHistory = ({ history, onSelect, onClear }: SearchHistoryProps) => {
  if (!history.length) return null;

  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <h3 className="font-display text-lg font-semibold text-foreground">Recent Searches</h3>
        </div>
        <button
          onClick={onClear}
          className="text-xs font-body text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
        >
          <X className="w-3 h-3" />
          Clear
        </button>
      </div>
      <div className="divide-y divide-border border border-border rounded-lg bg-card overflow-hidden">
        {history.map((entry, i) => (
          <button
            key={`${entry.query}-${i}`}
            onClick={() => onSelect(entry.query)}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors text-left group"
          >
            <div className="flex-1 min-w-0">
              <p className="font-body text-sm font-medium text-foreground truncate">
                {entry.query}
              </p>
              <p className="text-xs text-muted-foreground font-body mt-0.5">
                {entry.resultCount} result{entry.resultCount !== 1 ? "s" : ""} ·{" "}
                {formatTimeAgo(entry.timestamp)}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 ml-2" />
          </button>
        ))}
      </div>
    </section>
  );
};

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default SearchHistory;
