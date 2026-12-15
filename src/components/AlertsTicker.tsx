import { AlertTriangle } from "lucide-react";

interface Alert {
  id: string;
  text: string;
  severity: "high" | "medium" | "low";
}

const alerts: Alert[] = [
  { id: "1", text: "🦠 H5N1 Bird Flu: New human cases reported in Southeast Asia — WHO monitoring", severity: "high" },
  { id: "2", text: "💉 Updated COVID-19 booster recommendations issued by CDC for 2026 season", severity: "medium" },
  { id: "3", text: "⚠️ Measles outbreak declared in 3 European countries — travel advisory active", severity: "high" },
  { id: "4", text: "🔬 New WHO guidance on antimicrobial resistance published", severity: "low" },
  { id: "5", text: "🏥 Mpox Clade Ib: Global health emergency status under review", severity: "medium" },
];

const AlertsTicker = () => {
  const doubled = [...alerts, ...alerts];

  return (
    <div className="border-b border-border bg-accent text-accent-foreground overflow-hidden py-2.5">
      <div className="flex items-center">
        <div className="shrink-0 flex items-center gap-2 px-4 border-r border-accent-foreground/20 mr-4">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-xs font-body font-bold tracking-wider uppercase whitespace-nowrap">
            Breaking
          </span>
        </div>
        <div className="flex animate-ticker">
          {doubled.map((alert, i) => (
            <span
              key={`${alert.id}-${i}`}
              className="whitespace-nowrap text-sm font-body mx-8"
            >
              {alert.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlertsTicker;
