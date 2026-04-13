import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle, X, Code, Briefcase, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const mockExtractedData = {
  skills: ["React", "TypeScript", "Python", "Node.js", "PostgreSQL", "Docker", "AWS", "TensorFlow"],
  experience: [
    { title: "Senior Full-Stack Developer", company: "TechCorp Inc.", duration: "2023 - Present", desc: "Led a team of 5 engineers building SaaS products." },
    { title: "Software Engineer", company: "StartupXYZ", duration: "2021 - 2023", desc: "Built microservices architecture handling 1M+ daily requests." },
  ],
  education: [
    { degree: "B.S. Computer Science", school: "Stanford University", year: "2021" },
    { degree: "Machine Learning Certificate", school: "Coursera / Stanford Online", year: "2022" },
  ],
};

export default function ResumeUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [extracted, setExtracted] = useState(false);
  const navigate = useNavigate();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };

  const processFile = (f: File) => {
    setFile(f);
    setUploading(true);
    setExtracted(false);
    setTimeout(() => {
      setUploading(false);
      setExtracted(true);
    }, 2000);
  };

  const removeFile = () => {
    setFile(null);
    setExtracted(false);
    setUploading(false);
  };

  const handleSaveToProfile = () => {
    toast({
      title: "Skills Saved to Profile!",
      description: "Your extracted skills and experience have been saved. You'll now be matched with relevant projects.",
    });
    setTimeout(() => navigate("/profile"), 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1">Resume Upload</h1>
        <p className="text-muted-foreground">Upload your resume and let AI extract your skills for better project matching.</p>
      </div>

      {/* Upload Area */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`relative rounded-xl border-2 border-dashed p-12 text-center transition-all ${
          dragActive
            ? "border-primary bg-primary/5"
            : file
            ? "border-primary/30 bg-primary/5"
            : "border-border hover:border-primary/30 hover:bg-secondary/30"
        }`}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="h-12 w-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
            <p className="font-medium">Analyzing resume with AI...</p>
            <p className="text-sm text-muted-foreground">Extracting skills, experience, and education</p>
          </div>
        ) : file ? (
          <div className="flex items-center justify-center gap-3">
            <FileText className="h-8 w-8 text-primary" />
            <div className="text-left">
              <p className="font-medium">{file.name}</p>
              <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
            <Button variant="ghost" size="icon" onClick={removeFile} className="ml-2">
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="h-14 w-14 rounded-xl bg-secondary flex items-center justify-center">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium">Drag & drop your resume here</p>
              <p className="text-sm text-muted-foreground mt-1">or click to browse (PDF, DOCX)</p>
            </div>
            <label>
              <Button variant="outline" className="mt-2 cursor-pointer" asChild>
                <span>Browse Files</span>
              </Button>
              <input type="file" accept=".pdf,.docx,.doc" className="hidden" onChange={handleFileChange} />
            </label>
          </div>
        )}
      </div>

      {/* Extracted Data */}
      <AnimatePresence>
        {extracted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2 text-emerald-600">
              <CheckCircle className="h-5 w-5" />
              <span className="font-semibold">Resume analyzed successfully!</span>
            </div>

            {/* Skills */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <Code className="h-4 w-4 text-primary" /> Extracted Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {mockExtractedData.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 rounded-lg border border-primary/20 bg-primary/5 text-sm font-medium text-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" /> Experience
              </h3>
              <div className="space-y-4">
                {mockExtractedData.experience.map((exp, i) => (
                  <div key={i} className="p-4 rounded-lg bg-secondary/50">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{exp.title}</p>
                        <p className="text-sm text-muted-foreground">{exp.company}</p>
                      </div>
                      <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">{exp.duration}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary" /> Education
              </h3>
              <div className="space-y-3">
                {mockExtractedData.education.map((edu, i) => (
                  <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-secondary/50">
                    <div>
                      <p className="font-medium text-sm">{edu.degree}</p>
                      <p className="text-xs text-muted-foreground">{edu.school}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={removeFile}>Upload Different Resume</Button>
              <Button onClick={handleSaveToProfile}>Save to Profile</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
