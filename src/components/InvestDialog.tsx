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
import { DollarSign, CheckCircle, AlertTriangle } from "lucide-react";

interface InvestDialogProps {
  projectTitle: string;
  fundingTarget: string;
  fundingRaised: string;
  fundingPercent: number;
}

const investmentTiers = [
  { label: "$1,000", value: 1000 },
  { label: "$5,000", value: 5000 },
  { label: "$10,000", value: 10000 },
  { label: "$25,000", value: 25000 },
  { label: "$50,000", value: 50000 },
  { label: "Custom", value: 0 },
];

export default function InvestDialog({ projectTitle, fundingTarget, fundingRaised, fundingPercent }: InvestDialogProps) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState<"amount" | "confirm">("amount");

  const finalAmount = isCustom ? Number(customAmount) : amount;

  const handleClick = () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    setOpen(true);
  };

  const handleConfirm = () => {
    setSubmitted(true);
    toast({
      title: "Investment Submitted!",
      description: `You've committed $${finalAmount?.toLocaleString()} to ${projectTitle}.`,
    });
    setTimeout(() => {
      setOpen(false);
      setSubmitted(false);
      setAmount(null);
      setCustomAmount("");
      setIsCustom(false);
      setStep("amount");
    }, 2500);
  };

  const resetDialog = () => {
    setAmount(null);
    setCustomAmount("");
    setIsCustom(false);
    setSubmitted(false);
    setStep("amount");
  };

  return (
    <>
      <Button onClick={handleClick}>
        <DollarSign className="mr-1.5 h-4 w-4" /> Invest in Project
      </Button>
      <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) resetDialog(); }}>
        <DialogContent className="sm:max-w-lg">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold">Investment Confirmed!</h3>
              <p className="text-muted-foreground text-center text-sm">
                Your ${finalAmount?.toLocaleString()} investment in {projectTitle} has been recorded.
                You can track it in your portfolio.
              </p>
            </div>
          ) : step === "amount" ? (
            <>
              <DialogHeader>
                <DialogTitle>Invest in {projectTitle}</DialogTitle>
                <DialogDescription>
                  Choose your investment amount. {fundingRaised} of {fundingTarget} raised ({fundingPercent}% funded).
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="rounded-lg bg-secondary/50 p-3">
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium">{fundingRaised} raised</span>
                    <span className="text-muted-foreground">{fundingTarget} goal</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full gradient-primary rounded-full" style={{ width: `${fundingPercent}%` }} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Amount</label>
                  <div className="grid grid-cols-3 gap-2">
                    {investmentTiers.map((tier) => (
                      <button
                        key={tier.label}
                        type="button"
                        onClick={() => {
                          if (tier.value === 0) {
                            setIsCustom(true);
                            setAmount(null);
                          } else {
                            setIsCustom(false);
                            setAmount(tier.value);
                          }
                        }}
                        className={`p-3 rounded-xl border text-center text-sm font-semibold transition-all ${
                          (tier.value === 0 && isCustom) || (!isCustom && amount === tier.value)
                            ? "border-primary bg-primary/5 ring-2 ring-primary/20 text-primary"
                            : "border-border hover:border-primary/30 text-foreground"
                        }`}
                      >
                        {tier.label}
                      </button>
                    ))}
                  </div>
                </div>
                {isCustom && (
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Custom Amount ($)</label>
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Enter amount"
                      min={100}
                    />
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={() => setStep("confirm")} disabled={!finalAmount || finalAmount < 100}>
                  Continue
                </Button>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Confirm Investment</DialogTitle>
                <DialogDescription>Review your investment details before confirming.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="rounded-xl border border-border bg-secondary/30 p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Project</span>
                    <span className="font-semibold">{projectTitle}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-bold text-lg">${finalAmount?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium">Equity Investment</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-800">
                    This is a simulated investment for demo purposes. No real funds will be transferred.
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setStep("amount")}>Back</Button>
                <Button onClick={handleConfirm}>Confirm Investment</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
