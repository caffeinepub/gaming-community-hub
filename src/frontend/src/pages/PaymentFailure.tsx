import { XCircle } from "lucide-react";
import { motion } from "motion/react";

interface PaymentFailureProps {
  onNavigate: (path: string) => void;
}

export default function PaymentFailure({ onNavigate }: PaymentFailureProps) {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center px-6"
      data-ocid="payment_failure.page"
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
              background: "rgba(239,68,68,0.15)",
              border: "2px solid rgba(239,68,68,0.4)",
            }}
          >
            <XCircle size={48} style={{ color: "#EF4444" }} />
          </div>
        </motion.div>

        <h1 className="text-3xl font-bold text-white mb-3">Payment Failed</h1>
        <p className="mb-8" style={{ color: "#9AA8B6" }}>
          Something went wrong with your payment. No charges were made. Please
          try again or contact support.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => onNavigate("/games")}
            className="px-8 py-3 rounded-lg font-bold text-sm transition-all"
            style={{ background: "#2F7DFF", color: "white" }}
            data-ocid="payment_failure.primary_button"
          >
            Try Again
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
            data-ocid="payment_failure.secondary_button"
          >
            Go Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}
