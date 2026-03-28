import { useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Admin from "./pages/Admin";
import Dashboard from "./pages/Dashboard";
import Forum from "./pages/Forum";
import Games from "./pages/Games";
import Home from "./pages/Home";
import PaymentFailure from "./pages/PaymentFailure";
import PaymentSuccess from "./pages/PaymentSuccess";
import PostDetail from "./pages/PostDetail";
import Profile from "./pages/Profile";

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname || "/");

  const navigate = (newPath: string) => {
    setPath(newPath);
    window.history.pushState({}, "", newPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    if (path.startsWith("/post/")) {
      const postId = path.replace("/post/", "");
      return <PostDetail postId={postId} onNavigate={navigate} />;
    }
    switch (path) {
      case "/":
        return <Home onNavigate={navigate} />;
      case "/forum":
        return <Forum onNavigate={navigate} />;
      case "/games":
        return <Games onNavigate={navigate} />;
      case "/profile":
        return <Profile onNavigate={navigate} />;
      case "/dashboard":
        return <Dashboard onNavigate={navigate} />;
      case "/admin":
        return <Admin onNavigate={navigate} />;
      case "/payment-success":
        return <PaymentSuccess onNavigate={navigate} />;
      case "/payment-failure":
        return <PaymentFailure onNavigate={navigate} />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#0B1119" }}
    >
      <Navbar currentPath={path} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
