import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Loader2, Heart, HandHeart } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { UserRole } from "@/lib/mock-data";

interface AuthFormsProps {
  onSuccess: () => void;
}

const AuthForms = ({ onSuccess }: AuthFormsProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, signup } = useAuth();

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("helper");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        if (password.length < 6) {
          setError("Password must be at least 6 characters");
          setLoading(false);
          return;
        }
        await signup(name, email, password, role);
      }
      onSuccess();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="auth" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 flex justify-center">
        <motion.div
          layout
          className="w-full max-w-md glass-strong rounded-3xl p-8 shadow-elevated"
        >
          {/* Tab toggle */}
          <div className="flex rounded-xl bg-secondary p-1 mb-8">
            <button
              onClick={() => { setIsLogin(true); setError(""); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${isLogin ? "gradient-hero text-primary-foreground shadow-soft" : "text-muted-foreground"}`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(""); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${!isLogin ? "gradient-hero text-primary-foreground shadow-soft" : "text-muted-foreground"}`}
            >
              Sign Up
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? "login" : "signup"}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {!isLogin && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Full Name</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all"
                    />
                  </div>

                  {/* Role selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2">I want to...</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRole("seeker")}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${role === "seeker" ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
                      >
                        <Heart className={`w-6 h-6 ${role === "seeker" ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="text-sm font-medium">Seek Help</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("helper")}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${role === "helper" ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
                      >
                        <HandHeart className={`w-6 h-6 ${role === "helper" ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="text-sm font-medium">Give Help</span>
                      </button>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-12 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-destructive text-sm font-medium">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl gradient-hero text-primary-foreground font-semibold text-lg hover:opacity-90 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                {isLogin ? "Sign In" : "Create Account"}
              </button>

              {isLogin && (
                <p className="text-center text-sm text-muted-foreground">
                  Demo: use any email to sign in. Try <span className="text-primary font-medium">admin@hopeconnect.org</span> for admin.
                </p>
              )}
            </motion.form>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default AuthForms;
