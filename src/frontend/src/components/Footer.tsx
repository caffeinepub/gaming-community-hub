import { Gamepad2 } from "lucide-react";

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer style={{ background: "#0F1722", borderTop: "1px solid #1E2D3D" }}>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="flex items-center gap-2"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #2F7DFF, #3DB7FF)",
              }}
            >
              <Gamepad2 size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg">
              <span className="text-white">Gaming</span>
              <span style={{ color: "#3DB7FF" }}>Hub</span>
            </span>
          </button>

          <div className="flex items-center gap-6">
            {["About", "Contact", "Terms", "Privacy", "Support", "Forums"].map(
              (link) => (
                <button
                  type="button"
                  key={link}
                  className="text-xs font-semibold tracking-widest uppercase transition-colors hover:text-white"
                  style={{ color: "#7C8794" }}
                >
                  {link}
                </button>
              ),
            )}
          </div>

          <div className="flex items-center gap-4">
            {["Discord", "Twitch", "Twitter", "YouTube"].map((social) => (
              <button
                type="button"
                key={social}
                className="text-xs transition-colors hover:text-white"
                style={{ color: "#4B5563" }}
              >
                {social}
              </button>
            ))}
          </div>

          <p className="text-xs" style={{ color: "#4B5563" }}>
            &copy; 2026 GamingHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
