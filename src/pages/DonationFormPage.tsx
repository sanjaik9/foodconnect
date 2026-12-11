import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import BackButton from "@/components/BackButton";
import { Clock, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";

function predictExpiry(prepTime: string, foodType: string): { hours: number; urgency: string } {
  const prepDate = new Date(prepTime);
  const hoursElapsed = (Date.now() - prepDate.getTime()) / (1000 * 60 * 60);
  const baseLife = foodType === "non-veg" ? 6 : 12;
  const remaining = Math.max(0, baseLife - hoursElapsed);
  const urgency = remaining < 2 ? "critical" : remaining < 5 ? "medium" : "safe";
  return { hours: Math.round(remaining * 10) / 10, urgency };
}

export default function DonationFormPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<{ hours: number; urgency: string } | null>(null);

  const [form, setForm] = useState({
    food_name: "",
    food_type: "veg" as "veg" | "non-veg",
    quantity: 10,
    preparation_time: new Date().toISOString().slice(0, 16),
    pickup_location: "",
    contact_info: "",
    description: "",
  });

  const handleChange = (field: string, value: any) => {
    setForm((prev) => {
      const nextForm = { ...prev, [field]: value };
      if (field === "preparation_time" || field === "food_type") {
        const pred = predictExpiry(nextForm.preparation_time, nextForm.food_type);
        setPrediction(pred);
      }
      return nextForm;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    const pred = predictExpiry(form.preparation_time, form.food_type);
    const carbonSaved = form.quantity * 2.5;

    const { error } = await supabase.from("donations").insert({
      donor_id: user.id,
      food_name: form.food_name,
      food_type: form.food_type,
      quantity: form.quantity,
      preparation_time: new Date(form.preparation_time).toISOString(),
      pickup_location: form.pickup_location,
      contact_info: form.contact_info,
      urgency: pred.urgency,
      predicted_safe_hours: pred.hours,
      carbon_saved: carbonSaved,
      status: "available",
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success(`Donation listed! ${carbonSaved} kg CO₂ saved.`);
      navigate("/dashboard");
    }
    setLoading(false);
  };

  const urgencyConfig = {
    critical: { icon: AlertTriangle, color: "text-eco-critical", bg: "bg-red-50", label: "Critical – Pickup Immediately!" },
    medium: { icon: Clock, color: "text-eco-medium", bg: "bg-amber-50", label: "Medium – Pickup Soon" },
    safe: { icon: CheckCircle, color: "text-eco-safe", bg: "bg-green-50", label: "Safe – Good Condition" },
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-2xl px-4 py-6">
        <BackButton />
        <h1 className="mb-6 mt-4 font-display text-2xl font-bold text-foreground">Create Donation</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label htmlFor="food_name">Food Name</Label>
              <Input id="food_name" required value={form.food_name} onChange={(e) => handleChange("food_name", e.target.value)} className="mt-1" placeholder="e.g. Biryani, Pasta" />
            </div>
            <div>
              <Label>Food Type</Label>
              <div className="mt-1 flex gap-3">
                {["veg", "non-veg"].map((t) => (
                  <button key={t} type="button" onClick={() => handleChange("food_type", t)}
                    className={`flex-1 rounded-lg border-2 py-2 text-sm font-medium transition-all ${form.food_type === t ? "border-primary bg-accent text-accent-foreground" : "border-border text-muted-foreground"}`}>
                    {t === "veg" ? "🥬 Veg" : "🍖 Non-Veg"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <Label htmlFor="quantity">Quantity (meals)</Label>
              <Input id="quantity" type="number" min={1} required value={form.quantity} onChange={(e) => handleChange("quantity", parseInt(e.target.value))} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="prep_time">Preparation Time</Label>
              <Input id="prep_time" type="datetime-local" required value={form.preparation_time} onChange={(e) => handleChange("preparation_time", e.target.value)} className="mt-1" />
            </div>
          </div>

          {/* AI Prediction */}
          {prediction && (
            <div className={`rounded-xl border p-4 ${urgencyConfig[prediction.urgency as keyof typeof urgencyConfig].bg}`}>
              <div className="flex items-center gap-3">
                {(() => {
                  const cfg = urgencyConfig[prediction.urgency as keyof typeof urgencyConfig];
                  const Icon = cfg.icon;
                  return (
                    <>
                      <Icon className={`h-6 w-6 ${cfg.color}`} />
                      <div>
                        <p className={`font-semibold ${cfg.color}`}>{cfg.label}</p>
                        <p className="text-sm text-muted-foreground">
                          AI estimates ~{prediction.hours} hours of safe consumption remaining
                        </p>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="location">Pickup Location</Label>
            <Input id="location" required value={form.pickup_location} onChange={(e) => handleChange("pickup_location", e.target.value)} className="mt-1" placeholder="Full address" />
          </div>

          <div>
            <Label htmlFor="contact">Contact Info</Label>
            <Input id="contact" value={form.contact_info} onChange={(e) => handleChange("contact_info", e.target.value)} className="mt-1" placeholder="Phone or email" />
          </div>

          <div className="rounded-xl border border-border bg-accent/50 p-4">
            <p className="text-sm text-muted-foreground">
              🌱 <strong>Carbon Impact:</strong> This donation will save approximately{" "}
              <span className="font-bold text-primary">{form.quantity * 2.5} kg CO₂</span> emissions.
            </p>
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90">
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {loading ? "Creating..." : "Submit Donation"}
          </Button>
        </form>
      </div>
    </div>
  );
}
