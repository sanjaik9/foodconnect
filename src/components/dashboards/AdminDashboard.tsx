import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Package, Users, Leaf, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ donations: 0, meals: 0, carbon: 0, users: 0 });
  const [statusData, setStatusData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const [{ data: donations }, { data: profiles }] = await Promise.all([
        supabase.from("donations").select("*"),
        supabase.from("profiles").select("id"),
      ]);

      const dons = donations || [];
      const totalMeals = dons.reduce((s: number, d: any) => s + (d.quantity || 0), 0);
      const totalCarbon = dons.reduce((s: number, d: any) => s + (d.carbon_saved || 0), 0);

      setStats({
        donations: dons.length,
        meals: totalMeals,
        carbon: totalCarbon,
        users: (profiles || []).length,
      });

      const statusCounts: Record<string, number> = {};
      dons.forEach((d: any) => {
        statusCounts[d.status] = (statusCounts[d.status] || 0) + 1;
      });
      setStatusData(Object.entries(statusCounts).map(([name, value]) => ({ name, value })));
      setLoading(false);
    };
    fetchStats();
  }, []);

  const COLORS = ["hsl(152,55%,32%)", "hsl(38,85%,55%)", "hsl(200,70%,50%)", "hsl(84,60%,50%)"];

  const statCards = [
    { icon: Package, label: "Total Donations", value: stats.donations },
    { icon: Users, label: "Registered Users", value: stats.users },
    { icon: Leaf, label: "Meals Saved", value: stats.meals.toLocaleString() },
    { icon: TrendingUp, label: "CO₂ Saved (kg)", value: stats.carbon.toFixed(1) },
  ];

  if (loading) return <div className="flex justify-center py-12"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>;

  return (
    <div className="mt-4 space-y-8">
      <h1 className="font-display text-2xl font-bold text-foreground">Admin Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <s.icon className="mb-2 h-5 w-5 text-primary" />
            <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Donation Status</h3>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {statusData.map((_: any, i: number) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-muted-foreground">No data yet</p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Carbon Impact</h3>
          <div className="flex flex-col items-center justify-center py-8">
            <div className="text-6xl font-bold text-gradient-hero font-display">{stats.carbon.toFixed(0)}</div>
            <p className="mt-2 text-muted-foreground">kg CO₂ emissions prevented</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Equivalent to {(stats.carbon / 21.7).toFixed(0)} trees planted 🌳
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
