import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface PaymentSuccessProps {
  onNavigate: (path: string) => void;
}

export default function PaymentSuccess({ onNavigate }: PaymentSuccessProps) {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center px-6"
      data-ocid="payment_success.page"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2, duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(34,197,94,0.15)",
              border: "2px solid rgba(34,197,94,0.4)",
            }}
          >
            <CheckCircle size={48} style={{ color: "#22C55E" }} />
          </div>
        </motion.div>

        <h1 className="text-3xl font-bold text-white mb-3">
          Payment Successful!
        </h1>
        <p className="mb-8" style={{ color: "#9AA8B6" }}>
          Your purchase was completed. Get ready to play — your game is now
          available in your library.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => onNavigate("/games")}
            className="px-8 py-3 rounded-lg font-bold text-sm transition-all"
            style={{ background: "#2F7DFF", color: "white" }}
            data-ocid="payment_success.primary_button"
          >
            ← Back to Games
          </button>
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="px-8 py-3 rounded-lg font-bold text-sm transition-all"
            style={{
              background: "rgba(255,255,255,0.07)",
              color: "#9AA8B6",
              border: "1px solid #2A3543",
            }}
            data-ocid="payment_success.secondary_button"
          >
            Go Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
