import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth, UserRole } from "@/store/AuthContext";
import { motion } from "framer-motion";
import { Shield, User, Stethoscope, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const ROLES: { value: UserRole; label: string; icon: React.ElementType; desc: string }[] = [
  { value: "patient", label: "Patient", icon: User, desc: "Book appointments & manage records" },
  { value: "doctor", label: "Doctor", icon: Stethoscope, desc: "Manage patients & medical records" },
  { value: "admin", label: "Admin", icon: Settings, desc: "Monitor blockchain & system" },
];

const Register: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", username: "", password: "", role: "patient" as UserRole });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const update = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast({ title: "Weak password", description: "Password must be at least 6 characters", variant: "destructive" });
      return;
    }
    setLoading(true);
    const success = await register(form);
    setLoading(false);
    if (success) {
      toast({ title: "Account created!", description: "Welcome to BlockMedix" });
      navigate(`/dashboard/${form.role}`);
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-2xl text-secondary-foreground">BlockMedix</span>
          </Link>
          <h1 className="text-2xl font-heading font-bold text-secondary-foreground">Create your account</h1>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div>
              <Label className="text-foreground mb-2 block">Select Role</Label>
              <div className="grid grid-cols-3 gap-3">
                {ROLES.map((r) => (
                  <button
                    type="button"
                    key={r.value}
                    onClick={() => update("role", r.value)}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      form.role === r.value
                        ? "border-primary bg-accent"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <r.icon className={`w-5 h-5 mx-auto mb-1 ${form.role === r.value ? "text-primary" : "text-muted-foreground"}`} />
                    <div className="text-xs font-medium text-foreground">{r.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-foreground">Full Name</Label>
                <Input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} required className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="username" className="text-foreground">Username</Label>
                <Input id="username" value={form.username} onChange={(e) => update("username", e.target.value)} required className="mt-1.5" />
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required className="mt-1.5" />
            </div>

            <div>
              <Label htmlFor="phone" className="text-foreground">Phone</Label>
              <Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="mt-1.5" />
            </div>

            <div>
              <Label htmlFor="regpassword" className="text-foreground">Password</Label>
              <Input id="regpassword" type="password" value={form.password} onChange={(e) => update("password", e.target.value)} required className="mt-1.5" placeholder="Min 6 characters" />
            </div>

            <Button type="submit" disabled={loading} className="w-full gradient-teal text-primary-foreground font-heading font-semibold border-0">
              {loading ? "Creating..." : "Create Account"}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-secondary-foreground/60 mt-6">
          Already have an account? <Link to="/login" className="text-teal-glow hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
