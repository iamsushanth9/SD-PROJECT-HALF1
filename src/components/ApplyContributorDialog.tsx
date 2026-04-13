import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { Users, CheckCircle } from "lucide-react";

interface ApplyContributorDialogProps {
  projectTitle: string;
  requiredSkills?: string[];
}

export default function ApplyContributorDialog({ projectTitle, requiredSkills = [] }: ApplyContributorDialogProps) {
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleApply = () => {
    setSubmitted(true);
    toast({
      title: "Application Submitted!",
      description: `Your application to ${projectTitle} has been sent to the founder.`,
    });
    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
      setMessage("");
      setSelectedSkills([]);
    }, 2000);
  };

  const handleClick = () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    setOpen(true);
  };

  return (
    <>
      <Button variant="outline" onClick={handleClick}>
        <Users className="mr-1.5 h-4 w-4" /> Apply as Contributor
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold">Application Sent!</h3>
              <p className="text-muted-foreground text-center text-sm">
                The founder of {projectTitle} will review your application and get back to you.
              </p>
            </div>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Apply to {projectTitle}</DialogTitle>
                <DialogDescription>
                  Tell the founder why you'd be a great fit for this project.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Your Name</label>
                  <input
                    type="text"
                    value={user?.name || ""}
                    readOnly
                    className="w-full h-10 px-3 rounded-lg border border-input bg-secondary/50 text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Matching Skills</label>
                  <div className="flex flex-wrap gap-2">
                    {requiredSkills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`px-3 py-1 rounded-lg border text-xs font-medium transition-all ${
                          selectedSkills.includes(skill)
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/30"
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Cover Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Describe your relevant experience and why you want to join this project..."
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Portfolio / LinkedIn URL (optional)</label>
                  <input
                    type="url"
                    className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={handleApply} disabled={!message.trim()}>
                  Submit Application
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
