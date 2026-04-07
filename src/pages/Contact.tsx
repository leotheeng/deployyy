import BaseLayout from "@/components/layout/BaseLayout";
import { Mail, Phone, MapPin, Send, MessageSquare, HelpCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Message sent! We'll be in touch soon.");
  };

  return (
    <BaseLayout>
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
             <div>
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block"
                >
                  Get in Touch
                </motion.span>
                <h1 className="text-4xl md:text-7xl font-heading font-black tracking-tighter leading-tight mb-6">
                  Let's start a <br/>conversation.
                </h1>
                <p className="text-muted-foreground text-xl leading-relaxed italic max-w-lg">
                  "If you want to go fast, go alone. If you want to go far, go together." 
                  We're here to listen and help you make a difference.
                </p>
             </div>

             <div className="space-y-8">
                <ContactInfoItem 
                  icon={Mail} 
                  label="Email Us" 
                  value="hello@hopeconnect.org" 
                  color="bg-primary/10 text-primary" 
                />
                <ContactInfoItem 
                  icon={Phone} 
                  label="Call Us" 
                  value="+1 (555) 000-0000" 
                  color="bg-emerald-500/10 text-emerald-600" 
                />
                <ContactInfoItem 
                  icon={MapPin} 
                  label="Our Office" 
                  value="123 Kindness Way, GA 30303" 
                  color="bg-amber-500/10 text-amber-600" 
                />
             </div>

             <div className="pt-10 space-y-6">
                <div className="flex gap-4">
                  <div className="p-4 rounded-3xl bg-secondary/30 border border-border flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-600 flex items-center justify-center">
                        <HelpCircle className="w-4 h-4" />
                     </div>
                     <p className="text-xs font-bold tracking-tight">Support 24/7 Available</p>
                  </div>
                  <div className="p-4 rounded-3xl bg-secondary/30 border border-border flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4" />
                     </div>
                     <p className="text-xs font-bold tracking-tight">Verified Impact Platform</p>
                  </div>
                </div>

                {/* Stylized Map Placeholder */}
                <div className="relative w-full h-[250px] rounded-[40px] bg-secondary/20 border border-border overflow-hidden group">
                   <div className="absolute inset-0 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
                      <img 
                        src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop" 
                        alt="Location Map" 
                        className="w-full h-full object-cover"
                      />
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="p-4 rounded-3xl bg-background shadow-elevated border border-border flex items-center gap-3 animate-bounce">
                         <MapPin className="w-5 h-5 text-primary" />
                         <span className="font-bold text-xs">HopeConnect HQ, GA</span>
                      </div>
                   </div>
                </div>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-1 pb-1 rounded-[48px] bg-gradient-to-tr from-primary/20 via-background to-secondary overflow-hidden shadow-2xl"
          >
             <div className="p-10 md:p-14 rounded-[47px] bg-background">
                {submitted ? (
                   <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }} 
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-20 space-y-6"
                   >
                       <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-10 shadow-lg shadow-primary/10">
                          <CheckCircle className="w-12 h-12" />
                       </div>
                       <h3 className="text-3xl font-heading font-black tracking-tight">Message Received!</h3>
                       <p className="text-muted-foreground leading-relaxed italic">
                         We've received your inquiry and will get back to you within 24 hours. 
                         Thank you for being part of our mission.
                       </p>
                       <Button 
                         variant="outline" 
                         className="rounded-2xl px-8 h-12 font-bold mt-10 hover:bg-secondary"
                         onClick={() => setSubmitted(false)}
                       >
                         Send another message
                       </Button>
                   </motion.div>
                ) : (
                   <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                            <Input 
                              placeholder="John Wick" 
                              required 
                              className="h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary/20 text-base font-medium"
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                            <Input 
                              type="email" 
                              placeholder="john@example.com" 
                              required 
                              className="h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary/20 text-base font-medium"
                            />
                         </div>
                      </div>

                      <div className="space-y-2">
                         <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Subject / Topic</label>
                         <Input 
                           placeholder="I want to partner with you" 
                           required 
                           className="h-14 rounded-2xl bg-secondary/30 border-none focus-visible:ring-primary/20 text-base font-medium"
                         />
                      </div>

                      <div className="space-y-2">
                         <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Message Details</label>
                         <Textarea 
                           placeholder="Please tell us how we can help..." 
                           required 
                           className="min-h-[150px] rounded-[32px] bg-secondary/30 border-none focus-visible:ring-primary/20 py-6 text-base font-medium leading-relaxed"
                         />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-16 rounded-[24px] gradient-hero font-black text-lg tracking-tight shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all group"
                      >
                        <Send className="w-5 h-5 mr-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        Send Your Message
                      </Button>
                      <p className="text-center text-[10px] text-muted-foreground italic uppercase tracking-widest pt-2">
                        By submitting this, you agree to our privacy policy and terms of service.
                      </p>
                   </form>
                )}
             </div>
          </motion.div>
        </div>
      </div>
    </BaseLayout>
  );
};

const ContactInfoItem = ({ icon: Icon, label, value, color }: any) => {
  return (
    <div className="flex items-center gap-6 group">
       <div className={`p-5 rounded-3xl ${color} transition-transform duration-300 group-hover:scale-110 shadow-soft border border-black/5 dark:border-white/5`}>
          <Icon className="w-6 h-6" />
       </div>
       <div>
          <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
          <p className="text-lg font-bold tracking-tight text-foreground">{value}</p>
       </div>
    </div>
  );
};

export default Contact;
