import { useEffect } from 'react';
import BaseLayout from "@/components/layout/BaseLayout";
import { Heart, Globe, ShieldCheck, Users, Zap, Share2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

const ImpactStory = () => {
  useEffect(() => { 
    window.scrollTo(0, 0); 
  }, []);

  return (
    <BaseLayout>
      {/* Visual Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
         <img 
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg" 
            alt="Impact Header" 
            className="absolute inset-0 w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
         <div className="relative z-10 text-center px-4">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
            >
               <Badge className="rounded-full px-6 py-2 bg-primary/20 text-primary border-primary/20 text-xs font-black uppercase tracking-widest mb-6 border">Featured Impact Story</Badge>
               <h1 className="text-4xl md:text-7xl font-heading font-black tracking-tighter text-white leading-tight">
                  Beyond the <span className="text-primary italic italic-gradient-hero">Surface.</span>
               </h1>
            </motion.div>
         </div>
      </section>

      <div className="bg-background">
        <div className="max-w-7xl mx-auto py-24 px-4">
           {/* Detailed Content Grid */}
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
              <div className="lg:col-span-8 space-y-12">
                 <div className="space-y-6">
                    <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed italic border-l-4 border-primary pl-8">
                       "Every contribution tells a story. This immersive highlight showcases how your direct support enables local communities to build sustainable futures."
                    </p>
                    <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
                       <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-medium">
                          In 2024, our platform witnessed a radical shift in how aid is distributed. 
                          By removing intermediate layers and empowering direct transfers, we've increased 
                          aid efficiency by over 40%. This story highlights a community in Senegal 
                          that built its first digital-powered water filtration system within 14 days of hitting their goal.
                       </p>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
                          <ImpactDetail 
                             icon={ShieldCheck} 
                             title="Verified Trust" 
                             desc="Blockchain-powered verification ensures that 100% of the funds reached the community wallet." 
                          />
                          <ImpactDetail 
                             icon={Users} 
                             title="Community Unity" 
                             desc="Over 1,200 individual donors from 42 countries participated in this single water project." 
                          />
                          <ImpactDetail 
                             icon={Zap} 
                             title="Instant Impact" 
                             desc="Funds were transferred and building materials purchased within 4 hours of goal completion." 
                          />
                          <ImpactDetail 
                             icon={Globe} 
                             title="Sustainable Future" 
                             desc="The system now provides clean water for over 5,000 residents daily at zero cost." 
                          />
                       </div>

                       <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-medium italic">
                          "HopeConnect is more than an app; it's the infrastructure of global empathy."
                       </p>
                    </div>
                 </div>
              </div>

              {/* Sticky Progress Hub */}
              <div className="lg:col-span-4 sticky top-32">
                 <div className="p-8 rounded-[40px] bg-card border border-border shadow-soft relative overflow-hidden group">
                    <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700" />
                    <div className="relative z-10 space-y-8">
                       <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Global Community Rank</p>
                          <h4 className="text-2xl font-heading font-black tracking-tighter">Rising Stars Area</h4>
                       </div>
                       
                       <div className="space-y-4">
                          <div className="flex justify-between items-end">
                             <p className="text-xs font-black uppercase tracking-widest leading-none text-muted-foreground">Milestone Reached</p>
                             <p className="text-xl font-black italic">100%</p>
                          </div>
                          <Progress value={100} className="h-4 rounded-full bg-secondary" />
                          <div className="flex justify-between font-bold text-sm">
                             <span>$24,000.00 <span className="text-muted-foreground font-medium">raised</span></span>
                             <span>$24,000.00 <span className="text-muted-foreground font-medium">goal</span></span>
                          </div>
                       </div>
                       
                       <div className="space-y-4 pt-4">
                          <Button className="w-full h-16 rounded-[24px] gradient-hero font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 group">
                             Support Next Project <Heart className="w-5 h-5 ml-2 fill-white animate-pulse" />
                          </Button>
                          <div className="flex gap-2">
                             <Button variant="secondary" className="flex-1 rounded-2xl h-12 font-bold gap-2">
                                <Share2 className="w-4 h-4" /> Share
                             </Button>
                             <Button variant="secondary" size="icon" className="w-12 h-12 rounded-2xl font-bold">
                                <MessageSquare className="w-5 h-5" />
                             </Button>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Call to Action Footer */}
           <div className="mt-40 text-center bg-secondary/10 p-20 rounded-[80px] border border-border">
              <h3 className="text-4xl md:text-7xl font-heading font-black tracking-tighter mb-10 leading-tight">
                 Be a part of <br/><span className="text-primary italic italic-gradient-hero">the next story.</span>
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <Button className="px-12 py-8 rounded-[32px] gradient-hero text-primary-foreground font-black text-xl hover:-translate-y-1 transition-all">Start Your Story</Button>
                 <Button variant="outline" className="px-12 py-8 rounded-[32px] border-border text-foreground font-black text-xl hover:bg-secondary">Browse Impact</Button>
              </div>
           </div>
        </div>
      </div>
    </BaseLayout>
  );
};

const ImpactDetail = ({ icon: Icon, title, desc }: any) => (
  <div className="space-y-4">
     <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
        <Icon className="w-6 h-6" />
     </div>
     <h4 className="text-foreground text-xl font-bold tracking-tight">{title}</h4>
     <p className="text-muted-foreground text-sm leading-relaxed font-medium italic">{desc}</p>
  </div>
);

export default ImpactStory;
