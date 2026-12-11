import { useAuth } from "@/contexts/AuthContext";
import DonorDashboard from "@/components/dashboards/DonorDashboard";
import NgoDashboard from "@/components/dashboards/NgoDashboard";
import AdminDashboard from "@/components/dashboards/AdminDashboard";
import Navbar from "@/components/Navbar";
import BackButton from "@/components/BackButton";

export default function DashboardPage() {
  const { role } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <BackButton />
        {role === "donor" && <DonorDashboard />}
        {role === "ngo" && <NgoDashboard />}
        {role === "admin" && <AdminDashboard />}
      </div>
    </div>
  );
}
