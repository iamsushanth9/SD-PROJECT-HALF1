import { Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

export default function Footer() {
  const handleExternalLink = (name: string) => {
    toast({ title: name, description: `${name} page will be available soon.` });
  };

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 lg:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
              <div className="h-7 w-7 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground text-xs font-black">CB</div>
              CollabBridge
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The bridge between visionaries, builders, and backers.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Platform</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <Link to="/explore" className="block hover:text-foreground transition-colors">Explore Projects</Link>
              <Link to="/about" className="block hover:text-foreground transition-colors">About</Link>
              <Link to="/signup" className="block hover:text-foreground transition-colors">Sign Up</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Legal</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <button onClick={() => handleExternalLink("Privacy Policy")} className="block hover:text-foreground transition-colors">Privacy Policy</button>
              <button onClick={() => handleExternalLink("Terms of Service")} className="block hover:text-foreground transition-colors">Terms of Service</button>
              <button onClick={() => handleExternalLink("Contact")} className="block hover:text-foreground transition-colors">Contact</button>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Connect</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <button onClick={() => handleExternalLink("Twitter")} className="block hover:text-foreground transition-colors">Twitter</button>
              <button onClick={() => handleExternalLink("LinkedIn")} className="block hover:text-foreground transition-colors">LinkedIn</button>
              <button onClick={() => handleExternalLink("GitHub")} className="block hover:text-foreground transition-colors">GitHub</button>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © 2026 CollabBridge. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
