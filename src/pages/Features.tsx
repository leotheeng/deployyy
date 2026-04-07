import BaseLayout from "@/components/layout/BaseLayout";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, ShieldCheck, Globe, Users, Heart, Coins, 
  Search, Bell, BarChart, Smartphone, Share2, 
  TrendingUp, MessageSquare, Fingerprint, Lock
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    id: 1,
    title: "Direct Peer-to-Peer Aid",
    description: "Donations are sent directly from the donor to the recipient's verified account, ensuring maximum speed and transparency.",
    icon: Coins,
    color: "bg-emerald-500",
    details: "Using our proprietary payout gateway, we connect global payment methods (Visa, Mastercard, Crypto) directly with local bank accounts and mobile wallets in over 100 countries."
  },
  {
    id: 2,
    title: "Advanced Verification",
    description: "Every help request undergoes a multi-step verification process, including AI validation of proof documents and manual team review.",
    icon: ShieldCheck,
    color: "bg-blue-500",
    details: "We utilize computer vision to verify identity documents and on-the-ground volunteer partners to confirm the legitimacy of larger community projects."
  },
  {
    id: 3,
    title: "Impact Visualizer",
    description: "Track the real-world impact of your contributions with real-time analytics and transparent data visualizations.",
    icon: BarChart,
    color: "bg-purple-500",
    details: "See precisely how your $50 changed a life—whether it bought 10 school books or provided 100 liters of clean water. Data is updated hourly."
  },
  {
    id: 4,
    title: "Community Network",
    description: "Connect with other compassionate souls, share success stories, and organize local volunteer efforts.",
    icon: Users,
    color: "bg-rose-500",
    details: "Our Social Hub allows for direct messaging between verified donors and project leads, fostering deeper community bonds beyond just financial aid."
  },
  {
    id: 5,
    title: "Emergency Alerts",
    description: "Receive instant notifications about local crises or urgent needs in your community or areas of interest.",
    icon: Bell,
    color: "bg-amber-500",
    details: "Custom notification settings allow you to prioritize causes like Disaster Relief, Medical Emergencies, or Educational scholarships based on your preferences."
  },
  {
    id: 6,
    title: "Global Reach",
    description: "A platform without borders, supporting communities across 156 countries and counting.",
    icon: Globe,
    color: "bg-indigo-500",
    details: "We navigate complex international financial regulations so you don't have to. HopeConnect makes global philanthropy as easy as sending a text."
  }
];

