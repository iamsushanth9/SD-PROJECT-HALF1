import { useAuth } from "@/context/AuthContext";
import DashboardCard from "@/components/DashboardCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { mockProjects, mockInvestments } from "@/services/api";
import { DollarSign, FolderKanban, TrendingUp, PieChart } from "lucide-react";
import { motion } from "framer-motion";

export default function InvestorDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name || "Investor"}</h1>
          <p className="text-muted-foreground">Monitor your portfolio and discover new opportunities.</p>
        </div>
        <Button onClick={() => navigate("/explore")}>
          Browse Opportunities
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Total Invested" value="$105K" icon={DollarSign} />
        <DashboardCard title="Active Projects" value="3" icon={FolderKanban} trend={8} />
        <DashboardCard title="Opportunities" value="24" icon={TrendingUp} />
        <DashboardCard title="Est. Returns" value="+11.7%" icon={PieChart} />
      </div>

      {/* Portfolio Overview */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Portfolio</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/portfolio")}>View Full Portfolio</Button>
        </div>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Project</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Amount</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Return</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {mockInvestments.map((inv, i) => (
                  <tr key={i} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{inv.project}</td>
                    <td className="px-4 py-3 tabular-nums">{inv.amount}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-xs font-medium">{inv.status}</span></td>
                    <td className="px-4 py-3 tabular-nums font-medium text-emerald-600">{inv.returnEstimate}</td>
                    <td className="px-4 py-3">
                      <Button variant="ghost" size="sm" onClick={() => navigate(`/project/${i + 1}`)}>View</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Investment Opportunities */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Top Opportunities</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/explore")}>View All</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockProjects.filter(p => p.fundingPercent < 80).slice(0, 3).map((p) => (
            <div key={p.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-elevated transition-all">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold">{p.title}</h4>
                  <p className="text-sm text-muted-foreground">by {p.founder}</p>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-secondary text-[10px] font-bold uppercase">{p.stage}</span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{p.description}</p>
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{p.fundingRaised} / {p.fundingTarget}</span>
                  <span className="font-bold tabular-nums">{p.fundingPercent}%</span>
                </div>
                <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${p.fundingPercent}%` }}
                    transition={{ duration: 1 }}
                    className="h-full gradient-primary rounded-full"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate(`/project/${p.id}`)}>Details</Button>
                <Button size="sm" className="flex-1" onClick={() => navigate(`/project/${p.id}`)}>Invest</Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { text: "Your investment in EcoTrack AI returned +12%", time: "1d ago" },
            { text: "FinFlow reached 90% funding milestone", time: "2d ago" },
            { text: "New opportunity: LegalMind seeking $250K", time: "3d ago" },
            { text: "AgriBot quarterly report available", time: "5d ago" },
          ].map((n, i) => (
            <div key={i} className="p-3 rounded-lg border border-border bg-card hover:bg-secondary/50 transition-colors">
              <p className="text-sm">{n.text}</p>
              <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
