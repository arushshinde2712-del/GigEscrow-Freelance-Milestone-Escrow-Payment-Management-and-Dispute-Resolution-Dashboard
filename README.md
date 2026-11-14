# GigEscrow — Freelance Milestone Escrow Payment Management & Dispute Resolution Dashboard

**GigEscrow** is a responsive web dashboard designed to simplify milestone-based freelance payments and provide a transparent, structured workflow for resolving disputes between clients and freelancers.

---

## Overview

Freelancers often risk completing work without guaranteed payment, while clients risk paying upfront without assured delivery. **GigEscrow** solves this trust gap with a single, role-aware dashboard where milestone funds are held in escrow until work is reviewed and approved—backed by a neutral **Arbitrator** view when disagreements arise.

---

## Key Features

### 1. Three-Role Workflow (Single Dashboard, Role-Based Views)
* **Client:**
  * Fund individual project milestones into escrow.
  * Review submitted deliverables from the freelancer.
  * Approve completed milestones to release escrowed funds, or raise a dispute if requirements are not met.
* **Freelancer:**
  * Track funded, pending, submitted, approved, and disputed milestones in real time.
  * Submit completed milestone deliverables with notes/links for client review.
* **Arbitrator:**
  * Dedicated dispute resolution view for reviewing contested milestones.
  * Inspect submission details and dispute context to issue a final binding payout decision.

### 2. Built-In Role Permission Checks
* Strict frontend role validation prevents unauthorized actions (e.g., freelancers cannot approve their own milestone payouts, and clients cannot resolve their own disputes).

### 3. Dashboard Utilities & State Management
* **KPI Summary Cards:** Instant visibility into total escrowed funds, released payouts, active milestones, and open disputes.
* **Search & Status Filtering:** Quickly filter milestones by status (`Pending
