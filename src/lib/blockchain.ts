// Simulated blockchain data for the frontend

export interface Block {
  id: string;
  hash: string;
  parentHashes: string[];
  timestamp: number;
  transactions: Transaction[];
  zkProof?: string;
  nonce: number;
}

export interface Transaction {
  id: string;
  type: "appointment" | "record" | "consent" | "access";
  from: string;
  to: string;
  data: string;
  timestamp: number;
  hash: string;
}

export interface DAGNode {
  id: string;
  label: string;
  parents: string[];
  depth: number;
  blockData: Block;
}

export interface ZKBatch {
  id: string;
  transactions: Transaction[];
  proof: string;
  status: "pending" | "verified" | "submitted";
  createdAt: number;
  verifiedAt?: number;
}

export interface PerformanceMetrics {
  tps: number;
  latency: number;
  batchSize: number;
  proofTime: number;
  totalBlocks: number;
  totalTransactions: number;
}

export interface AuditEntry {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  timestamp: number;
  ipAddress: string;
  blockRef: string;
}

// Generate simulated hash
const genHash = () => Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

// Generate DAG blocks
export const generateDAG = (count = 20): DAGNode[] => {
  const nodes: DAGNode[] = [];
  for (let i = 0; i < count; i++) {
    const parents: string[] = [];
    if (i > 0) {
      parents.push(nodes[Math.max(0, i - 1)].id);
      if (i > 2 && Math.random() > 0.4) {
        parents.push(nodes[Math.max(0, i - 2 - Math.floor(Math.random() * 2))].id);
      }
    }
    const hash = genHash();
    nodes.push({
      id: `block_${i}`,
      label: `B${i}`,
      parents,
      depth: i,
      blockData: {
        id: `block_${i}`,
        hash,
        parentHashes: parents.map(p => nodes.find(n => n.id === p)?.blockData.hash || ""),
        timestamp: Date.now() - (count - i) * 60000,
        transactions: Array.from({ length: Math.floor(Math.random() * 5) + 1 }, (_, j) => ({
          id: `tx_${i}_${j}`,
          type: (["appointment", "record", "consent", "access"] as const)[Math.floor(Math.random() * 4)],
          from: `user_${Math.floor(Math.random() * 10)}`,
          to: `user_${Math.floor(Math.random() * 10)}`,
          data: `Data payload ${genHash().slice(0, 8)}`,
          timestamp: Date.now() - (count - i) * 60000 + j * 1000,
          hash: genHash(),
        })),
        nonce: Math.floor(Math.random() * 100000),
      },
    });
  }
  return nodes;
};

export const generateZKBatches = (count = 5): ZKBatch[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `batch_${i}`,
    transactions: Array.from({ length: Math.floor(Math.random() * 8) + 3 }, (_, j) => ({
      id: `btx_${i}_${j}`, type: "record" as const, from: "patient", to: "doctor",
      data: "encrypted", timestamp: Date.now() - i * 30000, hash: genHash(),
    })),
    proof: `zk_snark_${genHash()}`,
    status: i === 0 ? "pending" : i === 1 ? "verified" : "submitted",
    createdAt: Date.now() - i * 30000,
    verifiedAt: i > 0 ? Date.now() - i * 25000 : undefined,
  }));

export const generateMetrics = (): PerformanceMetrics => ({
  tps: 1200 + Math.floor(Math.random() * 800),
  latency: 15 + Math.floor(Math.random() * 20),
  batchSize: 50 + Math.floor(Math.random() * 50),
  proofTime: 200 + Math.floor(Math.random() * 300),
  totalBlocks: 15420 + Math.floor(Math.random() * 100),
  totalTransactions: 89340 + Math.floor(Math.random() * 500),
});

export const generateAuditTrail = (count = 15): AuditEntry[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `audit_${i}`,
    userId: `user_${Math.floor(Math.random() * 5)}`,
    userName: ["Dr. Sehaj Bral", "Kunal Yadav", "Dr. Ankit Yadav", "Manav Yadav", "Admin"][Math.floor(Math.random() * 5)],
    action: ["VIEW_RECORD", "UPDATE_RECORD", "GRANT_CONSENT", "REVOKE_CONSENT", "CREATE_APPOINTMENT", "LOGIN"][Math.floor(Math.random() * 6)],
    resource: ["Patient Record #1042", "Appointment #523", "Consent Policy #89", "Medical History #201"][Math.floor(Math.random() * 4)],
    timestamp: Date.now() - i * 120000,
    ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    blockRef: `block_${Math.floor(Math.random() * 20)}`,
  }));

// Sample doctors/patients
export const SAMPLE_DOCTORS = [
  { id: "d1", name: "Dr. Sehaj Bral", specialty: "Cardiology", rating: 4.9, available: true },
  { id: "d2", name: "Dr. Ankit Yadav", specialty: "Neurology", rating: 4.7, available: true },
  { id: "d3", name: "Dr. Abhinay", specialty: "Orthopedics", rating: 4.8, available: false },
  { id: "d4", name: "Dr. Rahul", specialty: "Dermatology", rating: 4.6, available: true },
  { id: "d5", name: "Dr. Vishal Yadav", specialty: "Pediatrics", rating: 4.9, available: true },
];

export const SAMPLE_PATIENTS = [
  { id: "p1", name: "Kunal Yadav", age: 34, condition: "Hypertension", consentGiven: true },
  { id: "p2", name: "Manav Yadav", age: 52, condition: "Diabetes Type 2", consentGiven: true },
  { id: "p3", name: "Rahul Sharma", age: 28, condition: "Asthma", consentGiven: false },
  { id: "p4", name: "Vishal Kumar", age: 67, condition: "Arthritis", consentGiven: true },
];

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: string;
  symptoms: string;
}

export const SAMPLE_APPOINTMENTS: Appointment[] = [
  { id: "apt1", patientId: "p1", doctorId: "d1", patientName: "Kunal Yadav", doctorName: "Dr. Sehaj Bral", date: "2026-04-20", time: "10:00", status: "confirmed", symptoms: "Chest pain, shortness of breath" },
  { id: "apt2", patientId: "p2", doctorId: "d2", patientName: "Manav Yadav", doctorName: "Dr. Ankit Yadav", date: "2026-04-21", time: "14:00", status: "pending", symptoms: "Recurring headaches" },
  { id: "apt3", patientId: "p1", doctorId: "d4", patientName: "Kunal Yadav", doctorName: "Dr. Rahul", date: "2026-04-22", time: "09:30", status: "pending", symptoms: "Skin rash" },
];
