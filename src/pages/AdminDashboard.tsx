import React, { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Activity, GitBranch, Shield, Users, Eye, BarChart3, FileText
} from "lucide-react";
import { useAuth } from "@/store/AuthContext";
import Navbar from "@/components/layout/Navbar";
import {
  generateDAG, generateZKBatches, generateMetrics, generateAuditTrail,
} from "@/lib/blockchain";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from "recharts";
import {
  ReactFlow, Background, Controls, type Node, type Edge, MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"overview" | "dag" | "performance" | "audit" | "users">("overview");

  const dagNodes = useMemo(() => generateDAG(18), []);
  const batches = useMemo(() => generateZKBatches(6), []);
  const metrics = useMemo(() => generateMetrics(), []);
  const auditTrail = useMemo(() => generateAuditTrail(12), []);

  // Convert DAG to ReactFlow nodes/edges
  const rfNodes: Node[] = useMemo(() =>
    dagNodes.map((n, i) => ({
      id: n.id,
      data: { label: n.label },
      position: { x: (i % 6) * 180 + Math.random() * 40, y: Math.floor(i / 6) * 120 + Math.random() * 30 },
      style: {
        background: "hsl(170 70% 40%)",
        color: "#fff",
        border: "2px solid hsl(170 80% 55%)",
        borderRadius: "12px",
        padding: "8px 16px",
        fontFamily: "Space Grotesk",
        fontWeight: 600,
        fontSize: "13px",
      },
    })),
  [dagNodes]);

  const rfEdges: Edge[] = useMemo(() =>
    dagNodes.flatMap((n) =>
      n.parents.map((p) => ({
        id: `${p}-${n.id}`,
        source: p,
        target: n.id,
        animated: true,
        style: { stroke: "hsl(170 70% 40%)", strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: "hsl(170 70% 40%)" },
      }))
    ),
  [dagNodes]);

  // Performance chart data
  const perfHistory = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      time: `${i}s`,
      tps: 900 + Math.floor(Math.random() * 600),
      latency: 15 + Math.floor(Math.random() * 25),
      batchSize: 40 + Math.floor(Math.random() * 60),
    })),
  []);

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: Activity },
    { id: "dag" as const, label: "DAG Visualizer", icon: GitBranch },
    { id: "performance" as const, label: "Performance", icon: BarChart3 },
    { id: "audit" as const, label: "Audit Trail", icon: Eye },
    { id: "users" as const, label: "Users", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 px-4 pb-12">
        <div className="container mx-auto max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-heading font-bold text-foreground mb-1">Admin Control Panel</h1>
            <p className="text-sm text-muted-foreground mb-6">Monitor blockchain, manage users, and view system metrics</p>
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

          {/* Overview */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { label: "Total Blocks", value: metrics.totalBlocks.toLocaleString(), icon: GitBranch, color: "text-primary" },
                  { label: "Transactions", value: metrics.totalTransactions.toLocaleString(), icon: Activity, color: "text-teal" },
                  { label: "Current TPS", value: metrics.tps.toString(), icon: BarChart3, color: "text-emerald" },
                  { label: "ZK Batches", value: batches.length.toString(), icon: Shield, color: "text-gold" },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card p-5">
                    <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
                    <div className="text-2xl font-heading font-bold text-foreground">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* ZK Batches */}
              <div className="glass-card p-6">
                <h2 className="font-heading font-semibold text-foreground mb-4">ZK-Rollup Batches</h2>
                <div className="space-y-3">
                  {batches.map((batch) => (
                    <div key={batch.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-foreground font-mono">{batch.id}</p>
                        <p className="text-xs text-muted-foreground">{batch.transactions.length} transactions</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-muted-foreground truncate max-w-[120px]">{batch.proof.slice(0, 20)}...</span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          batch.status === "submitted" ? "bg-emerald/10 text-emerald" :
                          batch.status === "verified" ? "bg-primary/10 text-primary" :
                          "bg-gold/10 text-gold"
                        }`}>
                          {batch.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* DAG Visualizer */}
          {activeTab === "dag" && (
            <div className="glass-card overflow-hidden" style={{ height: 500 }}>
              <ReactFlow
                nodes={rfNodes}
                edges={rfEdges}
                fitView
                className="bg-muted/30"
              >
                <Background color="hsl(210 20% 80%)" gap={20} />
                <Controls />
              </ReactFlow>
            </div>
          )}

          {/* Performance */}
          {activeTab === "performance" && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { label: "TPS", value: `${metrics.tps}`, unit: "tx/s" },
                  { label: "Latency", value: `${metrics.latency}`, unit: "ms" },
                  { label: "Batch Size", value: `${metrics.batchSize}`, unit: "tx" },
                  { label: "Proof Time", value: `${metrics.proofTime}`, unit: "ms" },
                ].map((m) => (
                  <div key={m.label} className="glass-card p-5 text-center">
                    <div className="text-2xl font-heading font-bold text-foreground">{m.value}<span className="text-sm text-muted-foreground ml-1">{m.unit}</span></div>
                    <p className="text-xs text-muted-foreground mt-1">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                  <h3 className="font-heading font-semibold text-foreground mb-4">TPS Over Time</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={perfHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 20% 88%)" />
                      <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="tps" stroke="hsl(170 70% 40%)" fill="hsl(170 70% 40% / 0.2)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="glass-card p-6">
                  <h3 className="font-heading font-semibold text-foreground mb-4">Latency Distribution</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={perfHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 20% 88%)" />
                      <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="latency" fill="hsl(185 70% 50%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Audit Trail */}
          {activeTab === "audit" && (
            <div className="glass-card overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="text-left p-3 font-heading font-semibold text-foreground">User</th>
                    <th className="text-left p-3 font-heading font-semibold text-foreground">Action</th>
                    <th className="text-left p-3 font-heading font-semibold text-foreground">Resource</th>
                    <th className="text-left p-3 font-heading font-semibold text-foreground">Block Ref</th>
                    <th className="text-left p-3 font-heading font-semibold text-foreground">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {auditTrail.map((entry) => (
                    <tr key={entry.id} className="border-t border-border/50">
                      <td className="p-3 text-foreground">{entry.userName}</td>
                      <td className="p-3"><span className="text-xs font-mono bg-accent text-accent-foreground px-2 py-0.5 rounded">{entry.action}</span></td>
                      <td className="p-3 text-muted-foreground">{entry.resource}</td>
                      <td className="p-3 text-xs font-mono text-primary">{entry.blockRef}</td>
                      <td className="p-3 text-xs text-muted-foreground">{new Date(entry.timestamp).toLocaleTimeString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Users */}
          {activeTab === "users" && (
            <div className="glass-card p-6">
              <h2 className="font-heading font-semibold text-foreground mb-4">Registered Users</h2>
              <div className="space-y-3">
                {[
                  { name: "Kunal Yadav", role: "Patient", status: "Active" },
                  { name: "Dr. Sehaj Bral", role: "Doctor", status: "Active" },
                  { name: "Manav Yadav", role: "Patient", status: "Active" },
                  { name: "Dr. Ankit Yadav", role: "Doctor", status: "Active" },
                  { name: "Admin User", role: "Admin", status: "Active" },
                ].map((u) => (
                  <div key={u.name} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                        <Users className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{u.name}</p>
                        <p className="text-xs text-muted-foreground">{u.role}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-emerald">{u.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
