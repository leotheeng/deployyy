import { Calendar, Code, FileText, User, Clock, Heart, Globe, HandHeart, ShieldCheck } from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import { motion } from "framer-motion";

const timelineData = [
  {
    id: 1,
    title: "Platform Launch",
    date: "Jan 2026",
    content: "HopeConnect officially launches its beta platform, connecting the first 100 donors with local emergency cases.",
    category: "Milestone",
    icon: Globe,
    relatedIds: [2],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Verification System",
    date: "Mar 2026",
    content: "Implementation of our AI-driven and manual verification process to ensure every help request is authentic.",
    category: "Security",
    icon: ShieldCheck,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 95,
  },
  {
    id: 3,
    title: "Global Expansion",
    date: "Jun 2026",
    content: "Expanding our operations to 50+ countries with localized payment support and multi-language interfaces.",
    category: "Expansion",
    icon: Globe,
    relatedIds: [2, 4],
    status: "in-progress" as const,
    energy: 70,
  },
  {
    id: 4,
    title: "Impact Mobile App",
    date: "Sep 2026",
    content: "Release of the HopeConnect mobile app for real-time notifications and easier donation management.",
    category: "Product",
    icon: Clock,
    relatedIds: [3, 5],
    status: "pending" as const,
    energy: 30,
  },
  {
    id: 5,
    title: "Kindness Network",
    date: "Dec 2026",
    content: "Launching our social networking features to help volunteers connect and organize local impact groups.",
    category: "Community",
    icon: HandHeart,
    relatedIds: [4],
    status: "pending" as const,
    energy: 10,
  },
];

const RoadmapSection = () => {
  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-4 mb-20">
        <div className="text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block"
          >
            Our Journey
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-heading font-black text-white tracking-tight mb-6">
            HopeConnect <span className="text-primary">Roadmap</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto italic">
            "Follow our orbital progression as we expand our reach and deepen our impact across the globe."
          </p>
        </div>
      </div>

      <div className="relative h-[800px] w-full flex items-center justify-center">
         {/* The Orbital Timeline */}
         <RadialOrbitalTimeline timelineData={timelineData} />
         
         {/* Decorative Overlay */}
         <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-black opacity-40"></div>
         <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black via-transparent to-black opacity-40"></div>
      </div>
      
      <div className="container mx-auto px-4 mt-12 text-center">
         <p className="text-white/40 text-sm font-medium tracking-wide flex items-center justify-center gap-2">
            <Clock className="w-4 h-4" /> Click on nodes to explore our milestones
         </p>
      </div>
    </section>
  );
};

export default RoadmapSection;
