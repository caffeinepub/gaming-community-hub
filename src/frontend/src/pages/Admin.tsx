import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, Settings, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  useIsStripeConfigured,
  useSetStripeConfiguration,
} from "../hooks/useQueries";

interface AdminProps {
  onNavigate: (path: string) => void;
}

export default function Admin({ onNavigate: _onNavigate }: AdminProps) {
  const { data: isConfigured, isLoading } = useIsStripeConfigured();
  const {
    mutateAsync: setConfig,
    isPending,
    isSuccess,
    isError,
  } = useSetStripeConfiguration();

  const [secretKey, setSecretKey] = useState("");
  const [countries, setCountries] = useState("US, CA, GB, AU, DE, FR");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!secretKey.trim()) return;
    const allowedCountries = countries
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);
    await setConfig({ secretKey: secretKey.trim(), allowedCountries });
    setSecretKey("");
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <Settings size={24} style={{ color: "#2F7DFF" }} />
          <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
        </div>
        <p style={{ color: "#9AA8B6" }}>Manage Stripe payment configuration</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl p-6"
        style={{ background: "#0E1A27", border: "1px solid #2A3543" }}
        data-ocid="admin.panel"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">
            Stripe Configuration
          </h2>
          {isLoading ? (
            <Badge
              style={{ background: "rgba(255,255,255,0.07)", color: "#9AA8B6" }}
            >
              Checking...
            </Badge>
          ) : isConfigured ? (
            <div
              className="flex items-center gap-1.5"
              style={{ color: "#22C55E" }}
            >
              <CheckCircle size={16} />
              <span className="text-sm font-medium">Configured</span>
            </div>
          ) : (
            <div
              className="flex items-center gap-1.5"
              style={{ color: "#EF4444" }}
            >
              <XCircle size={16} />
              <span className="text-sm font-medium">Not configured</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label className="text-sm font-medium" style={{ color: "#9AA8B6" }}>
              Stripe Secret Key
            </Label>
            <Input
              type="password"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              placeholder="sk_live_..."
              className="bg-transparent border-[#2A3543] text-white placeholder:text-[#7C8794] focus-visible:ring-blue-500"
              data-ocid="admin.input"
            />
            <p className="text-xs" style={{ color: "#7C8794" }}>
              Your Stripe secret key from the Stripe dashboard. Keep this
              private.
            </p>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium" style={{ color: "#9AA8B6" }}>
              Allowed Countries
            </Label>
            <Input
              value={countries}
              onChange={(e) => setCountries(e.target.value)}
              placeholder="US, CA, GB..."
              className="bg-transparent border-[#2A3543] text-white placeholder:text-[#7C8794] focus-visible:ring-blue-500"
              data-ocid="admin.input"
            />
            <p className="text-xs" style={{ color: "#7C8794" }}>
              Comma-separated ISO country codes for payment availability.
            </p>
          </div>

          {isSuccess && (
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm"
              style={{
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.3)",
                color: "#22C55E",
              }}
              data-ocid="admin.success_state"
            >
              <CheckCircle size={16} />
              Stripe configuration saved successfully!
            </div>
          )}

          {isError && (
            <div
              className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm"
              style={{
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: "#EF4444",
              }}
              data-ocid="admin.error_state"
            >
              <XCircle size={16} />
              Failed to save configuration. Please try again.
            </div>
          )}

          <button
            type="submit"
            disabled={isPending || !secretKey.trim()}
            className="w-full py-3 rounded-lg font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ background: "#2F7DFF", color: "white" }}
            data-ocid="admin.submit_button"
          >
            {isPending ? (
              <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : null}
            {isPending ? "Saving..." : "Save Configuration"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
