import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import { HelpRequest } from "@/lib/mock-data";

interface DonateModalProps {
  request: HelpRequest;
  onClose: () => void;
  onDonate: (amount: number, message: string) => void;
}

const presets = [10, 25, 50, 100, 250, 500];

const DonateModal = ({ request, onClose, onDonate }: DonateModalProps) => {
  const [amount, setAmount] = useState<number>(25);
  const [customAmount, setCustomAmount] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDonate = async () => {
    const donationAmount = customAmount ? Number(customAmount) : amount;
    if (donationAmount <= 0) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    onDonate(donationAmount, message);
    setLoading(false);
  };

  const remaining = request.goalAmount - request.raisedAmount;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-card rounded-3xl p-8 w-full max-w-md shadow-elevated border border-border"
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-heading font-bold text-xl">Donate</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{request.title}</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-muted-foreground mb-4">
            ${remaining.toLocaleString()} still needed to reach the goal.
          </p>

          {/* Preset amounts */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {presets.map(p => (
              <button
                key={p}
                onClick={() => { setAmount(p); setCustomAmount(""); }}
                className={`py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  amount === p && !customAmount
                    ? "gradient-hero text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                ${p}
              </button>
            ))}
          </div>

          <input
            type="number"
            placeholder="Custom amount"
            value={customAmount}
            onChange={(e) => { setCustomAmount(e.target.value); setAmount(0); }}
            className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all mb-4"
          />

          <textarea
            placeholder="Leave a message (optional)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:ring-2 focus:ring-ring outline-none transition-all resize-none mb-6"
          />

          <button
            onClick={handleDonate}
            disabled={loading || (!amount && !customAmount)}
            className="w-full py-3.5 rounded-xl gradient-hero text-primary-foreground font-semibold text-lg hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
            Donate ${customAmount || amount}
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DonateModal;
