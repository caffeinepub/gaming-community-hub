import {
  Bell,
  ChevronDown,
  Gamepad2,
  LogOut,
  MessageSquare,
  User,
} from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Games", href: "/games" },
  { label: "Forums", href: "/forum" },
  { label: "Profiles", href: "/profile" },
  { label: "Community", href: "/dashboard" },
];

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();

  return (
    <nav className="gaming-nav sticky top-0 z-50">
      <div
        className="max-w-7xl mx-auto px-6 flex items-center justify-between"
        style={{ height: 68 }}
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate("/")}
          className="flex items-center gap-2 flex-shrink-0"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #2F7DFF, #3DB7FF)" }}
          >
            <Gamepad2 size={18} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            <span className="text-white">Gaming</span>
            <span style={{ color: "#3DB7FF" }}>Hub</span>
          </span>
        </button>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => onNavigate(link.href)}
              data-ocid={`nav.${link.label.toLowerCase()}.link`}
              className={`nav-link ${
                currentPath === link.href ||
                (link.href === "/games" && currentPath === "/games")
                  ? "active"
                  : ""
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {isLoggedIn && (
            <>
              <button
                type="button"
                className="relative p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <Bell size={20} style={{ color: "#B7C3CF" }} />
                <span className="badge-notification absolute -top-1 -right-1">
                  3
                </span>
              </button>
              <button
                type="button"
                className="relative p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <MessageSquare size={20} style={{ color: "#B7C3CF" }} />
                <span className="badge-notification absolute -top-1 -right-1">
                  7
                </span>
              </button>
            </>
          )}

          {isLoggedIn ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{
                    background: "linear-gradient(135deg, #2F7DFF, #8B5CF6)",
                  }}
                >
                  AG
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-sm font-semibold text-white">
                    AlexGamer
                  </div>
                  <div className="text-xs" style={{ color: "#9AA8B6" }}>
                    Level 38
                  </div>
                </div>
                <ChevronDown size={14} style={{ color: "#9AA8B6" }} />
              </button>

              {showUserMenu && (
                <div
                  className="absolute right-0 mt-2 w-48 rounded-xl border py-1 shadow-xl"
                  style={{ background: "#1A2430", borderColor: "#2A3543" }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate("/profile");
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/5 transition-colors"
                    style={{ color: "#E2E8F0" }}
                  >
                    <User size={15} />
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/5 transition-colors"
                    style={{ color: "#FF4D4F" }}
                  >
                    <LogOut size={15} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={login}
              disabled={isLoggingIn}
              className="btn-primary text-sm"
              data-ocid="nav.sign_in.button"
            >
              {isLoggingIn ? "Connecting..." : "Sign In"}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
