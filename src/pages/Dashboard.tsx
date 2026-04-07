import BaseLayout from "@/components/layout/BaseLayout";
import { motion } from "framer-motion";
import { 
  User, Settings, Bell, Heart, Coins, TrendingUp, 
  Globe, Calendar, MapPin, Share2, Plus, ArrowUpRight 
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { useAuth } from "@/lib/auth-context";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const interactionData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 500 },
  { name: 'Thu', value: 200 },
  { name: 'Fri', value: 600 },
  { name: 'Sat', value: 800 },
  { name: 'Sun', value: 700 },
];

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === 'admin') {
       navigate('/admin');
    }
  }, [user, navigate]);

  const handleEditProfile = () => {
    toast.info("Profile editing coming soon!");
  };

  return (
    <BaseLayout>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
           <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-[32px] bg-primary/10 flex items-center justify-center border-2 border-primary/20 relative shadow-lg shadow-primary/10">
                 <User className="w-12 h-12 text-primary" />
                 <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 border-4 border-background flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                 </div>
              </div>
              <div>
                 <h1 className="text-3xl md:text-5xl font-heading font-black tracking-tight leading-tight">
                   Welcome back, <span className="text-gradient-hero">{user?.name || "Kind Soul"}</span>
                 </h1>
                 <p className="text-muted-foreground text-lg mt-1 italic font-medium">Joined {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} • Verified Member</p>
              </div>
           </div>
           
           <div className="flex gap-3">
              <Button onClick={handleEditProfile} variant="outline" className="rounded-2xl h-12 px-6 font-bold gap-2 hover:bg-secondary">
                 <Settings className="w-4 h-4" /> Edit Profile
              </Button>
              <Button className="rounded-2xl h-12 px-8 font-bold gap-2 gradient-hero shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
                 <Plus className="w-5 h-5" /> New Request
              </Button>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Left Hub - Stats and Chart */}
           <div className="lg:col-span-8 space-y-8">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <DashboardStatCard 
                  title="Total Impact" 
                  value="$12,450.00" 
                  icon={Coins} 
                  color="text-emerald-500" 
                 />
                 <DashboardStatCard 
                  title="Cases Helped" 
                  value="42" 
                  icon={Heart} 
                  color="text-rose-500" 
                 />
                 <DashboardStatCard 
                  title="Global Reach" 
                  value="12 Countries" 
                  icon={Globe} 
                  color="text-blue-500" 
                 />
              </div>

              {/* Chart Section */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-8 rounded-[40px] bg-background border border-border shadow-soft"
              >
                 <div className="flex justify-between items-center mb-10">
                    <div>
                       <h3 className="text-xl font-heading font-black tracking-tight">Donation Activity</h3>
                       <p className="text-sm text-muted-foreground italic">Weekly contribution trends</p>
                    </div>
                    <Badge variant="outline" className="rounded-xl px-4 py-1 font-black uppercase tracking-widest text-[10px]">Current week</Badge>
                 </div>
                 <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <AreaChart data={interactionData}>
                          <defs>
                             <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                             </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)' }}
                          />
                          <Area type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                       </AreaChart>
                    </ResponsiveContainer>
                 </div>
              </motion.div>

              {/* Recent Activity List */}
              <div className="space-y-6">
                 <h3 className="text-2xl font-heading font-black tracking-tight flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" /> Recent Activity
                 </h3>
                 <div className="space-y-4">
                    <ActivityItem 
                      title="Donated to Sarah's Surgery Fund" 
                      amount="-$150.00" 
                      date="Today, 2:45 PM" 
                      icon={Heart} 
                      color="bg-rose-500/10 text-rose-500" 
                    />
                    <ActivityItem 
                      title="Received monthly impact report" 
                      amount="Impact Score +12" 
                      date="Yesterday" 
                      icon={TrendingUp} 
                      color="bg-emerald-500/10 text-emerald-500" 
                    />
                    <ActivityItem 
                      title="Sharred 'Clean Water Project' to feed" 
                      amount="+2 Shares" 
                      date="Oct 24, 2024" 
                      icon={Share2} 
                      color="bg-blue-500/10 text-blue-500" 
                    />
                 </div>
              </div>
           </div>

           {/* Right Hub - Sidebar / Profile Mini Hub */}
           <div className="lg:col-span-4 space-y-8">
              <div className="p-8 rounded-[40px] bg-secondary/20 border border-border">
                 <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-6">Profile Snapshot</h4>
                 <div className="space-y-6">
                    <ProfileDetail icon={MapPin} label="Location" value="Berlin, Germany" />
                    <ProfileDetail icon={Calendar} label="Member Since" value="January 2024" />
                    <ProfileDetail icon={Globe} label="Language" value="English, German" />
                 </div>
                 <div className="mt-10 pt-8 border-t border-border/50">
                    <h5 className="text-sm font-bold tracking-tight mb-4 text-foreground/80">Kindness Badges</h5>
                    <div className="flex flex-wrap gap-2">
                       <Badge variant="secondary" className="rounded-xl h-8 px-4 text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary border-primary/20">First Donor</Badge>
                       <Badge variant="secondary" className="rounded-xl h-8 px-4 text-[10px] font-black uppercase tracking-widest bg-amber-500/10 text-amber-600 border-amber-500/20">Global Helper</Badge>
                    </div>
                 </div>
              </div>

              <div className="p-8 rounded-[40px] bg-primary relative overflow-hidden group">
                 <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
                 <div className="relative z-10 text-white">
                    <h4 className="text-xl font-heading font-black tracking-tight mb-3">Impact Goal 2026</h4>
                    <p className="text-white/70 text-sm mb-6 font-medium italic">Help us reach $5M in direct global aid by Dec 2026.</p>
                    <div className="space-y-2 mb-6">
                       <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                          <span>Progress</span>
                          <span>84%</span>
                       </div>
                       <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '84%' }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            className="h-full bg-white shadow-lg shadow-white/50" 
                          />
                       </div>
                    </div>
                    <Button variant="outline" className="w-full rounded-2xl h-12 bg-white/10 border-white/20 hover:bg-white/20 text-white font-black group-hover:scale-[1.02] transition-transform">
                       Track Global Goal <ArrowUpRight className="w-4 h-4 ml-2" />
                    </Button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </BaseLayout>
  );
};

const DashboardStatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="p-6 rounded-[32px] bg-background border border-border shadow-soft group hover:border-primary/20 transition-all duration-300">
    <div className={`w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors`}>
      <Icon className={`w-6 h-6 ${color} group-hover:text-primary`} />
    </div>
    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">{title}</p>
    <h4 className="text-2xl font-heading font-black tracking-tighter group-hover:text-primary transition-colors">{value}</h4>
  </div>
);

const ActivityItem = ({ title, amount, date, icon: Icon, color }: any) => (
  <div className="flex items-center justify-between p-4 rounded-2xl border border-transparent hover:border-border hover:bg-secondary/20 transition-all">
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-sm font-bold tracking-tight">{title}</p>
        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{date}</p>
      </div>
    </div>
    <span className="text-sm font-black text-foreground/80">{amount}</span>
  </div>
);

const ProfileDetail = ({ icon: Icon, label, value }: any) => (
  <div className="flex items-center gap-4">
    <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center border border-border shadow-sm">
      <Icon className="w-4 h-4 text-muted-foreground" />
    </div>
    <div>
      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">{label}</p>
      <p className="text-sm font-bold tracking-tight">{value}</p>
    </div>
  </div>
);

export default Dashboard;
