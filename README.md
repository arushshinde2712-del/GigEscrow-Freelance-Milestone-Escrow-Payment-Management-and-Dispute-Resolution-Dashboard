# GigEscrow

A responsive web dashboard for freelance milestone escrow payment management and dispute resolution.

## Overview

GigEscrow lets clients lock milestone payments in escrow, lets freelancers submit deliverables for review, and provides a neutral arbitrator workflow when disputes arise. All data is persisted locally in the browser (`localStorage`) using a pre-loaded sample dataset (`data/sample.json`), so all three user roles can be tested without setting up a backend server.

## Roles

- **Client**: Creates contracts and milestones, adds wallet funds, funds milestones into escrow, reviews submitted work, approves payouts, requests revisions, or raises disputes.
- **Freelancer**: Tracks escrow-secured milestones, submits work summaries with preview/repo links and attachments, responds to disputes, and withdraws available earnings.
- **Arbitrator**: Reviews disputed milestones along with both sides' statements and settles funds (100% release, 100% refund, or custom split).

## Features

- Role-based access guards across UI actions and handlers
- Milestone lifecycle: `pending -> funded -> submitted -> released` (with `revision_requested` and `disputed` branches)
- Table and Kanban board views with search, status filtering, and sorting
- Wallet balance tracking and transaction ledger
- Printable invoices and escrow service agreements
- CSV and JSON data export, plus sample data reset

## Stack

- HTML5, CSS3, Vanilla JavaScript
- Bootstrap 5.3 + Bootstrap Icons
- Browser `localStorage` + `data/sample.json`

## Running Locally

Open `index.html` directly or serve the folder with any static HTTP server:

```bash
python3 -m http.server 8080
```
