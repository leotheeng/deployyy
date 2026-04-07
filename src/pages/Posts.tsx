import { useState, useEffect } from "react";
import BaseLayout from "@/components/layout/BaseLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Share2, HandHeart, MessageSquare, MoreHorizontal, User, CheckCircle, Search, Filter, TrendingUp, Bell, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const postsData = [
  {
    id: 1,
    user: { name: "Sarah Johnson", avatar: "SJ", verified: true },
    title: "Rebuilding our local community library",
    description: "After the devastating fire last month, our town's beloved library was destroyed. We're raising funds to rebuild it and restock with books for our children. Every contribution counts!",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop",
    raised: 15400,
    goal: 30000,
    likes: 245,
    shares: 42,
    time: "2 hours ago",
    category: "Community"
  },
  {
    id: 2,
    user: { name: "Mark Wilson", avatar: "MW", verified: false },
    title: "Support for street animals in downtown",
    description: "Winter is coming and many street animals are struggling to find food and shelter. We're setting up mobile stations for them and need help with supplies.",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop",
    raised: 3200,
    goal: 5000,
    likes: 128,
    shares: 18,
    time: "5 hours ago",
    category: "Animals"
  },
  {
    id: 3,
    user: { name: "Education For All", avatar: "EA", verified: true },
    title: "School supplies for 100 students in Kenya",
    description: "Help us provide backpacks, books, and essential stationery to children who otherwise wouldn't be able to attend school this year.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop",
    raised: 8900,
    goal: 10000,
    likes: 850,
    shares: 120,
    time: "1 day ago",
    category: "Education"
  }
];

