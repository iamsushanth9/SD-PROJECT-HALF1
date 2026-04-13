import { useAuth } from "@/context/AuthContext";
import FounderDashboardPage from "./FounderDashboardPage";
import ContributorDashboardPage from "./ContributorDashboardPage";
import InvestorDashboardPage from "./InvestorDashboardPage";

export default function DashboardPage() {
  const { user } = useAuth();
  const role = user?.role || "founder";

  if (role === "contributor") return <ContributorDashboardPage />;
  if (role === "investor") return <InvestorDashboardPage />;
  return <FounderDashboardPage />;
}
