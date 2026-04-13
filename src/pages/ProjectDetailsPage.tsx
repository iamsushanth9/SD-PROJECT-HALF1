import { useParams } from "react-router-dom";
import { mockProjects } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import { Users, DollarSign, Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import ApplyContributorDialog from "@/components/ApplyContributorDialog";
import InvestDialog from "@/components/InvestDialog";
import { useNavigate } from "react-router-dom";

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const project = mockProjects.find((p) => p.id === id) || mockProjects[0];
  const role = user?.role;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded-md bg-secondary text-xs font-bold uppercase tracking-wider text-muted-foreground">{project.stage}</span>
              <span className="px-2 py-0.5 rounded-md bg-primary/10 text-xs font-medium text-primary">{project.category}</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{project.title}</h1>
            <p className="text-muted-foreground">by {project.founder}</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {/* Show role-appropriate buttons */}
            {(!isLoggedIn || role === "contributor") && (
              <ApplyContributorDialog projectTitle={project.title} requiredSkills={project.skills} />
            )}
            {(!isLoggedIn || role === "investor") && (
              <InvestDialog
                projectTitle={project.title}
                fundingTarget={project.fundingTarget}
                fundingRaised={project.fundingRaised}
                fundingPercent={project.fundingPercent}
              />
            )}
            {role === "founder" && (
              <>
                <Button variant="outline" onClick={() => navigate("/chat")}>
                  <MessageSquare className="mr-1.5 h-4 w-4" /> Team Chat
                </Button>
                <Button onClick={() => navigate(`/create-project`)}>Edit Project</Button>
              </>
            )}
          </div>
        </div>

        {/* Funding bar */}
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex justify-between text-sm font-medium mb-2">
            <span>{project.fundingRaised} raised</span>
            <span className="text-muted-foreground">of {project.fundingTarget}</span>
          </div>
          <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${project.fundingPercent}%` }}
              transition={{ duration: 1 }}
              className="h-full gradient-primary rounded-full"
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2 tabular-nums">{project.fundingPercent}% funded • {project.contributors} contributors</p>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {[
            { title: "Problem", content: project.problem },
            { title: "Solution", content: project.solution },
            { title: "Market Opportunity", content: project.market },
          ].map((s) => (
            <div key={s.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.content}</p>
            </div>
          ))}

          {/* Tech Stack */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-bold text-lg mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack?.map((t) => (
                <span key={t} className="px-3 py-1 rounded-lg border border-border text-sm font-medium">{t}</span>
              ))}
            </div>
          </div>

          {/* Skills Required */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-bold text-lg mb-3">Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {project.skills?.map((s) => (
                <span key={s} className="px-3 py-1 rounded-lg border border-primary/20 bg-primary/5 text-sm font-medium text-primary">{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Team */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Users className="h-4 w-4" /> Team</h3>
            <div className="space-y-3">
              {project.team?.map((m) => (
                <div key={m.name} className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold">{m.avatar}</div>
                  <div>
                    <p className="text-sm font-medium">{m.name}</p>
                    <p className="text-xs text-muted-foreground">{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Investors */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><DollarSign className="h-4 w-4" /> Investors</h3>
            {project.investors && project.investors.length > 0 ? (
              <div className="space-y-3">
                {project.investors.map((inv) => (
                  <div key={inv.name} className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">{inv.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" /> {inv.date}</p>
                    </div>
                    <span className="text-sm font-bold tabular-nums">{inv.amount}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No investors yet. Be the first!</p>
            )}
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm" onClick={() => navigate("/chat")}>
                <MessageSquare className="mr-2 h-4 w-4" /> Message Team
              </Button>
              {(!isLoggedIn || role === "contributor") && (
                <ApplyContributorDialog projectTitle={project.title} requiredSkills={project.skills} />
              )}
              {(!isLoggedIn || role === "investor") && (
                <InvestDialog
                  projectTitle={project.title}
                  fundingTarget={project.fundingTarget}
                  fundingRaised={project.fundingRaised}
                  fundingPercent={project.fundingPercent}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
