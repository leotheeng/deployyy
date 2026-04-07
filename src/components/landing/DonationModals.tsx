import { useState } from "react";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDonation } from "@/lib/DonationContext";
import { Heart, Users, HandHeart, Send, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const DonationModals = () => {
  const { donate, contributors } = useDonation();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleDonate = () => {
    if (name && amount) {
      donate(name, parseFloat(amount));
      setName("");
      setAmount("");
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mt-12 relative z-50">
      {/* Join Us (Simply triggers a toast/alert or navigates) */}
      <Button 
        className="px-8 py-6 rounded-2xl bg-white text-primary font-black text-lg shadow-xl hover:-translate-y-1 transition-all gap-2"
        onClick={() => window.location.href = "/auth"}
      >
        <User className="w-5 h-5" /> Join Us
      </Button>

      {/* See Who Helped Modal */}
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="px-8 py-6 rounded-2xl border-white/20 text-white font-black text-lg hover:bg-white/10 transition-all gap-2">
            <Users className="w-5 h-5" /> See Who Helped
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl rounded-[40px] bg-background border-border p-8">
          <DialogHeader>
            <DialogTitle className="text-3xl font-heading font-black tracking-tight flex items-center gap-3">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500/10" /> Community Contributors
            </DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {contributors.length === 0 ? (
               <div className="text-center py-10 text-muted-foreground italic">
                  No contributions yet. Be the first to help!
               </div>
            ) : (
              contributors.map((c) => (
                <div key={c.id} className="p-4 rounded-3xl bg-secondary/30 border border-border flex items-center justify-between group hover:bg-secondary transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-[14px] bg-primary/10 flex items-center justify-center text-primary font-bold">
                       {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold tracking-tight">{c.name}</p>
                      <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {c.date}
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/10 text-emerald-600 rounded-xl px-4 py-1 font-black">
                    +${c.amount.toLocaleString()}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Donate Now Modal */}
      <Dialog>
        <DialogTrigger asChild>
          <Button className="px-8 py-6 rounded-2xl gradient-hero text-primary-foreground font-black text-lg shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all gap-2">
            <HandHeart className="w-5 h-5" /> Donate Now
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md rounded-[40px] bg-background border-border p-10">
          <DialogHeader>
            <DialogTitle className="text-3xl font-heading font-black tracking-tight">Make an Impact</DialogTitle>
          </DialogHeader>
          <div className="mt-8 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Your Name</label>
              <Input 
                placeholder="John Doe" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-14 rounded-2xl border-border bg-secondary/20 px-6 focus:ring-primary/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Amount ($)</label>
              <Input 
                type="number" 
                placeholder="50" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-14 rounded-2xl border-border bg-secondary/20 px-6 focus:ring-primary/20"
              />
            </div>
            <Button 
              onClick={handleDonate}
              disabled={!name || !amount}
              className="w-full h-16 rounded-[24px] gradient-hero font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all gap-2"
            >
              <Send className="w-5 h-5" /> Submit Donation
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
