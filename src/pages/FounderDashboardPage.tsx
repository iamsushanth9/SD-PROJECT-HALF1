import { useAuth } from "@/context/AuthContext";
import DashboardCard from "@/components/DashboardCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { FolderKanban, Users, DollarSign, MessageSquare, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import axios from "axios";

export default function FounderDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const handleAcceptApplicant = (name: string, project: string) => {
    toast({
      title: "Applicant Accepted!",
      description: `${name} has been accepted to ${project}. They will be notified.`,
    });
  };

  // 🔥 FETCH PROJECTS FROM BACKEND
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const userId = localStorage.getItem("userId");

        const res = await axios.get(
          `http://localhost:5000/my-projects/${userId}`
        );

        setProjects(res.data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {user?.fullName || "Founder"}
          </h1>
          <p className="text-muted-foreground">
            Manage your projects, contributors, and funding.
          </p>
        </div>
        <Button onClick={() => navigate("/create-project")}>
          <Plus className="mr-1 h-4 w-4" /> Create Project
        </Button>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Active Projects" value={projects.length.toString()} icon={FolderKanban} />
        <DashboardCard title="Total Funding" value="$--" icon={DollarSign} />
        <DashboardCard title="Contributors" value="--" icon={Users} />
        <DashboardCard title="Messages" value="--" icon={MessageSquare} />
      </div>

      {/* MY PROJECTS TABLE */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">My Projects</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate("/my-projects")}>
            View All
          </Button>
        </div>

        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left px-4 py-3">Project Name</th>
                  <th className="text-left px-4 py-3">Category</th>
                  <th className="text-left px-4 py-3">Funding</th>
                  <th className="text-left px-4 py-3">Stage</th>
                  <th className="text-left px-4 py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6">
                      Loading...
                    </td>
                  </tr>
                ) : projects.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6">
                      No projects yet 🚀
                    </td>
                  </tr>
                ) : (
                  projects.slice(0, 4).map((p) => (
                    <tr
                      key={p._id}
                      className="border-b border-border hover:bg-secondary/30 transition"
                    >
                      <td className="px-4 py-3 font-medium">{p.title}</td>
                      <td className="px-4 py-3">{p.category}</td>
                      <td className="px-4 py-3">{p.funding}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-md bg-secondary text-xs">
                          {p.stage}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => navigate(`/project/${p._id}`)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* RECENT APPLICANTS (UNCHANGED UI) */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Recent Applicants</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: "Aisha Patel", project: "HealthSync", skills: ["Solidity", "React"], time: "2h ago" },
            { name: "Tom Nguyen", project: "AgriBot", skills: ["Python", "ROS"], time: "5h ago" },
            { name: "Emily Zhang", project: "EcoTrack AI", skills: ["TensorFlow", "Python"], time: "1d ago" },
          ].map((applicant, i) => (
            <div key={i} className="rounded-xl border bg-card p-4">
              <div className="mb-3">
                <p className="font-semibold text-sm">{applicant.name}</p>
                <p className="text-xs text-muted-foreground">
                  Applied to {applicant.project} • {applicant.time}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {applicant.skills.map((s) => (
                  <span key={s} className="px-2 py-0.5 border text-[11px]">
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => navigate("/profile")}>
                  View
                </Button>
                <Button size="sm" onClick={() => handleAcceptApplicant(applicant.name, applicant.project)}>
                  Accept
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RECENT ACTIVITY */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Recent Activity</h2>

        <div className="space-y-3">
          {[
            { text: "Aisha applied to HealthSync", time: "2h ago" },
            { text: "Investment received", time: "5h ago" },
            { text: "New message", time: "1d ago" },
          ].map((n, i) => (
            <div key={i} className="p-3 border rounded-lg">
              <p className="text-sm">{n.text}</p>
              <p className="text-xs text-muted-foreground">{n.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}