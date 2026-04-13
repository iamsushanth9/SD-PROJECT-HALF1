import { useAuth } from "@/context/AuthContext";
import { mockInvestments, mockProjects } from "@/services/api";
import DashboardCard from "@/components/DashboardCard";
import { DollarSign, TrendingUp, FolderKanban, PieChart } from "lucide-react";

export default function InvestmentsPage() {
  const { user } = useAuth();
  const isInvestor = user?.role === "investor";

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">
        {isInvestor ? "Investment Portfolio" : "Funding Overview"}
      </h1>

      {isInvestor && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardCard title="Total Invested" value="$105K" icon={DollarSign} />
          <DashboardCard title="Active Projects" value="3" icon={FolderKanban} />
          <DashboardCard title="Avg. Return" value="+11.7%" icon={TrendingUp} />
          <DashboardCard title="Portfolio Value" value="$117K" icon={PieChart} />
        </div>
      )}

      {/* Investor: Portfolio Table */}
      {isInvestor && (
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Founder: Investor List */}
      {!isInvestor && (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="font-bold">Investors in My Projects</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Investor</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Project</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Amount</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {mockProjects.flatMap(p => (p.investors || []).map(inv => ({ ...inv, project: p.title }))).map((inv, i) => (
                  <tr key={i} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{inv.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{inv.project}</td>
                    <td className="px-4 py-3 tabular-nums">{inv.amount}</td>
                    <td className="px-4 py-3 text-muted-foreground">{inv.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
