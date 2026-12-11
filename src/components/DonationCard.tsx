import { AlertTriangle, Clock, CheckCircle, MapPin, Leaf } from "lucide-react";

interface DonationCardProps {
  donation: {
    id: string;
    food_name: string;
    food_type: string;
    quantity: number;
    status: string;
    urgency: string;
    carbon_saved: number;
    pickup_location: string;
    predicted_safe_hours: number;
    created_at: string;
  };
}

const statusColors: Record<string, string> = {
  available: "bg-eco-safe/10 text-eco-safe border-eco-safe/30",
  assigned: "bg-eco-amber/10 text-eco-amber border-eco-amber/30",
  picked_up: "bg-eco-sky/10 text-eco-sky border-eco-sky/30",
  completed: "bg-primary/10 text-primary border-primary/30",
};

const urgencyIcons: Record<string, any> = {
  critical: AlertTriangle,
  medium: Clock,
  safe: CheckCircle,
};

export default function DonationCard({ donation }: DonationCardProps) {
  const UrgencyIcon = urgencyIcons[donation.urgency] || CheckCircle;
  const urgencyColors: Record<string, string> = {
    critical: "text-eco-critical",
    medium: "text-eco-medium",
    safe: "text-eco-safe",
  };

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:shadow-elevated">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="font-display font-semibold text-foreground">{donation.food_name}</h3>
          <p className="text-xs text-muted-foreground capitalize">{donation.food_type} • {donation.quantity} meals</p>
        </div>
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium capitalize ${statusColors[donation.status] || ""}`}>
          {donation.status.replace("_", " ")}
        </span>
      </div>

      <div className="space-y-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <UrgencyIcon className={`h-3.5 w-3.5 ${urgencyColors[donation.urgency]}`} />
          <span className="capitalize">{donation.urgency} • ~{donation.predicted_safe_hours}h safe</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5" />
          <span className="truncate">{donation.pickup_location || "No location"}</span>
        </div>
        <div className="flex items-center gap-2">
          <Leaf className="h-3.5 w-3.5 text-primary" />
          <span>{donation.carbon_saved} kg CO₂ saved</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <div className="flex gap-1">
          {["available", "assigned", "picked_up", "completed"].map((step, i) => {
            const steps = ["available", "assigned", "picked_up", "completed"];
            const currentIdx = steps.indexOf(donation.status);
            return (
              <div
                key={step}
                className={`h-1.5 flex-1 rounded-full transition-colors ${i <= currentIdx ? "bg-primary" : "bg-muted"}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
