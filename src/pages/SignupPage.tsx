import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Zap, Users, DollarSign, Mail, Lock, User } from "lucide-react";

type UserRole = "founder" | "contributor" | "investor";

const roles: { value: UserRole; label: string; desc: string; icon: typeof Zap }[] = [
  { value: "founder", label: "Founder", desc: "Post ideas, build teams, raise funding", icon: Zap },
  { value: "contributor", label: "Contributor", desc: "Discover projects, apply your skills", icon: Users },
  { value: "investor", label: "Investor", desc: "Fund startups", icon: DollarSign },
];

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<UserRole>("founder");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/signup", {
        fullName: name,   // ✅ FIXED
        email,
        password,
        role
      });

      console.log(res.data);
      alert(res.data.message);

      navigate("/login"); // ✅ go to login after signup

    } catch (err) {
      console.error("Signup error:", err);
      alert("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Create your account</h1>
        </div>

        <div className="rounded-xl border p-6">
          
          {/* Role Selection */}
          <div className="mb-6">
            <label className="text-sm font-medium mb-3 block">I am a...</label>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRole(r.value)}
                  className={`p-3 border rounded ${
                    role === r.value ? "border-blue-500" : ""
                  }`}
                >
                  <r.icon className="h-5 w-5 mx-auto mb-1" />
                  <p>{r.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSignup} className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-2 border"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-2 border"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-2 border"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full p-2 border"
            />

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating..." : "Create Account"}
            </Button>

          </form>

          <p className="text-center mt-4">
            Already have an account? <Link to="/login">Login</Link>
          </p>

        </div>
      </div>
    </div>
  );
}