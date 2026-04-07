import BaseLayout from "@/components/layout/BaseLayout";
import { motion } from "framer-motion";
import { Heart, Globe, Users, Target, CheckCircle2, Linkedin, Twitter, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const teamStats = [
  { label: "Founded", value: "2024" },
  { label: "Community", value: "100K+" },
  { label: "Donations", value: "$4.2M" },
  { label: "Impact", value: "500K+" },
];

const teamMembers = [
  {
    name: "Alex Rivera",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
    bio: "Passionate about impact tech and community building.",
  },
  {
    name: "Sarah Chen",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
    bio: "Ex-NGO lead with 10+ years experience in humanitarian aid.",
  },
  {
    name: "Marcus Thorne",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    bio: "Tech enthusiast focused on scalable social platforms.",
  },
  {
    name: "Elena Rossi",
    role: "Community Lead",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    bio: "Direct liaison between donors and local communities.",
  },
];

const About = () => {
  return (
    <BaseLayout>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-background">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6"
            >
              <Target className="w-4 h-4" />
              <span>Our Mission & Vision</span>
            </motion.div>
            <h1 className="text-4xl md:text-7xl font-heading font-black tracking-tight mb-8">
              Empowering global <br/>kindness through <span className="text-primary">tech.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed italic">
              "We believe every person has the power to change a life. Our goal is to make 
              giving as simple, transparent, and direct as possible, bridging the gap 
              between hope and action."
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {teamStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <h4 className="text-3xl md:text-5xl font-heading font-black text-primary mb-1">{stat.value}</h4>
                <p className="text-xs uppercase tracking-widest font-black text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Details */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2923216?q=80&w=800&auto=format&fit=crop" 
                alt="Our values" 
                className="rounded-[40px] shadow-2xl border-4 border-white/10"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight">How we make a <br/>lasting impact.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Since our founding in 2024, HopeConnect has been at the forefront of digital philanthropy. 
                Our platform prioritizes direct aid, ensuring that the highest possible percentage 
                of every donation reaches those who need it most.
              </p>
              <div className="space-y-4">
                <ValueItem title="Total Financial Transparency" />
                <ValueItem title="100% Verified Community Cases" />
                <ValueItem title="Direct Peer-to-Peer Transactions" />
                <ValueItem title="Global Support, Local Action" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-6xl font-heading font-black tracking-tight mb-4">Meet the Visionaries</h2>
            <p className="text-muted-foreground italic text-lg max-w-xl mx-auto">
              The compassionate team behind the tech, working tirelessly to serve communities in need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className="aspect-[4/5] rounded-[32px] overflow-hidden bg-muted mb-6 relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="flex gap-4">
                       <Linkedin className="w-5 h-5 text-white cursor-pointer hover:text-primary transition-colors" />
                       <Twitter className="w-5 h-5 text-white cursor-pointer hover:text-primary transition-colors" />
                       <Mail className="w-5 h-5 text-white cursor-pointer hover:text-primary transition-colors" />
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-bold tracking-tight">{member.name}</h4>
                <p className="text-xs uppercase tracking-widest font-black text-primary mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Community Section */}
      <section className="py-24 md:py-32 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <Globe className="w-16 h-16 mx-auto mb-10 opacity-50" />
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tight mb-8 leading-tight">
            Ready to contribute <br/>to global change?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-12 italic">
            "We are not just a platform, we are a global movement of kindness."
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 rounded-2xl bg-white text-primary font-black text-lg shadow-xl hover:-translate-y-1 transition-all">Join Our Team</button>
            <button className="px-10 py-5 rounded-2xl border border-white/30 text-white font-black text-lg hover:bg-white/10 transition-all">Volunteer Hub</button>
          </div>
        </div>
      </section>
    </BaseLayout>
  );
};

const ValueItem = ({ title }: { title: string }) => (
  <div className="flex items-center gap-3">
    <CheckCircle2 className="w-5 h-5 text-primary" />
    <span className="font-bold tracking-tight text-lg">{title}</span>
  </div>
);

export default About;
