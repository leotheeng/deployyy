import { motion } from "framer-motion";
import { Heart, Globe, ShieldCheck, Zap } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Direct Impact",
    description: "100% of donations go directly to those in need. No middlemen, no hidden fees.",
    color: "bg-hope-rose/10 text-hope-rose",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Connect with people across 45+ countries. Help knows no borders.",
    color: "bg-hope-sky/10 text-hope-sky",
  },
  {
    icon: ShieldCheck,
    title: "Verified Requests",
    description: "Every request is reviewed and verified by our team to ensure authenticity.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Zap,
    title: "Instant Updates",
    description: "Real-time notifications keep you informed about every donation and milestone.",
    color: "bg-hope-amber/10 text-hope-amber",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why HopeConnect
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Making a Difference, <span className="text-gradient-hero">Together</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We believe everyone deserves access to help when they need it most. Our platform makes giving and receiving support simple, transparent, and impactful.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover:shadow-card transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
