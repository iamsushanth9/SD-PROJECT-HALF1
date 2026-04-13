import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import axios from "axios";

const categories = ["CleanTech", "HealthTech", "EdTech", "FinTech", "AgriTech", "LegalTech", "SaaS", "Other"];
const stageOptions = ["Idea", "Prototype", "MVP"];

export default function CreateProjectPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [skills, setSkills] = useState("");
  const [funding, setFunding] = useState("");
  const [stage, setStage] = useState("");
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleGenerate = () => {
    if (!description.trim()) {
      toast({ title: "Enter description first" });
      return;
    }

    setGenerating(true);
    setTimeout(() => {
      setDescription(prev => prev + "\n\nProblem...\nSolution...\nMarket...");
      setGenerating(false);
    }, 1500);
  };

  // 🔥 MAIN FUNCTION (IMPORTANT)
  const handlePublish = async () => {
    if (!title || !description || !category || !stage) {
      toast({
        title: "Missing Fields",
        description: "Fill all required fields",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);

      const userId = localStorage.getItem("userId");

      console.log("USER ID:", userId); // debug

      await axios.post("http://localhost:5000/create-project", {
        founderId: userId, // 🔥 IMPORTANT
        title,
        category,
        skills: skills.split(",").map(s => s.trim()), // array
        funding,
        stage,
        description,
      });

      toast({
        title: "Project Created 🎉",
        description: `${title} added successfully`,
      });

      navigate("/dashboard");

    } catch (err) {
      console.error(err);

      toast({
        title: "Error",
        description: "Failed to create project",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-1">Create New Project</h1>
        <p className="text-muted-foreground">Share your startup idea</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">

          <input
            type="text"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full h-10 px-3 border rounded-lg"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full h-10 px-3 border rounded-lg"
          >
            <option value="">Select category</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>

          <input
            type="text"
            placeholder="Skills (React, Python)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full h-10 px-3 border rounded-lg"
          />

          <input
            type="text"
            placeholder="Funding"
            value={funding}
            onChange={(e) => setFunding(e.target.value)}
            className="w-full h-10 px-3 border rounded-lg"
          />

          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="w-full h-10 px-3 border rounded-lg"
          >
            <option value="">Select stage</option>
            {stageOptions.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="space-y-4">
          <textarea
            rows={10}
            placeholder="Describe idea..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
          />

          <Button onClick={handleGenerate} disabled={generating}>
            {generating ? "Generating..." : "Generate AI"}
          </Button>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => navigate("/dashboard")}>
          Cancel
        </Button>

        <Button onClick={handlePublish} disabled={loading}>
          {loading ? "Publishing..." : "Publish Project"}
        </Button>
      </div>
    </div>
  );
}