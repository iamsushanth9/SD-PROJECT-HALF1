import { LucideIcon } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
}

export default function DashboardCard({ title, value, icon: Icon, trend }: DashboardCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-surface hover:shadow-elevated transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <h4 className="text-3xl font-bold tracking-tight tabular-nums">{value}</h4>
        {trend !== undefined && (
          <span className={`text-xs font-bold ${trend >= 0 ? "text-emerald-600" : "text-destructive"}`}>
            {trend >= 0 ? "+" : ""}{trend}%
          </span>
        )}
      </div>
    </div>
  );
}
