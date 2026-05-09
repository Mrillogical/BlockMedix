import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, Calendar, FileText, CheckCircle, XCircle, Clock, ChevronRight, Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/store/AuthContext";
import Navbar from "@/components/layout/Navbar";
import { SAMPLE_PATIENTS, SAMPLE_APPOINTMENTS } from "@/lib/blockchain";
import { useToast } from "@/hooks/use-toast";

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"overview" | "patients" | "appointments" | "records">("overview");
  const [appointments, setAppointments] = useState(SAMPLE_APPOINTMENTS);

  const updateAptStatus = (id: string, status: "confirmed" | "rejected") => {
    setAppointments((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
    toast({ title: `Appointment ${status}`, description: `Appointment has been ${status}. Notification sent to patient.` });
  };

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: Users },
    { id: "patients" as const, label: "My Patients", icon: Users },
    { id: "appointments" as const, label: "Appointments", icon: Calendar },
    { id: "records" as const, label: "Add Record", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 px-4 pb-12">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-heading font-bold text-foreground mb-1">Dr. {user?.name?.replace("Dr. ", "") || "Doctor"}</h1>
            <p className="text-sm text-muted-foreground mb-6">Doctor Dashboard — Manage patients & records</p>
          </motion.div>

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

          {activeTab === "overview" && (
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: "Active Patients", value: SAMPLE_PATIENTS.filter(p => p.consentGiven).length.toString(), icon: Users, color: "text-primary" },
                { label: "Pending Appointments", value: appointments.filter(a => a.status === "pending").length.toString(), icon: Clock, color: "text-gold" },
                { label: "Records Added", value: "24", icon: FileText, color: "text-emerald" },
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

          {activeTab === "patients" && (
            <div className="space-y-4">
              {SAMPLE_PATIENTS.map((patient) => (
                <div key={patient.id} className="glass-card p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{patient.name}</h3>
                      <p className="text-sm text-muted-foreground">Age: {patient.age} • {patient.condition}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      patient.consentGiven ? "bg-emerald/10 text-emerald" : "bg-destructive/10 text-destructive"
                    }`}>
                      {patient.consentGiven ? "Consent Given" : "No Consent"}
                    </span>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "appointments" && (
            <div className="space-y-4">
              {appointments.map((apt) => (
                <div key={apt.id} className="glass-card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{apt.patientName}</h3>
                      <p className="text-sm text-muted-foreground">{apt.symptoms}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {apt.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {apt.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {apt.status === "pending" ? (
                        <>
                          <Button size="sm" variant="outline" className="text-emerald border-emerald/30" onClick={() => updateAptStatus(apt.id, "confirmed")}>
                            <CheckCircle className="w-4 h-4 mr-1" /> Accept
                          </Button>
                          <Button size="sm" variant="outline" className="text-destructive border-destructive/30" onClick={() => updateAptStatus(apt.id, "rejected")}>
                            <XCircle className="w-4 h-4 mr-1" /> Reject
                          </Button>
                        </>
                      ) : (
                        <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                          apt.status === "confirmed" ? "bg-emerald/10 text-emerald" : "bg-destructive/10 text-destructive"
                        }`}>
                          {apt.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "records" && (
            <div className="glass-card p-8 max-w-lg">
              <h2 className="font-heading font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" /> Add Medical Record
              </h2>
              <p className="text-sm text-muted-foreground mb-4">Record will be encrypted, stored on IPFS, and hash submitted to ZK-Rollup batch.</p>
              <form onSubmit={(e) => { e.preventDefault(); toast({ title: "Record Submitted", description: "Record added to ZK-Rollup batch for processing." }); }} className="space-y-4">
                <select className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm">
                  <option>Select Patient</option>
                  {SAMPLE_PATIENTS.filter(p => p.consentGiven).map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <input className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm" placeholder="Record Title" />
                <textarea className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm h-24" placeholder="Diagnosis and notes..." />
                <Button type="submit" className="gradient-teal text-primary-foreground font-heading border-0">
                  Submit to Blockchain
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
