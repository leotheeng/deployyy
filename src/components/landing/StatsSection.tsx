import { motion } from "framer-motion";
import { Users, Heart, Coins, Globe } from "lucide-react";
import { useState, useEffect } from "react";

const stats = [
  { id: 1, label: "Total Funds Raised", value: "$4,235,120", icon: Coins, color: "text-green-500" },
  { id: 2, label: "Active Help Cases", value: "842", icon: Heart, color: "text-rose-500" },
  { id: 3, label: "Volunteers Worldwide", value: "12,450", icon: Globe, color: "text-blue-500" },
  { id: 4, label: "Communities Served", value: "156", icon: Users, color: "text-amber-500" },
];

const StatsSection = () => {
  const [ticker, setTicker] = useState(0);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTicker((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block"
          >
            Real-time Impact
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 tracking-tight">
            The power of collective kindness
          </h2>
          <p className="text-muted-foreground text-lg italic">
            "We make a living by what we get, but we make a life by what we give." — Winston Churchill
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative p-6 rounded-3xl bg-background shadow-soft border border-border group hover:border-primary/30 transition-all hover:-translate-y-1 overflow-hidden"
            >
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary/10`}>
                  <stat.icon className={`w-6 h-6 ${stat.color} group-hover:text-primary transition-colors`} />
                </div>
                <h3 className="text-2xl md:text-3xl font-heading font-black tracking-tight mb-1 group-hover:text-primary transition-colors">
                  {stat.id === 1 && ticker > 0 ? (
                    `$4,235,${(120 + ticker).toString().padStart(3, "0")}`
                  ) : stat.value}
                </h3>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              </div>
              <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
