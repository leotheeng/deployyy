import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amina Yusuf",
    role: "Help Seeker",
    text: "HopeConnect helped me raise funds for my son's surgery in just 3 weeks. The kindness of strangers saved his life. I'm forever grateful.",
    rating: 5,
  },
  {
    name: "James Walker",
    role: "Donor",
    text: "I've been looking for a transparent platform to donate. HopeConnect's verification system gives me confidence that my money reaches the right people.",
    rating: 5,
  },
  {
    name: "Dr. Priya Sharma",
    role: "NGO Partner",
    text: "As an NGO, we've partnered with HopeConnect to reach more beneficiaries. The platform is intuitive and the impact tracking is outstanding.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-hope-purple/10 text-hope-purple text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Stories of <span className="text-gradient-hero">Impact</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8 relative group hover:shadow-card transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-foreground/80 leading-relaxed mb-6">{t.text}</p>
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-hope-amber text-hope-amber" />
                ))}
              </div>
              <div>
                <div className="font-heading font-bold">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
