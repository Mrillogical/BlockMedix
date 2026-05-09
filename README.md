# BlockMediX

Secure Patient Data Management System using Hybrid Blockchain Architecture.

BlockMediX is a healthcare platform that combines BlockDAG parallel processing, ZK-Rollup privacy, and decentralized storage concepts to provide secure, scalable, and patient-controlled electronic health record (EHR) management.

---

# Features

## Authentication & Role-Based Access

- Admin Dashboard
- Doctor Dashboard
- Patient Dashboard
- Role-specific UI and permissions

---

# Admin Features

## Dashboard Overview

- Monitor blockchain activity
- View transaction statistics
- Track TPS and latency
- Monitor ZK-Rollup batches

## DAG Visualizer

- Interactive BlockDAG visualization
- Parallel block connections
- Blockchain structure monitoring

## Performance Analytics

- TPS monitoring
- Latency distribution
- Batch performance metrics
- Proof generation statistics

## Audit Trail

- Track user activity
- Blockchain access logs
- Medical record access history

## User Management

- View registered users
- Manage patients and doctors
- Monitor active accounts

---

# Doctor Features

## Doctor Dashboard

- Patient overview
- Appointment management
- Medical record submission

## Patient Management

- View assigned patients
- Check consent status
- Access patient history

## Appointment Handling

- Accept appointments
- Reject appointments
- View confirmed schedules

## Add Medical Records

- Create encrypted medical records
- Submit records to blockchain
- Store records securely

---

# Patient Features

## Patient Dashboard

- Upcoming appointments
- Active doctor consents
- Medical records overview

## Doctor Discovery

- Browse doctors by specialization
- View availability and ratings
- Request appointments

## Appointments

- Track appointment status
- View confirmed/pending appointments

## Medical Records

- View blockchain-linked records
- IPFS hash tracking
- Secure document access

## Consent Management

- Grant/Revoke doctor access
- Privacy control system
- Access audit tracking

---

# Technologies Used

## Frontend

- React.js
- TypeScript
- Tailwind CSS
- React Flow
- Recharts
- Lucide React

## Backend / Blockchain Concepts

- Node.js
- REST APIs
- BlockDAG Architecture
- ZK-Rollup
- IPFS
- Blockchain-based Audit System

---

# Architecture

```text
Patient/Doctor/Admin
        ↓
 React Frontend
        ↓
 REST API Layer
        ↓
 Hybrid Blockchain Layer
   ├── BlockDAG
   ├── ZK-Rollup
   └── Audit Trail
        ↓
 Decentralized Storage (IPFS)
