import { motion } from "framer-motion";
import { Heart, ArrowRight, Users, HandHeart, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-illustration.jpg";

const stats = [
  { value: "12,500+", label: "Lives Impacted" },
  { value: "$2.3M", label: "Funds Raised" },
  { value: "3,200+", label: "Active Helpers" },
  { value: "45+", label: "Countries" },
];

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero opacity-5" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              <span>Making kindness accessible</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-800 leading-tight mb-6">
              Connect{" "}
              <span className="text-gradient-hero">Hope</span>
              <br />
              With Those Who
              <br />
              <span className="text-gradient-warm">Need It Most</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
              HopeConnect bridges the gap between people in need and those willing to help.
              Whether it's medical emergencies, financial crises, or disaster relief — every act of kindness matters.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button
                onClick={onGetStarted}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-hero text-primary-foreground font-semibold text-lg shadow-elevated hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </button>
              <Link
                to="/impact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-border text-foreground font-semibold text-lg hover:bg-secondary transition-all duration-300 shadow-soft"
              >
                <Play className="w-4 h-4 fill-primary text-primary" />
                Watch Impact
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl font-heading font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img src={heroImage} alt="People connecting and supporting each other" width={1280} height={720} className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-8 glass-strong rounded-2xl p-4 shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm">3,200+</div>
                  <div className="text-xs text-muted-foreground">Active Helpers</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 glass-strong rounded-2xl p-4 shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-warm flex items-center justify-center">
                  <HandHeart className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm">$2.3M</div>
                  <div className="text-xs text-muted-foreground">Raised</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
