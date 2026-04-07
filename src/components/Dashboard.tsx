import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, DollarSign, TrendingUp, FileText, Plus, LogOut, Bell, Menu, X, Search } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { mockRequests, mockDonations, mockNotifications, HelpRequest } from "@/lib/mock-data";
import RequestCard from "@/components/RequestCard";
import DonateModal from "@/components/DonateModal";
import { toast } from "sonner";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [selectedRequest, setSelectedRequest] = useState<HelpRequest | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showNotifs, setShowNotifs] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  if (!user) return null;

  const isSeeker = user.role === "seeker";
  const isAdmin = user.role === "admin";

  const filteredRequests = mockRequests.filter(r => {
    const matchSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = categoryFilter === "all" || r.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const categories = ["all", "medical", "financial", "disaster", "education", "emergency"];

  const totalRaised = mockRequests.reduce((s, r) => s + r.raisedAmount, 0);
  const activeRequests = mockRequests.filter(r => r.status === "active").length;
  const unreadNotifs = mockNotifications.filter(n => !n.read).length;

  const stats = isSeeker
    ? [
        { label: "My Requests", value: "3", icon: FileText, color: "bg-primary/10 text-primary" },
        { label: "Total Raised", value: `$${totalRaised.toLocaleString()}`, icon: DollarSign, color: "bg-hope-amber/10 text-hope-amber" },
        { label: "Active", value: String(activeRequests), icon: TrendingUp, color: "bg-hope-sky/10 text-hope-sky" },
        { label: "Completed", value: "1", icon: Heart, color: "bg-hope-rose/10 text-hope-rose" },
      ]
    : [
        { label: "Total Donated", value: "$2,050", icon: DollarSign, color: "bg-primary/10 text-primary" },
        { label: "Donations Made", value: "4", icon: Heart, color: "bg-hope-rose/10 text-hope-rose" },
        { label: "Active Requests", value: String(activeRequests), icon: TrendingUp, color: "bg-hope-sky/10 text-hope-sky" },
        { label: "Lives Impacted", value: "12", icon: FileText, color: "bg-hope-amber/10 text-hope-amber" },
      ];

  const handleDonate = (amount: number, _message: string) => {
    setSelectedRequest(null);
    toast.success(`Thank you! You donated $${amount}. Your kindness makes a difference! 💚`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-40 glass-strong border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-primary" />
            <span className="font-heading font-bold text-lg">HopeConnect</span>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <button onClick={() => setShowNotifs(!showNotifs)} className="p-2 rounded-lg hover:bg-secondary transition-colors relative">
                <Bell className="w-5 h-5" />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center font-bold">{unreadNotifs}</span>
                )}
              </button>

              {showNotifs && (
                <div className="absolute right-0 top-12 w-80 bg-card border border-border rounded-2xl shadow-elevated p-4 space-y-3">
                  <h4 className="font-heading font-bold text-sm">Notifications</h4>
                  {mockNotifications.map(n => (
                    <div key={n.id} className={`p-3 rounded-xl text-sm ${n.read ? "bg-secondary/50" : "bg-primary/5 border border-primary/10"}`}>
                      <div className="font-semibold">{n.title}</div>
                      <div className="text-muted-foreground text-xs mt-1">{n.message}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center text-primary-foreground text-sm font-bold">
                {user.name[0]}
              </div>
              <div className="text-sm">
                <div className="font-semibold">{user.name}</div>
                <div className="text-xs text-muted-foreground capitalize">{user.role}</div>
              </div>
            </div>

            <button onClick={logout} className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
              <LogOut className="w-5 h-5" />
            </button>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2">
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenu && (
          <div className="md:hidden border-t border-border p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center text-primary-foreground text-sm font-bold">{user.name[0]}</div>
              <div>
                <div className="font-semibold text-sm">{user.name}</div>
                <div className="text-xs text-muted-foreground capitalize">{user.role}</div>
              </div>
            </div>
            <button onClick={logout} className="w-full py-2 rounded-lg bg-secondary text-sm font-medium">Sign Out</button>
          </div>
        )}
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl md:text-3xl font-heading font-bold">
            Welcome back, <span className="text-gradient-hero">{user.name}</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            {isSeeker ? "Manage your requests and track donations." : isAdmin ? "Manage users and review requests." : "Browse requests and make a difference."}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-2xl p-5"
            >
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-heading font-bold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Seeker: Create Request button */}
        {isSeeker && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-hero text-primary-foreground font-semibold hover:opacity-90 transition-all"
            onClick={() => toast.info("Request creation form coming soon with Lovable Cloud!")}
          >
            <Plus className="w-5 h-5" />
            Create New Request
          </motion.button>
        )}

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search requests by title, description, or location..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-input focus:ring-2 focus:ring-ring outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                  categoryFilter === cat ? "gradient-hero text-primary-foreground" : "bg-card border border-border hover:bg-secondary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Requests grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredRequests.map(request => (
            <RequestCard
              key={request.id}
              request={request}
              onDonate={!isSeeker ? setSelectedRequest : undefined}
            />
          ))}
        </div>

        {filteredRequests.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="font-heading font-semibold text-lg">No requests found</p>
            <p className="text-sm">Try adjusting your search or filters.</p>
          </div>
        )}

        {/* Recent donations (helper view) */}
        {!isSeeker && !isAdmin && (
          <div className="mt-8">
            <h2 className="text-xl font-heading font-bold mb-4">Your Recent Donations</h2>
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              {mockDonations.filter(d => d.donorId === "h1").map((d, i) => (
                <div key={d.id} className={`flex items-center justify-between p-4 ${i > 0 ? "border-t border-border" : ""}`}>
                  <div>
                    <div className="font-semibold text-sm">{d.requestTitle}</div>
                    <div className="text-xs text-muted-foreground">{d.date}{d.message && ` • "${d.message}"`}</div>
                  </div>
                  <div className="font-heading font-bold text-primary">${d.amount}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Admin panel overview */}
        {isAdmin && (
          <div className="mt-8 space-y-6">
            <h2 className="text-xl font-heading font-bold">Admin: Pending Reviews</h2>
            <div className="bg-card border border-border rounded-2xl p-6">
              <p className="text-muted-foreground text-sm">All requests are currently reviewed. Admin management features will be enhanced with Lovable Cloud backend.</p>
            </div>
          </div>
        )}
      </main>

      {/* Donate modal */}
      {selectedRequest && (
        <DonateModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onDonate={handleDonate}
        />
      )}
    </div>
  );
};

export default Dashboard;