const Posts = () => {
  const [posts, setPosts] = useState(postsData);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleLike = (id: number) => {
    if (likedPosts.includes(id)) {
      setLikedPosts(likedPosts.filter(pid => pid !== id));
      setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes - 1 } : p));
    } else {
      setLikedPosts([...likedPosts, id]);
      setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
      toast.success("Thanks for the love!");
    }
  };

  const handleShare = (id: number) => {
    toast.info("Shared to your feed!");
    setPosts(posts.map(p => p.id === id ? { ...p, shares: p.shares + 1 } : p));
  };

  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <BaseLayout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Navigation & Filters */}
          <div className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="p-6 rounded-3xl bg-secondary/30 border border-border sticky top-24">
              <div className="flex items-center gap-3 mb-8">
                 <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                   <TrendingUp className="w-6 h-6" />
                 </div>
                 <h2 className="font-heading font-black text-xl tracking-tight leading-tight">Social<br/>Feed</h2>
              </div>
              
              <nav className="space-y-2">
                 <Button variant="ghost" className="w-full justify-start rounded-2xl h-12 text-primary font-bold bg-primary/10">
                   <TrendingUp className="mr-3 h-5 w-5" /> Trending
                 </Button>
                 <Button variant="ghost" className="w-full justify-start rounded-2xl h-12 text-muted-foreground hover:text-foreground">
                   <Heart className="mr-3 h-5 w-5" /> Liked Posts
                 </Button>
                 <Button variant="ghost" className="w-full justify-start rounded-2xl h-12 text-muted-foreground hover:text-foreground">
                   <HandHeart className="mr-3 h-5 w-5" /> Giving History
                 </Button>
                 <Button variant="ghost" className="w-full justify-start rounded-2xl h-12 text-muted-foreground hover:text-foreground">
                   <Bell className="mr-3 h-5 w-5" /> Notifications
                 </Button>
              </nav>
              
              <div className="mt-10 pt-8 border-t border-border/50">
                 <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Categories</h4>
                 <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="rounded-lg cursor-pointer hover:bg-secondary">Environment</Badge>
                    <Badge variant="outline" className="rounded-lg cursor-pointer hover:bg-secondary">Education</Badge>
                    <Badge variant="outline" className="rounded-lg cursor-pointer hover:bg-secondary">Medical</Badge>
                    <Badge variant="outline" className="rounded-lg cursor-pointer hover:bg-secondary">Animals</Badge>
                 </div>
              </div>
            </div>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-6 space-y-6">
            {/* Search & Post Input */}
            <div className="p-6 rounded-3xl bg-background border border-border shadow-soft mb-8">
               <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-border">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <Input 
                    placeholder="Search help requests..." 
                    className="rounded-2xl bg-secondary/40 border-none h-12 focus-visible:ring-primary/20"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
               </div>
               <div className="flex justify-between items-center pt-2 border-t border-border/50">
                  <div className="flex gap-2">
                     <Button size="sm" variant="ghost" className="rounded-xl text-xs h-9">
                       <Filter className="w-3.5 h-3.5 mr-2" /> Recent
                     </Button>
                  </div>
                  <Button size="sm" className="rounded-xl px-6 font-bold shadow-soft">
                    Create Request
                  </Button>
               </div>
            </div>

            {loading ? (
              <div className="space-y-6">
                {[1, 2].map(i => (
                  <div key={i} className="h-96 rounded-3xl bg-secondary/20 animate-pulse" />
                ))}
              </div>
            ) : (
              <AnimatePresence>
                {filteredPosts.map((post, index) => (
                  <Dialog key={post.id}>
                    <DialogTrigger asChild>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="group bg-background rounded-[32px] border border-border shadow-soft overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all duration-300 cursor-pointer"
                      >
                        {/* Header */}
                        <div className="p-5 flex items-center justify-between">
                           <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center font-bold text-primary text-xs border border-primary/10">
                                {post.user.avatar}
                              </div>
                              <div>
                                 <div className="flex items-center gap-1">
                                    <span className="font-bold text-sm tracking-tight">{post.user.name}</span>
                                    {post.user.verified && <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-500/10" />}
                                 </div>
                                 <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{post.time} • {post.category}</span>
                              </div>
                           </div>
                           <DropdownMenu>
                             <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                               <Button variant="ghost" size="icon" className="rounded-full">
                                 <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                               </Button>
                             </DropdownMenuTrigger>
                             <DropdownMenuContent align="end">
                                <DropdownMenuItem>Report Post</DropdownMenuItem>
                                <DropdownMenuItem>Hide Post</DropdownMenuItem>
                                <DropdownMenuItem>Copy Link</DropdownMenuItem>
                             </DropdownMenuContent>
                           </DropdownMenu>
                        </div>

                        {/* Content */}
                        <div className="px-5 pb-4 space-y-4">
                           <h3 className="text-xl font-heading font-black tracking-tight leading-tight group-hover:text-primary transition-colors">
                             {post.title}
                           </h3>
                           <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                             {post.description}
                           </p>
                        </div>

                        {/* Media */}
                        <div className="px-5 pb-5">
                           <div className="rounded-2xl overflow-hidden aspect-video bg-secondary relative">
                              <img 
                                src={post.image} 
                                alt={post.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-[10px] font-black text-white uppercase tracking-wider border border-white/20">
                                Verified Case
                              </div>
                           </div>
                        </div>

                        {/* Progress */}
                        <div className="px-6 pb-6 space-y-4">
                           <div className="space-y-2">
                              <div className="flex justify-between items-end">
                                 <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Progress</span>
                                 <span className="text-sm font-black text-primary">{Math.round((post.raised / post.goal) * 100)}%</span>
                              </div>
                              <Progress value={(post.raised / post.goal) * 100} className="h-2.5 rounded-full bg-secondary" />
                              <div className="flex justify-between text-sm">
                                 <span className="font-medium text-muted-foreground">Raised: <span className="font-bold text-foreground">${post.raised.toLocaleString()}</span></span>
                                 <span className="font-medium text-muted-foreground">Goal: <span className="font-bold text-foreground">${post.goal.toLocaleString()}</span></span>
                              </div>
                           </div>

                           {/* Action Buttons */}
                           <div className="flex gap-2 pt-2">
                              <Button 
                                variant="secondary" 
                                className={`flex-1 rounded-2xl gap-2 font-bold transition-all ${likedPosts.includes(post.id) ? "text-rose-500 bg-rose-500/10 hover:bg-rose-500/20" : ""}`}
                                onClick={(e) => { e.stopPropagation(); handleLike(post.id); }}
                              >
                                <Heart className={`w-4 h-4 ${likedPosts.includes(post.id) ? "fill-rose-500" : ""}`} /> 
                                {post.likes}
                              </Button>
                              <Button 
                                variant="secondary" 
                                className="flex-1 rounded-2xl gap-2 font-bold"
                                onClick={(e) => { e.stopPropagation(); handleShare(post.id); }}
                              >
                                <Share2 className="w-4 h-4" /> 
                                {post.shares}
                              </Button>
                              <Button 
                                className="flex-[2] rounded-2xl gap-2 font-bold gradient-hero shadow-lg"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <HandHeart className="w-4 h-4" />
                                Donate
                              </Button>
                           </div>
                        </div>
                      </motion.div>
                    </DialogTrigger>
                    
                    <DialogContent className="max-w-3xl rounded-[40px] p-0 overflow-hidden border-none shadow-2xl">
                       <div className="grid grid-cols-1 md:grid-cols-2">
                          <div className="h-[300px] md:h-full bg-secondary relative">
                             <img src={post.image} className="w-full h-full object-cover" />
                             <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black text-white border border-white/20 uppercase tracking-widest leading-none">
                                {post.category}
                             </div>
                          </div>
                          <div className="p-10 space-y-8 flex flex-col">
                             <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center font-bold text-primary">
                                  {post.user.avatar}
                                </div>
                                <div className="space-y-1">
                                   <div className="flex items-center gap-1.5">
                                      <p className="font-bold leading-none tracking-tight">{post.user.name}</p>
                                      {post.user.verified && <CheckCircle className="w-4 h-4 text-blue-500" />}
                                   </div>
                                   <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{post.time} • Posted in Impact Feed</p>
                                </div>
                             </div>
                             
                             <div className="space-y-4">
                                <h3 className="text-3xl font-heading font-black tracking-tight leading-tight">{post.title}</h3>
                                <p className="text-muted-foreground leading-relaxed italic">{post.description}</p>
                             </div>
                             
                             <div className="space-y-3 flex-grow">
                                <div className="flex justify-between items-end">
                                   <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Community Support</p>
                                   <p className="text-lg font-black text-primary italic">{Math.round((post.raised / post.goal) * 100)}%</p>
                                </div>
                                <Progress value={(post.raised / post.goal) * 100} className="h-2 rounded-full" />
                                <div className="flex justify-between font-bold text-sm">
                                   <span>${post.raised.toLocaleString()} <span className="text-muted-foreground font-medium italic">raised</span></span>
                                   <span>${post.goal.toLocaleString()} <span className="text-muted-foreground font-medium italic">goal</span></span>
                                </div>
                             </div>
                             
                             <Button className="w-full h-16 rounded-[24px] gradient-hero font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 group">
                                Support This Cause <ArrowUpRight className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                             </Button>
                          </div>
                       </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Right Sidebar - Trending/Impact */}
          <div className="hidden lg:block lg:col-span-3 space-y-6">
             <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10">
                <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5" /> Spotlight
                </h4>
                <div className="space-y-4">
                   <div className="flex gap-3">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex-shrink-0" />
                      <div>
                         <p className="text-xs font-bold leading-tight line-clamp-2">Emergency Medical Aid for Sarah's Recovery</p>
                         <p className="text-[10px] text-muted-foreground mt-1">94% raised</p>
                      </div>
                   </div>
                   <div className="flex gap-3">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex-shrink-0" />
                      <div>
                         <p className="text-xs font-bold leading-tight line-clamp-2">Protecting Marine Life in Hawaii</p>
                         <p className="text-[10px] text-muted-foreground mt-1">12% raised</p>
                      </div>
                   </div>
                </div>
                <Button variant="link" className="text-xs font-bold p-0 h-auto mt-4 text-primary hover:no-underline">
                  View all spotlights →
                </Button>
             </div>
             
             <div className="p-6 rounded-3xl bg-secondary/30 border border-border">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-foreground" />
                  <h4 className="text-sm font-bold tracking-tight">Recent Donors</h4>
                </div>
                <div className="space-y-3">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary border border-border" />
                        <p className="text-xs font-medium"><span className="font-bold">Someone</span> donated $50</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export default Posts;
