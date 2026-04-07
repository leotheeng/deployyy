import BaseLayout from "@/components/layout/BaseLayout";
import AuthForms from "@/components/landing/AuthForms";
import { motion } from "framer-motion";
import { Heart, ShieldCheck, Globe, Users, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { useEffect } from "react";

const Auth = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  return (
    <BaseLayout showFooter={false}>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-secondary/10">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 bg-background rounded-[48px] overflow-hidden shadow-2xl border border-border p-2">
            
            {/* Left Side - Visuals & Branding */}
            <div className="hidden lg:flex flex-col justify-between p-16 rounded-[40px] bg-primary relative overflow-hidden group">
               {/* Background Decorative Circles */}
               <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
               <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-black/10 rounded-full blur-2xl group-hover:bg-black/20 transition-all duration-700" />
               
               <div className="relative z-10">
                  <Link to="/" className="flex items-center gap-2 mb-16 text-white group/back">
                     <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                     <span className="font-bold tracking-tight text-sm">Back to Home</span>
                  </Link>

                  <div className="flex items-center gap-3 mb-10">
                     <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-lg">
                        <Heart className="w-7 h-7" />
                     </div>
                     <span className="text-white text-3xl font-heading font-black tracking-tighter">HopeConnect</span>
                  </div>

                  <h1 className="text-4xl md:text-5xl font-heading font-black text-white leading-tight mb-8 tracking-tighter">
                    Join the world's <br/>kindest community.
                  </h1>
                  <p className="text-white/80 text-xl leading-relaxed italic max-w-sm mb-12">
                    "Every person has the power to change someone's life."
                  </p>

                  <div className="space-y-6">
                     <AuthFeatureItem 
                      icon={ShieldCheck} 
                      text="Safe and secure donations" 
                      color="bg-white/15 text-white" 
                     />
                     <AuthFeatureItem 
                      icon={Globe} 
                      text="Worldwide impact tracking" 
                      color="bg-white/15 text-white" 
                     />
                     <AuthFeatureItem 
                      icon={Users} 
                      text="Connect with compassionate souls" 
                      color="bg-white/15 text-white" 
                     />
                  </div>
               </div>

               <div className="relative z-10 pt-16 border-t border-white/10">
                  <p className="text-white/60 text-sm italic">
                    Trusted by over 100,000+ donors and 500+ organizations worldwide.
                  </p>
               </div>
            </div>

            {/* Right Side - Auth Forms */}
            <div className="p-8 md:p-14 lg:p-20 flex flex-col justify-center">
               <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto w-full"
               >
                  <div className="lg:hidden flex justify-center mb-10">
                      <div className="flex items-center gap-2">
                        <Heart className="w-6 h-6 text-primary" />
                        <span className="text-2xl font-bold tracking-tighter">HopeConnect</span>
                      </div>
                  </div>
                  
                  <AuthForms onSuccess={() => navigate("/")} />
               </motion.div>
            </div>
        </div>
      </div>
    </BaseLayout>
  );
};

const AuthFeatureItem = ({ icon: Icon, text, color }: any) => {
  return (
    <div className="flex items-center gap-4">
       <div className={`p-2.5 rounded-xl ${color}`}>
          <Icon className="w-5 h-5" />
       </div>
       <span className="text-white font-bold tracking-tight text-sm">{text}</span>
    </div>
  );
};

export default Auth;
