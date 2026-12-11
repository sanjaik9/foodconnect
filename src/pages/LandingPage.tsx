import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, Users, BarChart3, Truck, AlertTriangle, TrendingUp, Heart, Globe } from "lucide-react";
import heroImage from "@/assets/hero-food.jpg";
import Navbar from "@/components/Navbar";

const stats = [
  { label: "Meals Saved", value: "2.5M+", icon: Heart },
  { label: "Carbon Reduced", value: "6,250T", icon: TrendingUp },
  { label: "Active NGOs", value: "1,200+", icon: Users },
  { label: "Countries", value: "45+", icon: Globe },
];

const features = [
  {
    icon: Leaf,
    title: "AI Food Expiry Prediction",
    description: "Smart algorithms predict food shelf life and urgency to minimize waste.",
  },
  {
    icon: Users,
    title: "NGO Smart Matching",
    description: "AI matches donations to nearest NGOs based on capacity and distance.",
  },
  {
    icon: Truck,
    title: "Route Optimization",
    description: "Optimized pickup routes minimize fuel and maximize delivery speed.",
  },
  {
    icon: BarChart3,
    title: "Carbon Intelligence",
    description: "Real-time carbon footprint tracking with detailed analytics dashboards.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Alerts",
    description: "Instant hunger alerts connect urgent needs with nearby donors.",
  },
  {
    icon: Globe,
    title: "Hunger Heatmaps",
    description: "Live visualization of food insecurity zones for governance insights.",
  },
];

const sdgGoals = [
  { number: 2, title: "Zero Hunger", color: "bg-eco-amber" },
  { number: 12, title: "Responsible Consumption", color: "bg-eco-warm" },
  { number: 13, title: "Climate Action", color: "bg-primary" },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: `url(${heroImage})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="relative container mx-auto px-4 py-24 lg:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="mb-6 flex gap-2">
              {sdgGoals.map((g) => (
                <span key={g.number} className={`${g.color} rounded-full px-3 py-1 text-xs font-semibold text-primary-foreground`}>
                  SDG {g.number}: {g.title}
                </span>
              ))}
            </div>
            <h1 className="mb-6 font-display text-5xl font-extrabold leading-tight tracking-tight text-primary-foreground lg:text-7xl">
              Rescue Food.
              <br />
              Feed People.
              <br />
              <span className="opacity-80">Save the Planet.</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-primary-foreground/80">
              AI-powered platform connecting food donors with NGOs to reduce waste, fight hunger, and track your carbon impact — all in real time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => navigate("/auth?mode=signup")}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-8 text-base font-semibold"
              >
                Start Donating
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/auth")}
                className="rounded-full border-primary-foreground/30 px-8 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10"
              >
                I'm an NGO
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <s.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
              <div className="font-display text-3xl font-bold text-foreground">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-3 font-display text-3xl font-bold text-foreground lg:text-4xl">
            Powered by <span className="text-primary">Intelligence</span>
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground">
            From AI predictions to carbon tracking, every feature is designed to maximize impact.
          </p>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
              className="group rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-elevated hover:-translate-y-1"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-hero">
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-primary-foreground lg:text-4xl">
            Join the Food Rescue Movement
          </h2>
          <p className="mx-auto mb-8 max-w-md text-primary-foreground/80">
            Whether you're a restaurant, NGO, or government agency — together we can end hunger and fight climate change.
          </p>
          <Button
            size="lg"
            onClick={() => navigate("/auth?mode=signup")}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-10 text-base font-semibold"
          >
            Get Started Free
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-foreground">EcoShare AI</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 EcoShare AI. Aligned with UN Sustainable Development Goals.
          </p>
        </div>
      </footer>
    </div>
  );
}
