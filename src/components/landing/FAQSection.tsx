import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How does HopeConnect verify requests?",
    a: "Every request goes through a review process by our admin team. We verify documentation, contact the seeker, and ensure legitimacy before approving requests.",
  },
  {
    q: "Is my donation secure?",
    a: "Absolutely. We use industry-standard encryption and secure payment processing. All transactions are tracked and transparent.",
  },
  {
    q: "Can I donate anonymously?",
    a: "Yes! You can choose to donate anonymously. Your personal details won't be shared with the help seeker.",
  },
  {
    q: "What categories of help are supported?",
    a: "We support medical emergencies, financial crises, disaster relief, education funding, and general emergency support.",
  },
  {
    q: "How do I withdraw donated funds?",
    a: "Help seekers can request withdrawals once their request is active. Funds are transferred via secure bank transfer or mobile money.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold">
            Frequently Asked <span className="text-gradient-hero">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left font-heading font-semibold hover:bg-secondary/50 transition-colors"
              >
                {faq.q}
                <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
