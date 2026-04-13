import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface ProjectCardProps {
  id: string;
  title: string;
  founder: string;
  description: string;
  skills: string[];
  fundingPercent: number;
  stage: string;
  category?: string;
}

export default function ProjectCard({
  id,
  title,
  founder,
  description,
  skills,
  fundingPercent,
  stage,
}: ProjectCardProps) {
  const navigate = useNavigate();

  return (
    <div className="group relative rounded-xl border border-border bg-card p-5 hover:border-primary/30 hover:shadow-elevated transition-all cursor-pointer"
      onClick={() => navigate(`/project/${id}`)}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{title}</h4>
          <p className="text-sm text-muted-foreground">by {founder}</p>
        </div>
        <span className="px-2 py-1 rounded-md bg-secondary text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {stage}
        </span>
      </div>

      <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">{description}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {skills.slice(0, 4).map((skill) => (
          <span key={skill} className="px-2 py-0.5 rounded-md border border-border text-[11px] font-medium text-muted-foreground">
            {skill}
          </span>
        ))}
        {skills.length > 4 && (
          <span className="px-2 py-0.5 rounded-md bg-secondary text-[11px] font-medium text-muted-foreground">
            +{skills.length - 4}
          </span>
        )}
      </div>

      <div className="pt-3 border-t border-border">
        <div className="flex justify-between text-xs font-bold mb-1.5">
          <span className="text-muted-foreground">Funding Progress</span>
          <span className="tabular-nums">{fundingPercent}%</span>
        </div>
        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${fundingPercent}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full gradient-primary rounded-full"
          />
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={(e) => { e.stopPropagation(); navigate(`/project/${id}`); }}>
          View Details
        </Button>
      </div>
    </div>
  );
}
