import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, TrendingUp, HandHeart, MessageSquareRing } from "lucide-react";
import { Link } from "react-router-dom";

const trendingRequests = [
  {
    id: 1,
    title: "Support Education for Orphaned Children",
    category: "Education",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
    raised: 24500,
    goal: 50000,
    daysLeft: 12,
  },
  {
    id: 2,
    title: "Clean Water Initiative in Rural Villages",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=800&auto=format&fit=crop",
    raised: 12000,
    goal: 15000,
    daysLeft: 5,
  },
  {
    id: 3,
    title: "Medical Assistance for Emergency Surgery",
    category: "Health",
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=800&auto=format&fit=crop",
    raised: 8500,
    goal: 10000,
    daysLeft: 2,
  },
  {
    id: 4,
    title: "Reforestation Project in Amazon Basin",
    category: "Environment",
    image: "https://images.unsplash.com/photo-1448375001744-934c9f563d3c?q=80&w=800&auto=format&fit=crop",
    raised: 3200,
    goal: 20000,
    daysLeft: 45,
  },
  {
    id: 5,
    title: "Food Relief for Families in Crisis",
    category: "Humanitarian",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
    raised: 9800,
    goal: 12000,
    daysLeft: 8,
  },
];

const TrendingSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 mb-10">
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-primary font-bold tracking-widest uppercase text-xs">Recently Added</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tighter">
              Trending Help Requests
            </h2>
          </div>
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="p-3 rounded-full border border-border bg-background hover:bg-secondary transition-all hover:scale-110 shadow-soft"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-3 rounded-full border border-border bg-background hover:bg-secondary transition-all hover:scale-110 shadow-soft"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative group">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-[10%] pb-10 scrollbar-hide no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {trendingRequests.map((req, i) => (
            <motion.div
              key={req.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-[320px] md:w-[450px] snap-center"
            >
              <Link to={`/posts`} className="block group/card relative rounded-[40px] overflow-hidden aspect-[4/5] bg-secondary/20 border border-border p-2">
                 <div className="absolute inset-2 rounded-[32px] overflow-hidden">
                   <img 
                    src={req.image} 
                    alt={req.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                 </div>
                 
                 <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest border border-white/30 mb-4 w-fit">
                      {req.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold mb-6 line-clamp-2 leading-tight">
                      {req.title}
                    </h3>
                    
                    <div className="space-y-4">
                       <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${(req.raised / req.goal) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-primary"
                          />
                       </div>
                       <div className="flex justify-between items-center text-sm font-medium">
                          <span className="text-white/70">
                            Raised: <span className="text-white font-bold">${req.raised.toLocaleString()}</span>
                          </span>
                          <span className="text-white/70">
                            Goal: <span className="text-white font-bold">${req.goal.toLocaleString()}</span>
                          </span>
                       </div>
                       <div className="pt-4 flex gap-3">
                          <button className="flex-grow py-3.5 rounded-2xl bg-primary text-white font-bold text-sm shadow-lg hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300">
                            Donate Now
                          </button>
                          <button className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all">
                             <HandHeart className="w-5 h-5" />
                          </button>
                       </div>
                    </div>
                 </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;
