import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Eye, MessageSquare, Clock, CheckCircle, XCircle } from "lucide-react";

const mockApplications = [
  { id: "1", project: "EcoTrack AI", founder: "Sarah Chen", status: "accepted", appliedDate: "2026-03-01", lastMessage: "Welcome aboard! Let's schedule an onboarding call." },
  { id: "2", project: "HealthSync", founder: "Dr. Michael Torres", status: "pending", appliedDate: "2026-03-10", lastMessage: "Application under review" },
  { id: "4", project: "FinFlow", founder: "Robert Kim", status: "pending", appliedDate: "2026-03-14", lastMessage: "We'll get back to you soon" },
  { id: "5", project: "AgriBot", founder: "Priya Sharma", status: "rejected", appliedDate: "2026-02-20", lastMessage: "Position has been filled. Thank you for your interest." },
];

const statusConfig = {
  accepted: { label: "Accepted", icon: CheckCircle, className: "bg-emerald-100 text-emerald-700" },
  pending: { label: "Pending", icon: Clock, className: "bg-amber-100 text-amber-700" },
  rejected: { label: "Rejected", icon: XCircle, className: "bg-red-100 text-red-700" },
};

export default function MyApplicationsPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1">My Applications</h1>
        <p className="text-muted-foreground">Track the status of your project applications.</p>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Project</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Founder</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Applied</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Last Message</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockApplications.map((app) => {
                const status = statusConfig[app.status as keyof typeof statusConfig];
                const StatusIcon = status.icon;
                return (
                  <tr key={app.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{app.project}</td>
                    <td className="px-4 py-3 text-muted-foreground">{app.founder}</td>
                    <td className="px-4 py-3 text-muted-foreground">{app.appliedDate}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${status.className}`}>
                        <StatusIcon className="h-3 w-3" /> {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground max-w-[200px] truncate">{app.lastMessage}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => navigate(`/project/${app.id}`)}>
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => navigate("/chat")}>
                          <MessageSquare className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
