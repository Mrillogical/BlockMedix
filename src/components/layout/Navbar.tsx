import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/store/AuthContext";
import { motion } from "framer-motion";
import { Shield, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const dashboardPath = user ? `/dashboard/${user.role}` : "/login";

  const navLinks = isAuthenticated
    ? [
        { to: dashboardPath, label: "Dashboard" },
        { to: "/", label: "Home" },
      ]
    : [
        { to: "/", label: "Home" },
        { to: "/#about", label: "About" },
        { to: "/login", label: "Login" },
        { to: "/register", label: "Register" },
      ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="nav-glass fixed top-0 left-0 right-0 z-50"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-teal flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-xl text-foreground">BlockMedix</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.to ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {isAuthenticated && (
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium bg-accent text-accent-foreground px-2 py-1 rounded-full capitalize">
                {user?.role}
              </span>
              <Button variant="ghost" size="sm" onClick={logout} className="text-muted-foreground">
                <LogOut className="w-4 h-4 mr-1" /> Logout
              </Button>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-background border-t border-border px-4 pb-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm text-muted-foreground hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          {isAuthenticated && (
            <button onClick={() => { logout(); setMobileOpen(false); }} className="text-sm text-destructive py-2">
              Logout
            </button>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
