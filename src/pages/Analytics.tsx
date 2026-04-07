import BaseLayout from "@/components/layout/BaseLayout";
import { motion } from "framer-motion";
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell 
} from 'recharts';
import { TrendingUp, Users, Heart, Coins, ArrowUpRight, ArrowDownRight, Globe, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const donationData = [
  { name: 'Jan', amount: 45000, donors: 120 },
  { name: 'Feb', amount: 52000, donors: 145 },
  { name: 'Mar', amount: 48000, donors: 130 },
  { name: 'Apr', amount: 61000, donors: 180 },
  { name: 'May', amount: 55000, donors: 165 },
  { name: 'Jun', amount: 67000, donors: 210 },
  { name: 'Jul', amount: 82000, donors: 280 },
  { name: 'Aug', amount: 75000, donors: 250 },
  { name: 'Sep', amount: 89000, donors: 310 },
  { name: 'Oct', amount: 94000, donors: 340 },
  { name: 'Nov', amount: 110000, donors: 420 },
  { name: 'Dec', amount: 125000, donors: 480 },
];

const categoryData = [
  { name: 'Medical', value: 35, color: '#f43f5e' },
  { name: 'Education', value: 25, color: '#3b82f6' },
  { name: 'Environment', value: 20, color: '#10b981' },
  { name: 'Animals', value: 10, color: '#f59e0b' },
  { name: 'Disaster Relief', value: 10, color: '#8b5cf6' },
];

const Analytics = () => {
  return (
    <BaseLayout>
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
             <div className="flex items-center gap-2 mb-3">
               <TrendingUp className="w-5 h-5 text-primary" />
               <span className="text-primary font-bold tracking-widest uppercase text-xs">Global Impact</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tight leading-tight">
               Fundraising Trends
             </h1>
             <p className="text-muted-foreground text-lg mt-2 max-w-xl italic">
               "Visibility into every dollar and every impact made by our global community."
             </p>
          </div>
          
          <div className="flex items-center gap-3 px-6 py-4 rounded-3xl bg-secondary/30 border border-border">
             <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary" />
                ))}
             </div>
             <div>
                <p className="text-sm font-bold tracking-tight">Active Donors</p>
                <p className="text-xs text-muted-foreground">+340 this week</p>
             </div>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
           <HighlightCard 
            title="Total Donated" 
            value="$1.2M" 
            change="+12.5%" 
            isPositive={true} 
            icon={Coins} 
            color="text-emerald-500" 
           />
           <HighlightCard 
            title="Success Cases" 
            value="1,452" 
            change="+8.2%" 
            isPositive={true} 
            icon={Heart} 
            color="text-rose-500" 
           />
           <HighlightCard 
            title="Active Voluteers" 
            value="42.5K" 
            change="-2.1%" 
            isPositive={false} 
            icon={Users} 
            color="text-blue-500" 
           />
           <HighlightCard 
            title="Global Presence" 
            value="156 Countries" 
            change="+4.0%" 
            isPositive={true} 
            icon={Globe} 
            color="text-amber-500" 
           />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
           {/* Donation Trend - Area Chart */}
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 p-8 rounded-[40px] bg-background border border-border shadow-soft"
           >
              <div className="flex justify-between items-center mb-10">
                 <div>
                    <h3 className="text-xl font-heading font-black tracking-tight">Monthly Donatons</h3>
                    <p className="text-sm text-muted-foreground italic">Impact growth over the last 12 months</p>
                 </div>
                 <Badge variant="outline" className="rounded-xl px-4 py-1.5 font-bold uppercase tracking-widest text-[10px]">
                   USD / 2026
                 </Badge>
              </div>
              <div className="h-[400px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={donationData}>
                       <defs>
                          <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                             <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                       <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fontWeight: 500 }} 
                        dy={10} 
                       />
                       <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fontWeight: 500 }} 
                        tickFormatter={(value) => `$${value/1000}k`} 
                       />
                       <Tooltip 
                        contentStyle={{ 
                          borderRadius: '24px', 
                          border: 'none', 
                          boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                          padding: '16px' 
                        }} 
                       />
                       <Area 
                        type="monotone" 
                        dataKey="amount" 
                        stroke="#8b5cf6" 
                        strokeWidth={4} 
                        fillOpacity={1} 
                        fill="url(#colorAmt)" 
                       />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
           </motion.div>

           {/* Distribution - Bar Chart */}
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 p-8 rounded-[40px] bg-background border border-border shadow-soft flex flex-col"
           >
              <h3 className="text-xl font-heading font-black tracking-tight mb-2">Category Impact</h3>
              <p className="text-sm text-muted-foreground italic mb-10">Where your support goes</p>
              
              <div className="flex-grow space-y-8">
                 {categoryData.map((cat, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                         <span className="font-bold flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                            {cat.name}
                         </span>
                         <span className="font-medium text-muted-foreground">{cat.value}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                         <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${cat.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="h-full rounded-full" 
                          style={{ backgroundColor: cat.color }} 
                         />
                      </div>
                   </div>
                 ))}
                 
                 <div className="pt-8 mt-auto rounded-3xl bg-secondary/30 p-6 border border-border flex items-start gap-4">
                    <Info className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-xs text-muted-foreground leading-relaxed italic">
                      95% of all funds are allocated directly to project implementations and beneficiary support.
                    </p>
                 </div>
              </div>
           </motion.div>
        </div>
      </div>
    </BaseLayout>
  );
};

const HighlightCard = ({ title, value, change, isPositive, icon: Icon, color }: any) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="p-6 rounded-[32px] bg-background border border-border shadow-soft group hover:border-primary/20 hover:shadow-lg transition-all duration-300"
    >
       <div className="flex justify-between items-center mb-4">
          <div className={`p-3 rounded-2xl bg-secondary transition-colors group-hover:bg-primary/10`}>
             <Icon className={`w-5 h-5 ${color} group-hover:text-primary`} />
          </div>
          <Badge variant="ghost" className={`rounded-xl border border-transparent font-bold text-xs ${isPositive ? "text-green-600 bg-green-500/10" : "text-rose-600 bg-rose-500/10"}`}>
             {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
             {change}
          </Badge>
       </div>
       <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-widest text-[10px]">{title}</p>
       <h4 className="text-3xl font-heading font-black tracking-tight group-hover:text-primary transition-colors">{value}</h4>
    </motion.div>
  );
};

export default Analytics;
