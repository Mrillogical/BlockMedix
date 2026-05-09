import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar, FileText, Stethoscope, Shield, ToggleLeft, ToggleRight,
  Clock, User, Eye, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/store/AuthContext";
import Navbar from "@/components/layout/Navbar";
import { SAMPLE_DOCTORS, SAMPLE_APPOINTMENTS } from "@/lib/blockchain";
import { useToast } from "@/hooks/use-toast";

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"overview" | "doctors" | "appointments" | "records" | "consent">("overview");

  const [consents, setConsents] = useState<Record<string, boolean>>({
    d1: true, d2: false, d3: false, d4: true, d5: false,
  });

  const [auditLog] = useState([
    { id: "1", doctor: "Dr. Sehaj Bral", action: "Viewed medical history", time: "2 hours ago", allowed: true },
    { id: "2", doctor: "Dr. Rahul", action: "Viewed lab results", time: "1 day ago", allowed: true },
    { id: "3", doctor: "Dr. Ankit Yadav", action: "Access denied - no consent", time: "2 days ago", allowed: false },
  ]);

  const toggleConsent = (doctorId: string) => {
    setConsents((prev) => {
      const newState = !prev[doctorId];
      toast({
        title: newState ? "Access Granted" : "Access Revoked",
        description: `Consent ${newState ? "granted to" : "revoked from"} ${SAMPLE_DOCTORS.find(d => d.id === doctorId)?.name}. Transaction recorded on blockchain.`,
      });
      return { ...prev, [doctorId]: newState };
    });
  };

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: Eye },
    { id: "doctors" as const, label: "Doctors", icon: Stethoscope },
    { id: "appointments" as const, label: "Appointments", icon: Calendar },
    { id: "records" as const, label: "Records", icon: FileText },
    { id: "consent" as const, label: "Consent", icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 px-4 pb-12">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-heading font-bold text-foreground mb-1">Welcome, {user?.name || "Patient"}</h1>
            <p className="text-sm text-muted-foreground mb-6">Patient Dashboard — Manage your health data securely</p>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
                }`}
              >
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>

          {/* Overview */}
          {activeTab === "overview" && (
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: "Upcoming Appointments", value: "2", icon: Calendar, color: "text-primary" },
                { label: "Active Consents", value: Object.values(consents).filter(Boolean).length.toString(), icon: Shield, color: "text-emerald" },
                { label: "Medical Records", value: "8", icon: FileText, color: "text-teal" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-6">
                  <div className="flex items-center justify-between mb-3">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    <span className="text-3xl font-heading font-bold text-foreground">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Doctors List */}
          {activeTab === "doctors" && (
            <div className="grid md:grid-cols-2 gap-4">
              {SAMPLE_DOCTORS.map((doc) => (
                <div key={doc.id} className="glass-card p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{doc.name}</h3>
                      <p className="text-sm text-muted-foreground">{doc.specialty}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gold">★ {doc.rating}</span>
                        <span className={`text-xs ${doc.available ? "text-emerald" : "text-destructive"}`}>
                          {doc.available ? "Available" : "Unavailable"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" disabled={!doc.available} onClick={() => toast({ title: "Appointment Requested", description: `Request sent to ${doc.name}` })}>
                    Book
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Appointments */}
          {activeTab === "appointments" && (
            <div className="space-y-4">
              {SAMPLE_APPOINTMENTS.filter(a => a.patientId === "p1").map((apt) => (
                <div key={apt.id} className="glass-card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{apt.doctorName}</h3>
                      <p className="text-sm text-muted-foreground">{apt.symptoms}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {apt.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {apt.time}</span>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      apt.status === "confirmed" ? "bg-emerald/10 text-emerald" : "bg-gold/10 text-gold"
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Records */}
          {activeTab === "records" && (
            <div className="space-y-4">
              {[
                { id: "r1", title: "Blood Test Results", date: "2026-04-10", doctor: "Dr. Sehaj Bral", hash: "0xa3f2...8b1c" },
                { id: "r2", title: "ECG Report", date: "2026-03-28", doctor: "Dr. Sehaj Bral", hash: "0xb7e1...4d2a" },
                { id: "r3", title: "X-Ray - Chest", date: "2026-03-15", doctor: "Dr. Rahul", hash: "0xc9d4...7f3e" },
              ].map((record) => (
                <div key={record.id} className="glass-card p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <FileText className="w-8 h-8 text-primary" />
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{record.title}</h3>
                      <p className="text-xs text-muted-foreground">{record.doctor} • {record.date}</p>
                      <p className="text-xs text-primary/60 font-mono mt-1">IPFS: {record.hash}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              ))}
            </div>
          )}

          {/* Consent Management */}
          {activeTab === "consent" && (
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h2 className="font-heading font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" /> Doctor Access Control
                </h2>
                <div className="space-y-3">
                  {SAMPLE_DOCTORS.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                        </div>
                      </div>
                      <button onClick={() => toggleConsent(doc.id)} className="flex items-center gap-2">
                        {consents[doc.id] ? (
                          <ToggleRight className="w-8 h-8 text-emerald" />
                        ) : (
                          <ToggleLeft className="w-8 h-8 text-muted-foreground" />
                        )}
                        <span className={`text-xs font-medium ${consents[doc.id] ? "text-emerald" : "text-muted-foreground"}`}>
                          {consents[doc.id] ? "Granted" : "Revoked"}
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Audit Trail */}
              <div className="glass-card p-6">
                <h2 className="font-heading font-semibold text-lg text-foreground mb-4">Access Audit Trail</h2>
                <div className="space-y-3">
                  {auditLog.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between py-2 text-sm">
                      <div>
                        <p className="text-foreground font-medium">{entry.doctor}</p>
                        <p className="text-xs text-muted-foreground">{entry.action}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs font-medium ${entry.allowed ? "text-emerald" : "text-destructive"}`}>
                          {entry.allowed ? "Allowed" : "Denied"}
                        </span>
                        <p className="text-xs text-muted-foreground">{entry.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
