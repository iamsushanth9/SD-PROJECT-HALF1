import { useNavigate } from "react-router-dom";
import DashboardCard from "@/components/DashboardCard";
import { Button } from "@/components/ui/button";
import { mockProjects, mockInvestments } from "@/services/api";
import { DollarSign, TrendingUp, FolderKanban, PieChart, Eye } from "lucide-react";
import { motion } from "framer-motion";

export default function PortfolioPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1">Investment Portfolio</h1>
        <p className="text-muted-foreground">Track your investments and monitor returns.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Total Invested" value="$105K" icon={DollarSign} />
        <DashboardCard title="Active Projects" value="3" icon={FolderKanban} />
        <DashboardCard title="Avg. Return" value="+11.7%" icon={TrendingUp} />
        <DashboardCard title="Portfolio Value" value="$117K" icon={PieChart} />
      </div>

      {/* Portfolio Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="font-bold">My Investments</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Project</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Amount</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Return Est.</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockInvestments.map((inv, i) => (
                <tr key={i} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 font-medium">{inv.project}</td>
                  <td className="px-4 py-3 tabular-nums">{inv.amount}</td>
                  <td className="px-4 py-3 text-muted-foreground">{inv.date}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-xs font-medium">{inv.status}</span></td>
                  <td className="px-4 py-3 tabular-nums font-medium text-emerald-600">{inv.returnEstimate}</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/project/${i + 1}`)}>
                      <Eye className="h-3.5 w-3.5 mr-1" /> View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Available Opportunities */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Investment Opportunities</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/explore")}>View All</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockProjects.filter(p => p.fundingPercent < 80).map((p) => (
            <div key={p.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-elevated transition-all">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold">{p.title}</h4>
                  <p className="text-sm text-muted-foreground">by {p.founder}</p>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-secondary text-[10px] font-bold uppercase">{p.stage}</span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{p.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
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
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => navigate(`/project/${p.id}`)}>View</Button>
                <Button size="sm" className="flex-1" onClick={() => navigate(`/project/${p.id}`)}>Invest</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
