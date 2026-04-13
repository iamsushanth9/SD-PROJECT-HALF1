import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { toast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { user } = useAuth();
  const role = user?.role || "founder";

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [bio, setBio] = useState("Passionate about building innovative solutions.");

  const [projects, setProjects] = useState<any[]>([]); // 🔥 NEW

  // 🔥 FETCH PROJECTS
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const userId = localStorage.getItem("userId");

        const res = await axios.get(
          `http://localhost:5000/my-projects/${userId}`
        );

        setProjects(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProjects();
  }, []);

  const handleSave = () => {
    setEditing(false);
    toast({ title: "Profile Updated" });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Profile</h1>

      {/* PROFILE CARD */}
      <div className="border p-6 rounded-xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 rounded-full bg-purple-500 text-white flex items-center justify-center text-xl font-bold">
            {user?.fullName?.charAt(0) || "U"} {/* ✅ FIX */}
          </div>

          <div>
            <h2 className="text-xl font-bold">{name}</h2>
            <p className="text-sm text-gray-500">{email}</p>
            <p className="text-xs mt-1">{role}</p>
          </div>
        </div>

        <p className="text-sm">{bio}</p>
      </div>

      {/* 🔥 FOUNDER PROJECTS (REAL DATA) */}
      {role === "founder" && (
        <div className="border p-6 rounded-xl space-y-3">
          <h3 className="font-bold text-lg">Projects Created</h3>

          {projects.length === 0 ? (
            <p>No projects yet 🚀</p>
          ) : (
            projects.map((p) => (
              <div
                key={p._id}
                className="p-3 border rounded-lg text-sm font-medium"
              >
                {p.title}
              </div>
            ))
          )}
        </div>
      )}

      <div className="flex justify-end">
        <Button onClick={() => setEditing(!editing)}>
          {editing ? "Save" : "Edit Profile"}
        </Button>
      </div>
    </div>
  );
}