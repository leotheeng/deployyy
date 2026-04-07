import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Contact Us
            </span>
            <h2 className="text-3xl font-heading font-bold mb-4">
              Get In <span className="text-gradient-hero">Touch</span>
            </h2>
            <p className="text-muted-foreground mb-8">Have questions? We'd love to hear from you.</p>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "hello@hopeconnect.org" },
                { icon: Phone, label: "+1 (555) 123-4567" },
                { icon: MapPin, label: "San Francisco, CA" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="First Name" required className="px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all" />
              <input placeholder="Last Name" required className="px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all" />
            </div>
            <input type="email" placeholder="Email" required className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all" />
            <textarea placeholder="Your Message" rows={4} required className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all resize-none" />
            <button
              type="submit"
              className="w-full py-3 rounded-xl gradient-hero text-primary-foreground font-semibold hover:opacity-90 transition-all duration-300"
            >
              {submitted ? "✓ Message Sent!" : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
