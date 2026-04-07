import { HelpRequest, categoryColors, urgencyColors } from "@/lib/mock-data";
import { MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface RequestCardProps {
  request: HelpRequest;
  onDonate?: (request: HelpRequest) => void;
}

const RequestCard = ({ request, onDonate }: RequestCardProps) => {
  const progress = Math.min((request.raisedAmount / request.goalAmount) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-card transition-all duration-300 group"
    >
      {/* Image placeholder */}
      <div className="h-40 gradient-hero opacity-80 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${categoryColors[request.category]}`}>
            {request.category}
          </span>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${urgencyColors[request.urgency]}`}>
            {request.urgency}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-heading font-bold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {request.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{request.description}</p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {request.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {request.createdAt}
          </span>
        </div>

        {/* Progress bar */}
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="font-semibold">${request.raisedAmount.toLocaleString()}</span>
            <span className="text-muted-foreground">of ${request.goalAmount.toLocaleString()}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full gradient-hero"
            />
          </div>
          <div className="text-right text-xs text-muted-foreground mt-1">{Math.round(progress)}%</div>
        </div>

        {request.status === "active" && onDonate && (
          <button
            onClick={() => onDonate(request)}
            className="w-full py-2.5 rounded-xl gradient-hero text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all"
          >
            Donate Now
          </button>
        )}
        {request.status === "completed" && (
          <div className="w-full py-2.5 rounded-xl bg-primary/10 text-primary font-semibold text-sm text-center">
            ✓ Fully Funded
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default RequestCard;
