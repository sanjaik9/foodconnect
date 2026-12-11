import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Package, CheckCircle, Truck } from "lucide-react";
import { toast } from "sonner";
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
  donor_id: string;
  assigned_ngo_id: string | null;
}

export default function NgoDashboard() {
  const { user } = useAuth();
  const [available, setAvailable] = useState<Donation[]>([]);
  const [myPickups, setMyPickups] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    if (!user) return;
    const [{ data: avail }, { data: mine }] = await Promise.all([
      supabase.from("donations").select("*").eq("status", "available").order("created_at", { ascending: false }),
      supabase.from("donations").select("*").eq("assigned_ngo_id", user.id).order("created_at", { ascending: false }),
    ]);
    setAvailable((avail as Donation[]) || []);
    setMyPickups((mine as Donation[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, [user]);

  const claimDonation = async (id: string) => {
    if (!user) return;
    const { error } = await supabase.from("donations").update({ assigned_ngo_id: user.id, status: "assigned" }).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Donation claimed!"); fetchData(); }
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("donations").update({ status }).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success(`Status updated to ${status.replace("_", " ")}`); fetchData(); }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>;

  return (
    <div className="mt-4 space-y-8">
      <h1 className="font-display text-2xl font-bold text-foreground">NGO Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 shadow-card">
          <Package className="mb-2 h-5 w-5 text-eco-amber" />
          <p className="font-display text-2xl font-bold text-foreground">{available.length}</p>
          <p className="text-xs text-muted-foreground">Available Donations</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card">
          <Truck className="mb-2 h-5 w-5 text-primary" />
          <p className="font-display text-2xl font-bold text-foreground">{myPickups.filter((d) => d.status !== "completed").length}</p>
          <p className="text-xs text-muted-foreground">Active Pickups</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card">
          <CheckCircle className="mb-2 h-5 w-5 text-eco-safe" />
          <p className="font-display text-2xl font-bold text-foreground">{myPickups.filter((d) => d.status === "completed").length}</p>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
      </div>

      {/* Available */}
      <div>
        <h2 className="mb-3 font-display text-lg font-semibold text-foreground">Available Donations</h2>
        {available.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">No available donations right now.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {available.map((d) => (
              <div key={d.id} className="space-y-3">
                <DonationCard donation={d} />
                <Button size="sm" className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90" onClick={() => claimDonation(d.id)}>
                  Claim Donation
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* My pickups */}
      {myPickups.length > 0 && (
        <div>
          <h2 className="mb-3 font-display text-lg font-semibold text-foreground">My Pickups</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {myPickups.map((d) => (
              <div key={d.id} className="space-y-3">
                <DonationCard donation={d} />
                {d.status === "assigned" && (
                  <Button size="sm" variant="outline" className="w-full" onClick={() => updateStatus(d.id, "picked_up")}>
                    Mark as Picked Up
                  </Button>
                )}
                {d.status === "picked_up" && (
                  <Button size="sm" className="w-full bg-eco-safe text-primary-foreground" onClick={() => updateStatus(d.id, "completed")}>
                    Mark as Delivered
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
