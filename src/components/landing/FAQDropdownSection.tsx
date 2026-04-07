import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, ShieldCheck, Globe, HandHeart } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How do I start a fundraiser for someone in need?",
    answer: "Starting a fundraiser is simple. Sign up for an account, click 'Create Request', fill in the details about the person or community in need, upload proof or photos, and set your goal. Our team will review and approve it within 24 hours.",
    icon: HandHeart,
  },
  {
    question: "Is my donation secure and transparent?",
    answer: "Yes, we use industry-standard encryption for all transactions. HopeConnect is committed to transparency; we provide detailed reports on how every dollar is spent, and you can track your impact directly from your dashboard.",
    icon: ShieldCheck,
  },
  {
    question: "What percentage of my donation goes to the cause?",
    answer: "We strive to maximize impact. 95% of every donation goes directly to the recipient. The remaining 5% covers essential processing fees and platform maintenance to keep HopeConnect running for everyone.",
    icon: Globe,
  },
  {
    question: "Can I donate from anywhere in the world?",
    answer: "Absolutely! HopeConnect supports international payments in over 100 currencies. No matter where you are, you can make a global impact and help someone in need across the world.",
    icon: HelpCircle,
  },
];

const FAQDropdownSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-secondary/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight mb-4">
            Commonly Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg italic">
            "Answering your questions, building your trust."
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-border bg-background overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-2xl bg-secondary/60 ${activeIndex === index ? "text-primary bg-primary/10" : "text-muted-foreground"} transition-colors`}>
                    <faq.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-lg font-bold tracking-tight ${activeIndex === index ? "text-primary" : "text-foreground"}`}>
                    {faq.question}
                  </span>
                </div>
                <div className={`p-1.5 rounded-full border border-border transition-transform duration-300 ${activeIndex === index ? "rotate-180 bg-primary/10 border-primary/20 text-primary" : "text-muted-foreground"}`}>
                  {activeIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-border/50 bg-secondary/10">
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQDropdownSection;
