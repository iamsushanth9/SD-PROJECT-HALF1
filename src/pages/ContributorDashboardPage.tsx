import { useAuth } from "@/context/AuthContext";
import DashboardCard from "@/components/DashboardCard";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { mockProjects } from "@/services/api";
import { FolderKanban, Briefcase, Users, MessageSquare, Upload, FileText } from "lucide-react";

export default function ContributorDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.fullName || "Contributor"}</h1>
          <p className="text-muted-foreground">Discover projects and grow your portfolio.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate("/resume-upload")}>
            <Upload className="mr-1 h-4 w-4" /> Upload Resume
          </Button>
          <Button onClick={() => navigate("/explore")}>
            Explore Projects
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Applied Projects" value="5" icon={FolderKanban} trend={2} />
        <DashboardCard title="Active Projects" value="3" icon={Briefcase} />
        <DashboardCard title="Skills Matched" value="12" icon={Users} />
        <DashboardCard title="Messages" value="4" icon={MessageSquare} />
      </div>

      {/* Resume Status */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">Resume & Skills Profile</h3>
              <p className="text-sm text-muted-foreground">Your skills are matched with 12 projects</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => navigate("/resume-upload")}>Update Resume</Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/profile")}>View Profile</Button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {["React", "TypeScript", "Python", "Node.js", "PostgreSQL", "Docker"].map(s => (
            <span key={s} className="px-3 py-1 rounded-lg border border-primary/20 bg-primary/5 text-sm font-medium text-primary">{s}</span>
          ))}
        </div>
      </div>

      {/* Recommended Projects */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Recommended Projects</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/explore")}>View All</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockProjects.slice(0, 3).map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
      </div>

      {/* Applied Projects */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">My Applications</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/my-applications")}>View All</Button>
        </div>
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Project</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Applied</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { project: "EcoTrack AI", status: "Accepted", date: "2026-03-01", statusClass: "bg-emerald-100 text-emerald-700" },
                  { project: "HealthSync", status: "Pending", date: "2026-03-10", statusClass: "bg-amber-100 text-amber-700" },
                  { project: "FinFlow", status: "Pending", date: "2026-03-14", statusClass: "bg-amber-100 text-amber-700" },
                ].map((app, i) => (
                  <tr key={i} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{app.project}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${app.statusClass}`}>{app.status}</span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{app.date}</td>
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
    </div>
  );
}
