import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Plus, Leaf, Package, TrendingUp, Clock } from "lucide-react";
import DonationCard from "@/components/DonationCard";

interface Donation {
  id: string;
  food_name: string;
  food_type: string;
  quantity: number;
  status: string;
  urgency: string;
  carbon_saved: number;
  created_at: string;
  pickup_location: string;
  predicted_safe_hours: number;
}

export default function DonorDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("donations")
      .select("*")
      .eq("donor_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setDonations((data as Donation[]) || []);
        setLoading(false);
      });
  }, [user]);

  const totalMeals = donations.reduce((s, d) => s + d.quantity, 0);
  const totalCarbon = donations.reduce((s, d) => s + (d.carbon_saved || 0), 0);

  const statCards = [
    { icon: Package, label: "Total Donations", value: donations.length, color: "text-primary" },
    { icon: Leaf, label: "Meals Donated", value: totalMeals, color: "text-eco-emerald" },
    { icon: TrendingUp, label: "CO₂ Saved (kg)", value: totalCarbon.toFixed(1), color: "text-eco-lime" },
    { icon: Clock, label: "Active", value: donations.filter((d) => d.status === "available").length, color: "text-eco-amber" },
  ];

  return (
    <div className="mt-4 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-foreground">Donor Dashboard</h1>
        <Button onClick={() => navigate("/donate")} className="gap-2 bg-gradient-hero text-primary-foreground hover:opacity-90">
          <Plus className="h-4 w-4" /> New Donation
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <s.icon className={`mb-2 h-5 w-5 ${s.color}`} />
            <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-3 font-display text-lg font-semibold text-foreground">Your Donations</h2>
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : donations.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/50 p-12 text-center">
            <Package className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
            <p className="text-muted-foreground">No donations yet. Start by listing surplus food!</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {donations.map((d) => (
              <DonationCard key={d.id} donation={d} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
