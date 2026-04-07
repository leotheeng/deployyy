import BaseLayout from "@/components/layout/BaseLayout";
import { useDonation } from "@/lib/DonationContext";
import { useAuth } from "@/lib/auth-context";
import { 
  Users, Coins, Heart, Trash2, ShieldAlert,
  ArrowUpRight, BarChart 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Navigate } from "react-router-dom";

const Admin = () => {
  const { user } = useAuth();
  const { totalDonation, contributors, clearDonations } = useDonation();

  // Basic role protection (assuming admin@hopeconnect.org is admin)
  if (!user || user.email !== "admin@hopeconnect.org") {
    return <Navigate to="/" replace />;
  }

  return (
    <BaseLayout>
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
           <div className="space-y-2">
              <div className="flex items-center gap-2 px-3 py-1 bg-rose-500/10 text-rose-600 rounded-full w-fit border border-rose-500/10">
                 <ShieldAlert className="w-4 h-4" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Admin Control Panel</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tight">Manage <span className="text-primary italic">Impact.</span></h1>
           </div>
           
           <Button 
            variant="outline" 
            onClick={clearDonations}
            className="rounded-2xl h-12 px-6 border-destructive/20 text-destructive hover:bg-destructive/10 transition-all font-bold gap-2"
           >
              <Trash2 className="w-4 h-4" /> Reset Tracking
           </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
           <AdminStatCard title="Total Donations" value={`$${totalDonation.toLocaleString()}`} icon={Coins} />
           <AdminStatCard title="Total Supporters" value={contributors.length.toString()} icon={Users} />
           <AdminStatCard title="Platform Health" value="Stable" icon={BarChart} />
        </div>

        {/* Contributors Management */}
        <div className="space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-2xl font-heading font-black tracking-tight flex items-center gap-3">
                 <Users className="w-6 h-6 text-primary" /> Contributor Logs
              </h3>
              <Badge variant="secondary" className="rounded-xl px-4 py-1">{contributors.length} Entries</Badge>
           </div>
           
           <div className="rounded-[40px] border border-border bg-card overflow-hidden shadow-soft">
              <table className="w-full text-left">
                 <thead>
                    <tr className="bg-secondary/50 border-b border-border text-xs font-black uppercase tracking-widest text-muted-foreground">
                       <th className="px-8 py-5">Name</th>
                       <th className="px-8 py-5">Amount</th>
                       <th className="px-8 py-5">Date</th>
                       <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-border/50">
                    {contributors.length === 0 ? (
                       <tr>
                          <td colSpan={4} className="px-8 py-20 text-center text-muted-foreground italic">
                             No contributor logs available.
                          </td>
                       </tr>
                    ) : (
                      contributors.map((c) => (
                        <tr key={c.id} className="hover:bg-secondary/30 transition-colors">
                           <td className="px-8 py-5">
                              <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary text-xs">
                                    {c.name.charAt(0)}
                                 </div>
                                 <span className="font-bold tracking-tight">{c.name}</span>
                              </div>
                           </td>
                           <td className="px-8 py-5">
                              <span className="font-black text-emerald-600">${c.amount.toLocaleString()}</span>
                           </td>
                           <td className="px-8 py-5">
                              <span className="text-xs text-muted-foreground font-medium italic">{c.date}</span>
                           </td>
                           <td className="px-8 py-5 text-right">
                              <Button variant="ghost" size="sm" className="rounded-xl hover:bg-destructive/10 hover:text-destructive">
                                 <ArrowUpRight className="w-4 h-4" />
                              </Button>
                           </td>
                        </tr>
                      ))
                    )}
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    </BaseLayout>
  );
};

const AdminStatCard = ({ title, value, icon: Icon }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-[40px] bg-background border border-border shadow-soft group hover:border-primary/20 transition-all duration-300"
  >
    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
       <Icon className="w-6 h-6 text-primary" />
    </div>
    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">{title}</p>
    <h4 className="text-3xl font-heading font-black tracking-tight">{value}</h4>
  </motion.div>
);

export default Admin;
