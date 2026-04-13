import { mockNotifications } from "@/services/api";
import { Users, DollarSign, MessageSquare, Activity } from "lucide-react";

const iconMap: Record<string, typeof Users> = {
  contributor: Users,
  investment: DollarSign,
  message: MessageSquare,
  status: Activity,
};

export default function NotificationsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
      <div className="space-y-3">
        {mockNotifications.map((n) => {
          const Icon = iconMap[n.type] || Activity;
          return (
            <div key={n.id} className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:shadow-surface transition-shadow cursor-pointer">
              <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