const Features = () => {
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  return (
    <BaseLayout>
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-24">
             <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-muted-foreground text-xs font-black tracking-widest uppercase mb-6 border border-border"
             >
               <Zap className="w-3.5 h-3.5 text-primary" />
               State of the Art Tech
             </motion.div>
             <h1 className="text-4xl md:text-7xl font-heading font-black tracking-tighter leading-tight mb-8">
               Features designed <br/>for <span className="text-primary italic">radical impact.</span>
             </h1>
             <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto italic font-medium">
               "HopeConnect isn't just another donation site. It's a high-performance engine for global kindness, powered by cutting-edge technology."
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
             {features.map((feature, i) => (
               <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
               >
                  <div 
                    onClick={() => setActiveFeature(activeFeature === feature.id ? null : feature.id)}
                    className="p-10 rounded-[48px] bg-background border border-border shadow-soft group-hover:border-primary/30 group-hover:shadow-lg transition-all duration-500 cursor-pointer h-full flex flex-col items-start"
                  >
                     <div className={`w-16 h-16 rounded-[24px] ${feature.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-${feature.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform duration-500`}>
                        <feature.icon className="w-8 h-8" />
                     </div>
                     <h3 className="text-2xl font-heading font-black tracking-tight mb-4 group-hover:text-primary transition-colors">{feature.title}</h3>
                     <p className="text-muted-foreground leading-relaxed transition-opacity group-hover:opacity-80 font-medium">
                        {feature.description}
                     </p>
                     
                     <div className="mt-10 flex items-center gap-2 font-black text-xs uppercase tracking-widest text-primary">
                        <span>{activeFeature === feature.id ? "Show less" : "Read more"}</span>
                        <Zap className={`w-3.5 h-3.5 transition-transform duration-500 ${activeFeature === feature.id ? "rotate-180" : ""}`} />
                     </div>

                     <AnimatePresence>
                        {activeFeature === feature.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden mt-6 pt-6 border-t border-border/50"
                          >
                             <p className="text-sm font-medium text-muted-foreground leading-relaxed italic">
                                {feature.details}
                             </p>
                          </motion.div>
                        )}
                     </AnimatePresence>
                  </div>
                  
                  {/* Decorative background circle */}
                  <div className={`absolute -right-4 -bottom-4 w-32 h-32 rounded-full ${feature.color} blur-[120px] opacity-10 -z-10 group-hover:opacity-20 transition-opacity`} />
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Integration/App Preview Section */}
      <section className="py-24 md:py-40 bg-secondary/10 relative overflow-hidden">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
               <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-10"
               >
                  <h2 className="text-3xl md:text-6xl font-heading font-black tracking-tighter">Everything in <br/>your <span className="text-primary italic">pocket.</span></h2>
                  <p className="text-xl text-muted-foreground leading-relaxed max-w-lg italic font-medium">
                    Our upcoming mobile app brings the power of HopeConnect everywhere you go. Real-time notifications, one-click donations, and instant impact tracking.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-8">
                     <IntegrationItem icon={Fingerprint} title="Biometric Security" />
                     <IntegrationItem icon={Lock} title="End-to-End Encryption" />
                     <IntegrationItem icon={Share2} title="Social Integration" />
                     <IntegrationItem icon={Smartphone} title="Multi-platform Sync" />
                  </div>
                  
                  <div className="pt-8">
                     <button className="px-12 py-5 rounded-[24px] gradient-hero text-primary-foreground font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all flex items-center gap-3">
                        Join Waitlist <Zap className="w-5 h-5" />
                     </button>
                  </div>
               </motion.div>
               
               <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative flex justify-center"
               >
                  <div className="w-[300px] h-[600px] rounded-[60px] border-8 border-black bg-black overflow-hidden shadow-2xl relative">
                     <div className="absolute top-0 inset-x-0 h-8 bg-black flex justify-center py-2">
                        <div className="w-20 h-4 bg-white/10 rounded-full" />
                     </div>
                     <div className="w-full h-full gradient-hero pt-16 px-6">
                        <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                           <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div className="h-4 w-32 bg-white/30 rounded-full mb-2" />
                        <div className="h-8 w-48 bg-white/80 rounded-full mb-10" />
                        <div className="space-y-4">
                           <div className="h-20 w-full bg-white/10 backdrop-blur-md rounded-3xl" />
                           <div className="h-20 w-full bg-white/10 backdrop-blur-md rounded-3xl" />
                           <div className="h-20 w-full bg-white/10 backdrop-blur-md rounded-3xl" />
                        </div>
                     </div>
                  </div>
                  {/* Floating Elements */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-10 top-20 p-5 rounded-3xl glass-strong border border-white/20 shadow-xl"
                  >
                     <p className="text-xs font-black uppercase tracking-widest text-primary mb-1">New Donation</p>
                     <p className="text-lg font-bold">+$250.00</p>
                  </motion.div>
                  <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -left-10 bottom-40 p-5 rounded-3xl glass-strong border border-white/20 shadow-xl"
                  >
                     <p className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-1">Success</p>
                     <p className="text-lg font-bold italic">Impact Made!</p>
                  </motion.div>
               </motion.div>
            </div>
         </div>
      </section>
    </BaseLayout>
  );
};

const IntegrationItem = ({ icon: Icon, title }: { icon: any, title: string }) => (
  <div className="flex items-center gap-4">
    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/10">
       <Icon className="w-5 h-5" />
    </div>
    <span className="font-bold tracking-tight text-sm text-foreground/80">{title}</span>
  </div>
);

export default Features;
