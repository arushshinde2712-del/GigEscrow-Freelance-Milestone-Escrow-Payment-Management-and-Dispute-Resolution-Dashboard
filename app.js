'use strict';

const STORAGE_KEY = 'gigescrow_v3';
const SESSION_USER_KEY = 'gigescrow_uid';

const state = {
  user: null,
  data: null,
  page: 'dashboard',
  milestoneId: null,
  view: 'table',
  filters: { q: '', status: '', sort: 'date-desc' }
};

const FALLBACK_SEED = {
  users: [
    { id: 'u1', name: 'Arush Shinde', role: 'freelancer', email: 'arush@gigescrow.in', title: 'Frontend Developer', avatar: 'AS', wallet: { available: 24200, lifetimeEarnings: 184500 } },
    { id: 'u2', name: 'Priya Mehta', role: 'client', email: 'priya@fintechlabs.io', title: 'Product Lead, FinTechLabs', avatar: 'PM', wallet: { balance: 85000, spentTotal: 142000 } },
    { id: 'u3', name: 'Rohan Kulkarni', role: 'client', email: 'rohan@hypergrowth.co', title: 'Founder, HyperGrowth Retail', avatar: 'RK', wallet: { balance: 42000, spentTotal: 95000 } },
    { id: 'u4', name: 'Neha Joshi', role: 'freelancer', email: 'neha@designstudio.in', title: 'UI/UX Designer', avatar: 'NJ', wallet: { available: 18000, lifetimeEarnings: 128000 } },
    { id: 'u5', name: 'Suhana Jamdar', role: 'arbitrator', email: 'arbitration@gigescrow.in', title: 'Senior Escrow Arbitrator', avatar: 'SJ', casesResolved: 142 }
  ],
  contracts: [
    { id: 'CTR-101', title: 'NeoBank Customer Web Portal', description: 'Responsive web portal for business banking customers with balance overview, KYC upload, and payment gateway setup.', clientId: 'u2', freelancerId: 'u1', status: 'active', createdAt: '2026-11-01' },
    { id: 'CTR-102', title: 'HyperGrowth Storefront Redesign', description: 'Mobile-first e-commerce storefront improvements, Safari responsive fixes, and admin analytics dashboard.', clientId: 'u3', freelancerId: 'u4', status: 'disputed', createdAt: '2026-10-20' }
  ],
  milestones: [
    {
      id: 'm1', contractId: 'CTR-101', title: 'Design System & Responsive Homepage',
      description: '12-column responsive layout, hero section, pricing calculator, and mobile navigation drawer.',
      amount: 5000, fee: 150, clientId: 'u2', freelancerId: 'u1', status: 'funded',
      createdAt: '2026-11-01', dueDate: '2026-11-28', escrowVaultId: 'VLT-8812', revisionNote: '',
      deliverables: null, dispute: null, resolution: null,
      history: [
        { time: '01 Nov 2026, 10:00 AM', action: 'Milestone Created', actor: 'Priya Mehta', note: 'Agreed budget ₹5,000.' },
        { time: '02 Nov 2026, 11:20 AM', action: 'Escrow Funded', actor: 'Priya Mehta', note: '₹5,000 locked in Vault VLT-8812.' }
      ]
    },
    {
      id: 'm2', contractId: 'CTR-101', title: 'Customer Auth & KYC Upload Flow',
      description: 'Client-side session handlers, OTP input, document upload dropzone with preview, and form validation.',
      amount: 8000, fee: 240, clientId: 'u2', freelancerId: 'u1', status: 'submitted',
      createdAt: '2026-11-02', dueDate: '2026-11-24', escrowVaultId: 'VLT-8813', revisionNote: '',
      deliverables: {
        summary: 'Completed auth flows, OTP verification mask, and KYC document dropzone.',
        previewUrl: 'https://neobank-staging.example.com/auth',
        repoUrl: 'https://github.com/fintechlabs/portal/pull/18',
        submittedAt: '15 Nov 2026, 04:30 PM',
        files: [{ name: 'kyc-auth-module.zip', size: '3.8 MB' }]
      },
      dispute: null, resolution: null,
      history: [
        { time: '02 Nov 2026, 10:15 AM', action: 'Milestone Created', actor: 'Priya Mehta', note: 'Budget ₹8,000.' },
        { time: '03 Nov 2026, 09:45 AM', action: 'Escrow Funded', actor: 'Priya Mehta', note: '₹8,000 locked in Vault VLT-8813.' },
        { time: '15 Nov 2026, 04:30 PM', action: 'Deliverable Submitted', actor: 'Arush Shinde', note: 'Submitted staging build and PR #18.' }
      ]
    },
    {
      id: 'm3', contractId: 'CTR-102', title: 'Mobile Responsive Fixes & Safari Viewport',
      description: 'Fix navigation collapse glitches on iPhone SE / Safari and resolve cart drawer z-index conflicts.',
      amount: 3500, fee: 105, clientId: 'u3', freelancerId: 'u4', status: 'disputed',
      createdAt: '2026-11-03', dueDate: '2026-11-12', escrowVaultId: 'VLT-8814', revisionNote: '',
      deliverables: {
        summary: 'Updated navbar media queries and cart drawer z-index stacking.',
        previewUrl: 'https://store-preview.example.com',
        repoUrl: 'https://github.com/hypergrowth/storefront/pull/47',
        submittedAt: '08 Nov 2026, 06:10 PM',
        files: [{ name: 'responsive-fixes.diff', size: '42 KB' }]
      },
      dispute: {
        caseId: 'CASE-2026-0042', raisedAt: '09 Nov 2026, 11:30 AM', category: 'Deliverable Quality',
        clientClaim: 'The mobile navigation still clips on physical iPhone SE (375px) on iOS Safari.',
        freelancerResponse: 'Pending response from contractor.', freelancerResponded: false, arbitratorId: 'u5'
      },
      resolution: null,
      history: [
        { time: '03 Nov 2026, 02:00 PM', action: 'Milestone Created', actor: 'Rohan Kulkarni', note: 'Budget ₹3,500.' },
        { time: '04 Nov 2026, 02:15 PM', action: 'Escrow Funded', actor: 'Rohan Kulkarni', note: '₹3,500 locked in Vault VLT-8814.' },
        { time: '08 Nov 2026, 06:10 PM', action: 'Deliverable Submitted', actor: 'Neha Joshi', note: 'Submitted PR #47.' },
        { time: '09 Nov 2026, 11:30 AM', action: 'Dispute Raised', actor: 'Rohan Kulkarni', note: 'Opened Case CASE-2026-0042.' }
      ]
    },
    {
      id: 'm4', contractId: 'CTR-101', title: 'SEO Metadata & Sitemap Setup',
      description: 'Structured schema markup, OpenGraph tags, robots.txt, and sitemap.xml generation.',
      amount: 4200, fee: 126, clientId: 'u2', freelancerId: 'u1', status: 'released',
      createdAt: '2026-10-25', dueDate: '2026-11-05', escrowVaultId: 'VLT-8809', revisionNote: '',
      deliverables: { summary: 'Added JSON-LD schema and verified sitemap indexing.', previewUrl: 'https://fintechlabs.io', repoUrl: 'https://github.com/fintechlabs/portal/pull/11', submittedAt: '03 Nov 2026, 01:15 PM', files: [] },
      dispute: null,
      resolution: { type: 'approved', resolvedAt: '04 Nov 2026, 03:00 PM', resolvedBy: 'Priya Mehta', freelancerPayout: 4200, clientRefund: 0, transactionId: 'TXN-884210', invoiceNumber: 'INV-2026-0812', notes: 'Verified and approved.' },
      history: [
        { time: '25 Oct 2026, 10:00 AM', action: 'Milestone Created', actor: 'Priya Mehta', note: 'Budget ₹4,200.' },
        { time: '04 Nov 2026, 03:00 PM', action: 'Approved & Released', actor: 'Priya Mehta', note: '₹4,200 released to Arush Shinde.' }
      ]
    },
    {
      id: 'm5', contractId: 'CTR-101', title: 'Payment Checkout Integration',
      description: 'Sandbox payment modal with UPI/Card options, status callbacks, and error state handling.',
      amount: 6000, fee: 180, clientId: 'u2', freelancerId: 'u1', status: 'pending',
      createdAt: '2026-11-10', dueDate: '2026-11-30', escrowVaultId: null, revisionNote: '',
      deliverables: null, dispute: null, resolution: null,
      history: [{ time: '10 Nov 2026, 11:00 AM', action: 'Milestone Created', actor: 'Priya Mehta', note: 'Awaiting client escrow deposit.' }]
    }
  ],
  transactions: [
    { id: 'TXN-884210', date: '2026-11-04 15:00', type: 'ESCROW_RELEASE', milestoneId: 'm4', milestoneTitle: 'SEO Metadata & Sitemap Setup', amount: 4200, from: 'Vault VLT-8809', to: 'Arush Shinde', status: 'COMPLETED' },
    { id: 'TXN-881400', date: '2026-11-04 14:15', type: 'DISPUTE_HOLD', milestoneId: 'm3', milestoneTitle: 'Mobile Responsive Fixes & Safari Viewport', amount: 3500, from: 'Vault VLT-8814', to: 'Escrow Hold', status: 'FROZEN' },
    { id: 'TXN-881300', date: '2026-11-03 09:45', type: 'ESCROW_DEPOSIT', milestoneId: 'm2', milestoneTitle: 'Customer Auth & KYC Upload Flow', amount: 8000, from: 'Priya Mehta', to: 'Vault VLT-8813', status: 'LOCKED' },
    { id: 'TXN-881200', date: '2026-11-02 11:20', type: 'ESCROW_DEPOSIT', milestoneId: 'm1', milestoneTitle: 'Design System & Responsive Homepage', amount: 5000, from: 'Priya Mehta', to: 'Vault VLT-8812', status: 'LOCKED' }
  ]
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const money = n => '₹' + (Number(n) || 0).toLocaleString('en-IN');
const fmtDate = d => d ? (isNaN(new Date(d)) ? esc(d) : new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })) : '—';
const nowStamp = () => new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const txnDate = () => new Date().toISOString().replace('T', ' ').slice(0, 16);
const randDigits = len => Math.floor(10 ** (len - 1) + Math.random() * 9 * 10 ** (len - 1));
const safeUrl = url => /^https?:\/\//i.test(url) ? url : '';

const userById = id => state.data.users.find(u => u.id === id) || { id, name: 'Unknown', role: '', avatar: '?', email: '' };
const contractById = id => state.data.contracts.find(c => c.id === id) || { id, title: 'General Contract' };
const milestoneById = id => state.data.milestones.find(m => m.id === id);

const ESCROW_ACTIVE_STATES = ['funded', 'submitted', 'revision_requested', 'disputed'];

function getUserEscrowLocked(user) {
  return state.data.milestones
    .filter(m => ESCROW_ACTIVE_STATES.includes(m.status) && (user.role === 'client' ? m.clientId === user.id : m.freelancerId === user.id))
    .reduce((sum, m) => sum + m.amount, 0);
}

function getScopedMilestones() {
  const u = state.user;
  if (!u) return [];
  let list = state.data.milestones.filter(m => {
    if (u.role === 'freelancer') return m.freelancerId === u.id;
    if (u.role === 'client') return m.clientId === u.id;
    return m.status === 'disputed' || m.dispute !== null;
  });

  const q = state.filters.q.trim().toLowerCase();
  if (q) {
    list = list.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      contractById(m.contractId).title.toLowerCase().includes(q) ||
      userById(m.clientId).name.toLowerCase().includes(q) ||
      userById(m.freelancerId).name.toLowerCase().includes(q)
    );
  }
  if (state.filters.status) list = list.filter(m => m.status === state.filters.status);

  const s = state.filters.sort;
  if (s === 'date-desc') list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  else if (s === 'date-asc') list.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  else if (s === 'amount-desc') list.sort((a, b) => b.amount - a.amount);
  else if (s === 'amount-asc') list.sort((a, b) => a.amount - b.amount);
  return list;
}

function getScopedDisputes() {
  const u = state.user;
  return state.data.milestones.filter(m => {
    if (!m.dispute) return false;
    if (u.role === 'arbitrator') return true;
    return u.role === 'client' ? m.clientId === u.id : m.freelancerId === u.id;
  });
}

function canAct(action, m) {
  const u = state.user;
  if (!u) return false;
  switch (action) {
    case 'create_contract':
    case 'create_milestone': return u.role === 'client';
    case 'fund': return u.role === 'client' && m?.clientId === u.id && m.status === 'pending';
    case 'submit': return u.role === 'freelancer' && m?.freelancerId === u.id && ['funded', 'revision_requested'].includes(m.status);
    case 'approve':
    case 'revise': return u.role === 'client' && m?.clientId === u.id && m.status === 'submitted';
    case 'dispute': return u.role === 'client' && m?.clientId === u.id && ['funded', 'submitted', 'revision_requested'].includes(m.status);
    case 'rebut': return u.role === 'freelancer' && m?.freelancerId === u.id && m.status === 'disputed' && m.dispute && !m.dispute.freelancerResponded;
    case 'arbitrate': return u.role === 'arbitrator' && m?.status === 'disputed';
    default: return false;
  }
}

function guard(action, m) {
  if (canAct(action, m)) return true;
  toast(`Access denied for role "${state.user?.role}" on action "${action}".`, 'error');
  return false;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
}

async function loadInitialData() {
  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) {
    try {
      state.data = JSON.parse(cached);
      return;
    } catch (_) {}
  }
  try {
    const res = await fetch('./data/sample.json');
    if (res.ok) {
      state.data = await res.json();
      saveState();
      return;
    }
  } catch (_) {}
  state.data = structuredClone(FALLBACK_SEED);
  saveState();
}

function toast(msg, type = 'success') {
  const root = $('#toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast-item ${type}`;
  const icon = type === 'error' ? 'bi-x-circle-fill text-danger' : type === 'warn' ? 'bi-exclamation-triangle-fill text-warning' : 'bi-check-circle-fill text-accent';
  el.innerHTML = `<i class="bi ${icon} fs-6"></i><span class="flex-grow-1">${esc(msg)}</span><button class="btn-close btn-close-white btn-sm" onclick="this.parentElement.remove()"></button>`;
  root.appendChild(el);
  setTimeout(() => el.remove(), 3800);
}

function renderLogin() {
  $('#login-view').style.display = 'flex';
  $('#app-shell').style.display = 'none';
  let chosenId = state.data.users[0]?.id || 'u1';

  const renderCards = () => state.data.users.map(u => {
    const badgeCls = u.role === 'freelancer' ? 'bg-success-subtle text-success' : u.role === 'client' ? 'bg-primary-subtle text-primary' : 'bg-danger-subtle text-danger';
    return `
      <button type="button" class="account-option mb-2 ${chosenId === u.id ? 'selected' : ''}" data-uid="${u.id}">
        <span class="avatar-circle">${esc(u.avatar)}</span>
        <span class="flex-grow-1">
          <strong class="d-block small text-dark">${esc(u.name)}</strong>
          <span class="d-block text-muted" style="font-size:0.75rem">${esc(u.title)}</span>
        </span>
        <span class="badge ${badgeCls} text-uppercase" style="font-size:0.68rem">${u.role}</span>
      </button>`;
  }).join('');

  $('#login-view').innerHTML = `
    <div class="login-screen w-100">
      <div class="login-box">
        <div class="d-flex align-items-center gap-2 mb-1">
          <span class="brand-mark"><i class="bi bi-shield-check"></i></span>
          <h4 class="fw-bold mb-0">Gig<span class="text-accent">Escrow</span></h4>
        </div>
        <p class="text-muted small mb-4">Milestone escrow &amp; dispute resolution workspace</p>
        <label class="form-label small fw-semibold text-secondary text-uppercase">Choose an account</label>
        <div id="login-accounts">${renderCards()}</div>
        <button id="login-submit" class="btn btn-emerald w-100 py-2 mt-3">Continue to Dashboard <i class="bi bi-arrow-right ms-1"></i></button>
      </div>
    </div>`;

  $('#login-accounts').addEventListener('click', e => {
    const btn = e.target.closest('[data-uid]');
    if (!btn) return;
    chosenId = btn.dataset.uid;
    $$('#login-accounts [data-uid]').forEach(b => b.classList.toggle('selected', b.dataset.uid === chosenId));
  });

  $('#login-submit').onclick = () => signIn(chosenId);
}

function signIn(userId) {
  const user = userById(userId);
  if (!user.role) return;
  state.user = user;
  sessionStorage.setItem(SESSION_USER_KEY, userId);
  $('#login-view').style.display = 'none';
  $('#app-shell').style.display = 'block';
  refreshUI('dashboard');
}

window.signOut = function() {
  state.user = null;
  state.page = 'dashboard';
  state.milestoneId = null;
  state.filters = { q: '', status: '', sort: 'date-desc' };
  sessionStorage.removeItem(SESSION_USER_KEY);
  renderLogin();
};

window.switchAccount = function(userId) {
  closeModal();
  signIn(userId);
  toast(`Switched to ${state.user.name} (${state.user.role})`);
};

function refreshUI(page = state.page, milestoneId = state.milestoneId) {
  state.page = page;
  if (milestoneId) state.milestoneId = milestoneId;
  renderShell();
  renderActivePage();
}

function renderShell() {
  const u = state.user;
  const openDisputes = getScopedDisputes().filter(m => m.status === 'disputed').length;
  const locked = getUserEscrowLocked(u);

  const walletChip = u.role === 'freelancer'
    ? `<div class="wallet-chip"><i class="bi bi-wallet2 text-accent"></i><div><span class="d-block text-secondary" style="font-size:0.68rem">Available</span><strong class="text-accent tabular">${money(u.wallet.available)}</strong></div></div>`
    : u.role === 'client'
      ? `<div class="wallet-chip"><i class="bi bi-safe2 text-accent"></i><div><span class="d-block text-secondary" style="font-size:0.68rem">In Escrow</span><strong class="text-accent tabular">${money(locked)}</strong></div></div>`
      : `<div class="wallet-chip"><i class="bi bi-hammer text-accent"></i><div><span class="d-block text-secondary" style="font-size:0.68rem">Resolved</span><strong class="text-accent">${u.casesResolved} cases</strong></div></div>`;

  const navItems = [
    { id: 'dashboard', icon: 'bi-grid-1x2', label: 'Overview' },
    { id: 'milestones', icon: 'bi-kanban', label: u.role === 'arbitrator' ? 'Cases' : 'Milestones' },
    { id: 'contracts', icon: 'bi-file-earmark-text', label: 'Contracts' },
    { id: 'disputes', icon: 'bi-hammer', label: 'Disputes', badge: openDisputes },
    { id: 'ledger', icon: 'bi-receipt', label: 'Escrow Ledger' },
    { id: 'settings', icon: 'bi-gear', label: 'Settings' }
  ];

  $('#app-shell').innerHTML = `
    <header class="topbar">
      <button class="btn btn-sm btn-outline-secondary text-white d-lg-none" onclick="$('#sidebar').classList.toggle('open')"><i class="bi bi-list fs-5"></i></button>
      <div class="d-flex align-items-center gap-2 cursor-pointer" onclick="navigate('dashboard')">
        <span class="brand-mark"><i class="bi bi-shield-check"></i></span>
        <span class="fw-bold fs-5">Gig<span class="text-accent">Escrow</span></span>
      </div>
      <div class="ms-auto d-flex align-items-center gap-3">
        <div class="topbar-search">
          <i class="bi bi-search"></i>
          <input type="search" id="global-search" placeholder="Search milestones..." value="${esc(state.filters.q)}" oninput="onSearch(this.value)">
        </div>
        ${walletChip}
        <div class="dropdown">
          <button class="btn btn-link text-white text-decoration-none d-flex align-items-center gap-2 p-0" data-bs-toggle="dropdown">
            <span class="avatar-circle">${esc(u.avatar)}</span>
            <span class="d-none d-md-block text-start lh-sm">
              <span class="d-block fw-semibold small">${esc(u.name)}</span>
              <span class="d-block text-secondary text-capitalize" style="font-size:0.72rem">${u.role}</span>
            </span>
            <i class="bi bi-chevron-down small text-secondary"></i>
          </button>
          <ul class="dropdown-menu dropdown-menu-end shadow-sm">
            <li><h6 class="dropdown-header">Switch Account</h6></li>
            ${state.data.users.map(acc => `
              <li><button class="dropdown-item d-flex justify-content-between align-items-center gap-3 ${acc.id === u.id ? 'active' : ''}" onclick="switchAccount('${acc.id}')">
                <span>${esc(acc.name)}</span>
                <span class="badge bg-secondary-subtle text-dark text-capitalize">${acc.role}</span>
              </button></li>`).join('')}
            <li><hr class="dropdown-divider"></li>
            <li><button class="dropdown-item text-danger" onclick="signOut()"><i class="bi bi-box-arrow-right me-2"></i>Sign Out</button></li>
          </ul>
        </div>
      </div>
    </header>
    <div class="app-body">
      <aside class="sidebar" id="sidebar">
        <div class="px-3 mb-3">
          <div class="p-2 rounded border border-secondary border-opacity-25 bg-white bg-opacity-10">
            <div class="fw-semibold text-white small text-truncate">${esc(u.name)}</div>
            <div class="text-secondary text-truncate" style="font-size:0.72rem">${esc(u.title)}</div>
          </div>
        </div>
        <nav class="flex-grow-1">
          ${navItems.map(n => `
            <div class="sidebar-nav-item ${state.page === n.id || (state.page === 'detail' && n.id === 'milestones') ? 'active' : ''}" data-page="${n.id}" onclick="navigate('${n.id}')">
              <i class="bi ${n.icon}"></i>
              <span>${n.label}</span>
              ${n.badge ? `<span class="badge bg-danger rounded-pill ms-auto">${n.badge}</span>` : ''}
            </div>`).join('')}
        </nav>
        <div class="px-3 pt-2 border-top border-secondary border-opacity-25">
          <button class="btn btn-sm btn-outline-secondary w-100 text-light" onclick="signOut()"><i class="bi bi-box-arrow-left me-1"></i> Sign Out</button>
        </div>
      </aside>
      <main class="main-content" id="page-root"></main>
    </div>`;
}

window.navigate = function(page, milestoneId = null) {
  state.page = page;
  if (milestoneId) state.milestoneId = milestoneId;
  const sb = $('#sidebar');
  if (sb) sb.classList.remove('open');
  const activeNav = page === 'detail' ? 'milestones' : page;
  $$('.sidebar-nav-item').forEach(el => el.classList.toggle('active', el.dataset.page === activeNav));
  renderActivePage();
};

window.onSearch = function(val) {
  state.filters.q = val;
  if (state.page !== 'milestones') {
    navigate('milestones');
    return;
  }
  const localSearch = $('#ms-search');
  if (localSearch && localSearch.value !== val) localSearch.value = val;
  renderMilestoneContent();
};

function renderActivePage() {
  const root = $('#page-root');
  if (!root) return;
  const views = {
    dashboard: renderDashboard,
    milestones: renderMilestones,
    contracts: renderContracts,
    disputes: renderDisputes,
    ledger: renderLedger,
    settings: renderSettings,
    detail: renderDetail
  };
  (views[state.page] || renderDashboard)(root);
}

function renderDashboard(root) {
  const u = state.user;
  const list = getScopedMilestones();
  const locked = getUserEscrowLocked(u);
  const released = list.filter(m => m.status === 'released').reduce((s, m) => s + m.amount, 0);
  const disputed = list.filter(m => m.status === 'disputed').length;

  const cards = u.role === 'freelancer' ? [
    { label: 'In Escrow', val: money(locked), sub: 'Locked for active work', cls: 'bg-primary-subtle text-primary', icon: 'bi-lock' },
    { label: 'Available Balance', val: money(u.wallet.available), sub: `<button class="btn btn-link btn-sm p-0 text-decoration-none" onclick="openWithdrawModal()">Withdraw funds →</button>`, cls: 'bg-success-subtle text-success', icon: 'bi-wallet2' },
    { label: 'Ready to Submit', val: list.filter(m => ['funded', 'revision_requested'].includes(m.status)).length, sub: 'Active milestones', cls: 'bg-warning-subtle text-warning', icon: 'bi-upload' },
    { label: 'Disputed', val: disputed, sub: disputed ? 'Needs response' : 'No open disputes', cls: 'bg-danger-subtle text-danger', icon: 'bi-hammer' }
  ] : u.role === 'client' ? [
    { label: 'Wallet Balance', val: money(u.wallet.balance), sub: `<button class="btn btn-link btn-sm p-0 text-decoration-none" onclick="openTopUpModal()">+ Add funds</button>`, cls: 'bg-success-subtle text-success', icon: 'bi-wallet2' },
    { label: 'Locked in Escrow', val: money(locked), sub: 'Protected until approved', cls: 'bg-primary-subtle text-primary', icon: 'bi-safe2' },
    { label: 'Ready for Review', val: list.filter(m => m.status === 'submitted').length, sub: 'Awaiting your sign-off', cls: 'bg-info-subtle text-info', icon: 'bi-check2-square' },
    { label: 'Released Total', val: money(released), sub: `${list.filter(m => m.status === 'released').length} completed`, cls: 'bg-secondary-subtle text-secondary', icon: 'bi-award' }
  ] : [
    { label: 'Open Disputes', val: list.filter(m => m.status === 'disputed').length, sub: 'Awaiting verdict', cls: 'bg-danger-subtle text-danger', icon: 'bi-hammer' },
    { label: 'Frozen Escrow', val: money(list.filter(m => m.status === 'disputed').reduce((s, m) => s + m.amount, 0)), sub: 'Under hold', cls: 'bg-warning-subtle text-warning', icon: 'bi-safe2' },
    { label: 'Cases Resolved', val: u.casesResolved, sub: 'Lifetime rulings', cls: 'bg-success-subtle text-success', icon: 'bi-patch-check' },
    { label: 'Closed in App', val: list.filter(m => m.resolution).length, sub: 'Current ledger', cls: 'bg-primary-subtle text-primary', icon: 'bi-journal-check' }
  ];

  root.innerHTML = `
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <div>
        <h4 class="fw-bold mb-0">Welcome back, ${esc(u.name.split(' ')[0])}</h4>
        <p class="text-muted small mb-0">${esc(u.title)} · ${u.role.toUpperCase()}</p>
      </div>
      <div class="d-flex gap-2">
        ${canAct('create_milestone') ? `<button class="btn btn-emerald btn-sm px-3" onclick="openCreateMilestoneModal()"><i class="bi bi-plus-lg me-1"></i>New Milestone</button>` : ''}
        ${u.role === 'client' ? `<button class="btn btn-outline-secondary btn-sm" onclick="openTopUpModal()"><i class="bi bi-plus-circle me-1"></i>Add Funds</button>` : ''}
        ${u.role === 'freelancer' ? `<button class="btn btn-outline-secondary btn-sm" onclick="openWithdrawModal()"><i class="bi bi-bank me-1"></i>Withdraw</button>` : ''}
      </div>
    </div>

    ${disputed ? `
      <div class="alert alert-danger d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div class="small"><i class="bi bi-exclamation-octagon-fill me-2"></i><strong>${disputed} active dispute${disputed > 1 ? 's' : ''}</strong> require attention in the Dispute Chamber.</div>
        <button class="btn btn-danger btn-sm" onclick="navigate('disputes')">Open Disputes</button>
      </div>` : ''}

    <div class="kpi-grid">
      ${cards.map(c => `
        <div class="kpi-box">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="text-muted small fw-semibold text-uppercase" style="font-size:0.72rem">${c.label}</span>
            <span class="kpi-icon ${c.cls}"><i class="bi ${c.icon}"></i></span>
          </div>
          <div class="fs-4 fw-bold tabular mb-1">${c.val}</div>
          <div class="text-muted" style="font-size:0.78rem">${c.sub}</div>
        </div>`).join('')}
    </div>

    <div class="row g-3">
      <div class="col-lg-7">
        <div class="panel-card p-3 h-100">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h6 class="fw-bold mb-0">Active Milestones</h6>
            <button class="btn btn-link btn-sm p-0 text-decoration-none" onclick="navigate('milestones')">View all →</button>
          </div>
          <div class="table-responsive">
            <table class="table table-clean mb-0">
              <thead><tr><th>Milestone</th><th>Amount</th><th>Status</th><th class="text-end">Action</th></tr></thead>
              <tbody>
                ${list.slice(0, 5).map(m => `
                  <tr>
                    <td><span class="fw-semibold cursor-pointer text-dark" onclick="openDetail('${m.id}')">${esc(m.title)}</span><small class="d-block text-muted">${esc(contractById(m.contractId).title)}</small></td>
                    <td class="fw-bold tabular">${money(m.amount)}</td>
                    <td>${statusBadge(m.status)}</td>
                    <td class="text-end">${actionButton(m)}</td>
                  </tr>`).join('') || `<tr><td colspan="4" class="text-center text-muted py-4">No milestones yet</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="col-lg-5">
        <div class="panel-card p-3 h-100">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h6 class="fw-bold mb-0">Recent Ledger Activity</h6>
            <button class="btn btn-link btn-sm p-0 text-decoration-none" onclick="navigate('ledger')">Full ledger →</button>
          </div>
          <div class="d-flex flex-column gap-2">
            ${state.data.transactions.slice(0, 5).map(t => `
              <div class="p-2 border rounded d-flex justify-content-between align-items-center gap-2">
                <div class="overflow-hidden">
                  <div class="fw-semibold small text-truncate">${esc(t.milestoneTitle)}</div>
                  <div class="text-muted" style="font-size:0.72rem">${esc(t.type.replace(/_/g, ' '))} · ${esc(t.date)}</div>
                </div>
                <strong class="tabular small text-nowrap">${money(t.amount)}</strong>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
}

function statusBadge(status) {
  const labels = {
    pending: 'Pending',
    funded: 'Funded',
    revision_requested: 'Revisions',
    submitted: 'In Review',
    disputed: 'Disputed',
    released: 'Released'
  };
  return `<span class="status-pill status-${status}">${labels[status] || status}</span>`;
}

function actionButton(m) {
  if (canAct('fund', m)) return `<button class="btn btn-emerald btn-sm" onclick="openFundModal('${m.id}')">Fund</button>`;
  if (canAct('submit', m)) return `<button class="btn btn-emerald btn-sm" onclick="openSubmitModal('${m.id}')">${m.status === 'revision_requested' ? 'Resubmit' : 'Submit'}</button>`;
  if (canAct('approve', m)) {
    return `<div class="btn-group btn-group-sm">
      <button class="btn btn-success" onclick="openApproveModal('${m.id}')">Approve</button>
      <button class="btn btn-outline-secondary" onclick="openReviseModal('${m.id}')">Revise</button>
      <button class="btn btn-outline-danger" onclick="openDisputeModal('${m.id}')">Dispute</button>
    </div>`;
  }
  if (m.status === 'disputed') return `<button class="btn btn-outline-danger btn-sm" onclick="navigate('disputes')">Case</button>`;
  if (m.status === 'released') return `<button class="btn btn-outline-secondary btn-sm" onclick="printInvoice('${m.id}')">Invoice</button>`;
  return `<button class="btn btn-outline-secondary btn-sm" onclick="openDetail('${m.id}')">Details</button>`;
}

window.openDetail = function(id) {
  refreshUI('detail', id);
};

function renderMilestones(root) {
  root.innerHTML = `
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <div>
        <h4 class="fw-bold mb-0">Milestones</h4>
        <p class="text-muted small mb-0" id="ms-count"></p>
      </div>
      <div class="d-flex gap-2">
        ${canAct('create_milestone') ? `<button class="btn btn-emerald btn-sm" onclick="openCreateMilestoneModal()"><i class="bi bi-plus-lg me-1"></i>New Milestone</button>` : ''}
        <button class="btn btn-outline-secondary btn-sm" onclick="exportCSV()"><i class="bi bi-download me-1"></i>CSV</button>
      </div>
    </div>

    <div class="panel-card p-2 px-3 mb-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
      <div class="d-flex flex-wrap gap-2">
        <input type="search" id="ms-search" class="form-control form-control-sm" style="width:200px" placeholder="Search..." value="${esc(state.filters.q)}" oninput="state.filters.q=this.value; if($('#global-search')) $('#global-search').value=this.value; renderMilestoneContent()">
        <select class="form-select form-select-sm" style="width:150px" onchange="state.filters.status=this.value; renderMilestoneContent()">
          <option value="">All Statuses</option>
          ${['pending', 'funded', 'revision_requested', 'submitted', 'disputed', 'released'].map(s => `<option value="${s}" ${state.filters.status === s ? 'selected' : ''}>${s.replace(/_/g, ' ')}</option>`).join('')}
        </select>
        <select class="form-select form-select-sm" style="width:150px" onchange="state.filters.sort=this.value; renderMilestoneContent()">
          <option value="date-desc" ${state.filters.sort === 'date-desc' ? 'selected' : ''}>Newest first</option>
          <option value="date-asc" ${state.filters.sort === 'date-asc' ? 'selected' : ''}>Oldest first</option>
          <option value="amount-desc" ${state.filters.sort === 'amount-desc' ? 'selected' : ''}>Highest amount</option>
          <option value="amount-asc" ${state.filters.sort === 'amount-asc' ? 'selected' : ''}>Lowest amount</option>
        </select>
      </div>
      <div class="btn-group btn-group-sm" id="view-switch">
        <button class="btn ${state.view === 'table' ? 'btn-dark' : 'btn-outline-secondary'}" onclick="setMilestoneView('table', this)"><i class="bi bi-table me-1"></i>Table</button>
        <button class="btn ${state.view === 'kanban' ? 'btn-dark' : 'btn-outline-secondary'}" onclick="setMilestoneView('kanban', this)"><i class="bi bi-kanban me-1"></i>Board</button>
      </div>
    </div>

    <div id="ms-list-body"></div>`;

  renderMilestoneContent();
}

window.setMilestoneView = function(mode, btn) {
  state.view = mode;
  $$('#view-switch button').forEach(b => {
    b.classList.toggle('btn-dark', b === btn);
    b.classList.toggle('btn-outline-secondary', b !== btn);
  });
  renderMilestoneContent();
};

function renderMilestoneContent() {
  const body = $('#ms-list-body');
  if (!body) return;
  const list = getScopedMilestones();
  const cnt = $('#ms-count');
  if (cnt) cnt.textContent = `${list.length} matching milestone${list.length !== 1 ? 's' : ''}`;
  body.innerHTML = list.length === 0
    ? `<div class="panel-card p-5 text-center text-muted">No milestones match your filters.</div>`
    : state.view === 'table' ? renderMilestoneTable(list) : renderMilestoneKanban(list);
}

function renderMilestoneTable(list) {
  const r = state.user.role;
  return `
    <div class="panel-card overflow-hidden">
      <div class="table-responsive">
        <table class="table table-clean mb-0">
          <thead><tr><th>Milestone</th><th>Amount</th><th>${r === 'freelancer' ? 'Client' : r === 'client' ? 'Freelancer' : 'Parties'}</th><th>Due</th><th>Status</th><th class="text-end">Actions</th></tr></thead>
          <tbody>
            ${list.map(m => {
              const party = r === 'freelancer' ? userById(m.clientId).name : r === 'client' ? userById(m.freelancerId).name : `${userById(m.clientId).name} / ${userById(m.freelancerId).name}`;
              return `
                <tr>
                  <td>
                    <span class="fw-semibold cursor-pointer text-dark" onclick="openDetail('${m.id}')">${esc(m.title)}</span>
                    <small class="d-block text-muted text-truncate" style="max-width:260px">${esc(m.description)}</small>
                    <span class="badge bg-light text-secondary border mt-1 mono">${esc(m.contractId)}</span>
                  </td>
                  <td><strong class="tabular">${money(m.amount)}</strong><small class="d-block text-muted">+₹${m.fee} fee</small></td>
                  <td class="small">${esc(party)}</td>
                  <td class="small text-muted text-nowrap">${fmtDate(m.dueDate)}</td>
                  <td>${statusBadge(m.status)}</td>
                  <td class="text-end text-nowrap">
                    <button class="btn btn-link btn-sm text-secondary p-1" onclick="openDetail('${m.id}')" title="View details"><i class="bi bi-eye"></i></button>
                    ${actionButton(m)}
                  </td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
}

function renderMilestoneKanban(list) {
  const cols = [
    { key: 'pending', label: 'Pending' },
    { key: 'funded', label: 'Funded / Revisions', match: ['funded', 'revision_requested'] },
    { key: 'submitted', label: 'In Review' },
    { key: 'disputed', label: 'Disputed' },
    { key: 'released', label: 'Released' }
  ];

  return `
    <div class="kanban-grid">
      ${cols.map(col => {
        const items = list.filter(m => col.match ? col.match.includes(m.status) : m.status === col.key);
        return `
          <div class="kanban-col">
            <div class="d-flex justify-content-between align-items-center px-1 mb-1">
              <span class="small fw-bold text-uppercase text-secondary">${col.label}</span>
              <span class="badge bg-secondary-subtle text-dark rounded-pill">${items.length}</span>
            </div>
            ${items.map(m => `
              <div class="kanban-card" onclick="openDetail('${m.id}')">
                <div class="d-flex justify-content-between align-items-center mb-1">
                  <span class="badge bg-light text-secondary border mono">${esc(m.contractId)}</span>
                  <strong class="small tabular">${money(m.amount)}</strong>
                </div>
                <div class="fw-semibold small mb-1">${esc(m.title)}</div>
                <div class="d-flex justify-content-between align-items-center mt-2">
                  <span class="text-muted" style="font-size:0.72rem">${fmtDate(m.dueDate)}</span>
                  ${statusBadge(m.status)}
                </div>
              </div>`).join('') || `<div class="text-center text-muted small py-4 opacity-50">Empty</div>`}
          </div>`;
      }).join('')}
    </div>`;
}

function renderContracts(root) {
  const u = state.user;
  const contracts = state.data.contracts.filter(c => u.role === 'arbitrator' ? true : u.role === 'client' ? c.clientId === u.id : c.freelancerId === u.id);

  root.innerHTML = `
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <div>
        <h4 class="fw-bold mb-0">Contracts</h4>
        <p class="text-muted small mb-0">Active freelance service agreements</p>
      </div>
      ${canAct('create_contract') ? `<button class="btn btn-emerald btn-sm" onclick="openCreateContractModal()"><i class="bi bi-plus-lg me-1"></i>New Contract</button>` : ''}
    </div>

    <div class="row g-3">
      ${contracts.map(c => {
        const ms = state.data.milestones.filter(m => m.contractId === c.id);
        const total = ms.reduce((s, m) => s + m.amount, 0);
        const paid = ms.filter(m => m.status === 'released').reduce((s, m) => s + m.amount, 0);
        const pct = total ? Math.round((paid / total) * 100) : 0;
        return `
          <div class="col-lg-6">
            <div class="panel-card p-3 h-100 d-flex flex-column">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="badge bg-light text-dark border mono">${esc(c.id)}</span>
                <span class="small text-muted">${fmtDate(c.createdAt)}</span>
              </div>
              <h5 class="fw-bold mb-1">${esc(c.title)}</h5>
              <p class="small text-muted mb-3">${esc(c.description)}</p>
              <div class="p-3 bg-light rounded border mb-3">
                <div class="row text-center small mb-2">
                  <div class="col-4 border-end"><span class="text-muted d-block">Total</span><strong class="tabular">${money(total)}</strong></div>
                  <div class="col-4 border-end"><span class="text-muted d-block">Released</span><strong class="text-success tabular">${money(paid)}</strong></div>
                  <div class="col-4"><span class="text-muted d-block">Milestones</span><strong>${ms.length}</strong></div>
                </div>
                <div class="progress" style="height:6px"><div class="progress-bar bg-success" style="width:${pct}%"></div></div>
              </div>
              <div class="d-flex justify-content-between small text-muted mb-3">
                <span>Client: <strong>${esc(userById(c.clientId).name)}</strong></span>
                <span>Freelancer: <strong>${esc(userById(c.freelancerId).name)}</strong></span>
              </div>
              <div class="mt-auto d-flex justify-content-between gap-2 pt-2 border-top">
                <button class="btn btn-outline-secondary btn-sm" onclick="printAgreement('${c.id}')"><i class="bi bi-file-earmark-text me-1"></i>Contract Agreement</button>
                ${canAct('create_milestone') ? `<button class="btn btn-emerald btn-sm" onclick="openCreateMilestoneModal('${c.id}')">+ Add Milestone</button>` : ''}
              </div>
            </div>
          </div>`;
      }).join('') || `<div class="col-12"><div class="panel-card p-5 text-center text-muted">No contracts found.</div></div>`}
    </div>`;
}

function renderDisputes(root) {
  const cases = getScopedDisputes();
  root.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h4 class="fw-bold mb-0">Dispute Resolution</h4>
        <p class="text-muted small mb-0">Evidence review and neutral arbitration rulings</p>
      </div>
    </div>

    ${cases.length === 0 ? `<div class="panel-card p-5 text-center text-muted"><i class="bi bi-check-circle fs-1 text-success d-block mb-2"></i>No disputes on your account.</div>` : cases.map(m => {
      const d = m.dispute;
      const resolved = Boolean(m.resolution);
      return `
        <div class="panel-card p-3 p-md-4 mb-3 border-danger-subtle">
          <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 pb-3 mb-3 border-bottom">
            <div>
              <span class="badge bg-danger-subtle text-danger mono mb-1">${esc(d.caseId)}</span>
              <h5 class="fw-bold mb-1 cursor-pointer" onclick="openDetail('${m.id}')">${esc(m.title)}</h5>
              <div class="small text-muted">Category: ${esc(d.category)} · Amount at stake: <strong class="text-dark tabular">${money(m.amount)}</strong></div>
            </div>
            ${statusBadge(m.status)}
          </div>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <div class="p-3 bg-light rounded border h-100">
                <div class="small fw-bold text-danger text-uppercase mb-1">Client Claim (${esc(userById(m.clientId).name)})</div>
                <p class="small mb-0">${esc(d.clientClaim)}</p>
              </div>
            </div>
            <div class="col-md-6">
              <div class="p-3 bg-light rounded border h-100">
                <div class="small fw-bold text-primary text-uppercase mb-1">Freelancer Response (${esc(userById(m.freelancerId).name)})</div>
                <p class="small mb-2">${esc(d.freelancerResponse)}</p>
                ${canAct('rebut', m) ? `<button class="btn btn-primary btn-sm" onclick="openRebuttalModal('${m.id}')">Submit Response</button>` : ''}
              </div>
            </div>
          </div>

          ${resolved ? `
            <div class="alert alert-success small mb-0">
              <strong>Ruling (${esc(m.resolution.resolvedBy)}):</strong> ${esc(m.resolution.notes)}
              <span class="d-block text-muted mt-1">Freelancer payout: ${money(m.resolution.freelancerPayout)} · Client refund: ${money(m.resolution.clientRefund)} · Ref: ${esc(m.resolution.transactionId)}</span>
            </div>` : canAct('arbitrate', m) ? `
            <div class="d-flex flex-wrap gap-2 pt-2 border-top">
              <button class="btn btn-success btn-sm" onclick="openVerdictModal('${m.id}', 'freelancer')">Release 100% to Freelancer</button>
              <button class="btn btn-warning btn-sm" onclick="openVerdictModal('${m.id}', 'split')">Split Settlement</button>
              <button class="btn btn-danger btn-sm" onclick="openVerdictModal('${m.id}', 'client')">Refund 100% to Client</button>
              <button class="btn btn-outline-secondary btn-sm ms-auto" onclick="openDetail('${m.id}')">Full Timeline</button>
            </div>` : `<div class="small text-muted">Assigned to Arbitrator <strong>${esc(userById(d.arbitratorId).name)}</strong>. Funds remain frozen until resolved.</div>`}
        </div>`;
    }).join('')}`;
}

function renderLedger(root) {
  const u = state.user;
  const locked = getUserEscrowLocked(u);
  root.innerHTML = `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h4 class="fw-bold mb-0">Escrow Ledger &amp; Wallet</h4>
        <p class="text-muted small mb-0">Transaction history and account balances</p>
      </div>
      <div class="d-flex gap-2">
        ${u.role === 'client' ? `<button class="btn btn-emerald btn-sm" onclick="openTopUpModal()">+ Add Funds</button>` : ''}
        ${u.role === 'freelancer' ? `<button class="btn btn-emerald btn-sm" onclick="openWithdrawModal()">Withdraw</button>` : ''}
      </div>
    </div>

    <div class="panel-card p-3 mb-4">
      <div class="row g-3 text-center text-md-start">
        <div class="col-md-4 border-end">
          <span class="small text-muted d-block">Account</span>
          <strong>${esc(u.name)}</strong>
          <span class="badge bg-secondary-subtle text-dark ms-1 text-capitalize">${u.role}</span>
        </div>
        <div class="col-md-4 border-end">
          <span class="small text-muted d-block">${u.role === 'client' ? 'Wallet Balance' : u.role === 'freelancer' ? 'Available for Withdrawal' : 'Jurisdiction'}</span>
          <strong class="fs-5 text-success tabular">${u.role === 'arbitrator' ? `${u.casesResolved} cases` : money(u.role === 'client' ? u.wallet.balance : u.wallet.available)}</strong>
        </div>
        <div class="col-md-4">
          <span class="small text-muted d-block">Locked in Escrow</span>
          <strong class="fs-5 text-primary tabular">${money(locked)}</strong>
        </div>
      </div>
    </div>

    <div class="panel-card overflow-hidden">
      <div class="table-responsive">
        <table class="table table-clean mb-0">
          <thead><tr><th>TXN ID</th><th>Date</th><th>Event</th><th>Milestone</th><th>From → To</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            ${state.data.transactions.map(t => `
              <tr>
                <td class="mono small fw-semibold">${esc(t.id)}</td>
                <td class="small text-muted text-nowrap">${esc(t.date)}</td>
                <td><span class="badge bg-light text-dark border">${esc(t.type.replace(/_/g, ' '))}</span></td>
                <td class="small">${esc(t.milestoneTitle)}</td>
                <td class="small text-muted">${esc(t.from)} → ${esc(t.to)}</td>
                <td class="fw-bold tabular">${money(t.amount)}</td>
                <td><span class="badge bg-secondary-subtle text-dark">${esc(t.status)}</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
}

function renderDetail(root) {
  const m = milestoneById(state.milestoneId);
  if (!m) {
    root.innerHTML = `<div class="panel-card p-5 text-center"><p class="text-muted">Milestone not found.</p><button class="btn btn-outline-secondary btn-sm" onclick="navigate('milestones')">Back</button></div>`;
    return;
  }

  const d = m.deliverables;
  const previewHref = d ? safeUrl(d.previewUrl) : '';
  const repoHref = d ? safeUrl(d.repoUrl) : '';

  root.innerHTML = `
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-outline-secondary btn-sm" onclick="navigate('milestones')"><i class="bi bi-arrow-left"></i></button>
        <div>
          <h4 class="fw-bold mb-0">${esc(m.title)}</h4>
          <span class="small text-muted">${esc(contractById(m.contractId).title)} · ${esc(m.contractId)}</span>
        </div>
      </div>
      ${m.status === 'released' ? `<button class="btn btn-outline-secondary btn-sm" onclick="printInvoice('${m.id}')"><i class="bi bi-printer me-1"></i>Print Invoice</button>` : ''}
    </div>

    <div class="row g-3">
      <div class="col-lg-8">
        <div class="panel-card p-3 p-md-4 mb-3">
          <div class="d-flex justify-content-between align-items-start mb-3">
            ${statusBadge(m.status)}
            <div class="text-end">
              <div class="fs-4 fw-bold tabular">${money(m.amount)}</div>
              <small class="text-muted">+₹${m.fee} escrow fee</small>
            </div>
          </div>
          <p class="small text-secondary mb-3">${esc(m.description)}</p>

          ${m.revisionNote && m.status === 'revision_requested' ? `
            <div class="alert alert-warning small mb-3">
              <strong><i class="bi bi-arrow-repeat me-1"></i>Revision Requested:</strong> ${esc(m.revisionNote)}
            </div>` : ''}

          ${m.dispute ? `
            <div class="alert alert-danger small mb-3">
              <strong><i class="bi bi-hammer me-1"></i>Dispute ${esc(m.dispute.caseId)}:</strong> ${esc(m.dispute.clientClaim)}
              ${m.resolution ? `<div class="mt-1 text-success"><strong>Resolved:</strong> ${esc(m.resolution.notes)}</div>` : ''}
            </div>` : ''}

          ${d ? `
            <div class="p-3 bg-light rounded border mb-3">
              <div class="d-flex justify-content-between small mb-2">
                <strong>Submitted Deliverable</strong>
                <span class="text-muted">${esc(d.submittedAt)}</span>
              </div>
              <p class="small mb-2">${esc(d.summary)}</p>
              <div class="d-flex flex-wrap gap-2 mb-2">
                ${previewHref ? `<a href="${esc(previewHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary btn-sm"><i class="bi bi-box-arrow-up-right me-1"></i>Preview URL</a>` : ''}
                ${repoHref ? `<a href="${esc(repoHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-sm"><i class="bi bi-github me-1"></i>Repository</a>` : ''}
              </div>
              ${d.files?.length ? `<div class="d-flex flex-wrap gap-2">${d.files.map(f => `<span class="badge bg-white text-dark border p-2"><i class="bi bi-paperclip me-1"></i>${esc(f.name)} (${esc(f.size)})</span>`).join('')}</div>` : ''}
            </div>` : `<div class="small text-muted p-3 bg-light rounded border mb-3">No deliverable submitted yet.</div>`}

          <div class="d-flex flex-wrap gap-2">${actionButton(m)}</div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="panel-card p-3 mb-3 small">
          <h6 class="fw-bold mb-3">Escrow Info</h6>
          <div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">Vault</span><strong class="mono">${esc(m.escrowVaultId || 'Unfunded')}</strong></div>
          <div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">Client</span><strong>${esc(userById(m.clientId).name)}</strong></div>
          <div class="d-flex justify-content-between py-1 border-bottom"><span class="text-muted">Freelancer</span><strong>${esc(userById(m.freelancerId).name)}</strong></div>
          <div class="d-flex justify-content-between py-1"><span class="text-muted">Due Date</span><strong>${fmtDate(m.dueDate)}</strong></div>
        </div>

        <div class="panel-card p-3">
          <h6 class="fw-bold mb-3">Activity Timeline</h6>
          <div class="timeline-list">
            ${(m.history || []).map(h => `
              <div class="timeline-row">
                <div class="timeline-dot ${h.action.includes('Dispute') ? 'warn' : 'done'}"><i class="bi bi-check"></i></div>
                <div>
                  <div class="fw-semibold small">${esc(h.action)}</div>
                  <div class="text-muted" style="font-size:0.72rem">${esc(h.time)} · ${esc(h.actor)}</div>
                  <div class="small text-secondary">${esc(h.note)}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
}

function renderSettings(root) {
  const u = state.user;
  root.innerHTML = `
    <h4 class="fw-bold mb-4">Settings</h4>
    <div class="row g-3">
      <div class="col-md-6">
        <div class="panel-card p-3 p-md-4 h-100">
          <h6 class="fw-bold mb-3">Profile</h6>
          <div class="small mb-2"><span class="text-muted">Name:</span> <strong>${esc(u.name)}</strong></div>
          <div class="small mb-2"><span class="text-muted">Email:</span> <strong>${esc(u.email)}</strong></div>
          <div class="small mb-2"><span class="text-muted">Role:</span> <strong class="text-capitalize">${u.role}</strong></div>
          <div class="small"><span class="text-muted">Title:</span> <strong>${esc(u.title)}</strong></div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="panel-card p-3 p-md-4 h-100">
          <h6 class="fw-bold mb-3">Data &amp; Backups</h6>
          <p class="small text-muted">Data persists in browser localStorage. Export records or restore sample data anytime.</p>
          <div class="d-flex flex-wrap gap-2">
            <button class="btn btn-outline-secondary btn-sm" onclick="exportCSV()"><i class="bi bi-filetype-csv me-1"></i>Export CSV</button>
            <button class="btn btn-outline-secondary btn-sm" onclick="exportJSON()"><i class="bi bi-filetype-json me-1"></i>Export JSON</button>
            <button class="btn btn-outline-danger btn-sm" onclick="resetDemoData()"><i class="bi bi-arrow-counterclockwise me-1"></i>Reset Sample Data</button>
          </div>
        </div>
      </div>
    </div>`;
}

function showModal(title, bodyHtml, footerHtml = '', large = false) {
  closeModal();
  const wrap = document.createElement('div');
  wrap.className = 'modal-backdrop-custom';
  wrap.id = 'active-modal';
  wrap.innerHTML = `
    <div class="modal-panel ${large ? 'modal-lg-custom' : ''}" role="dialog" aria-modal="true">
      <div class="d-flex justify-content-between align-items-center p-3 border-bottom">
        <h6 class="fw-bold mb-0">${esc(title)}</h6>
        <button class="btn-close btn-sm" onclick="closeModal()"></button>
      </div>
      <div class="modal-panel-body">${bodyHtml}</div>
      ${footerHtml ? `<div class="p-3 border-top bg-light d-flex justify-content-end gap-2">${footerHtml}</div>` : ''}
    </div>`;
  wrap.addEventListener('click', e => { if (e.target === wrap) closeModal(); });
  $('#modal-root').appendChild(wrap);
}

window.closeModal = () => {
  $('#active-modal')?.remove();
  const pa = $('#print-area');
  if (pa) pa.innerHTML = '';
};

window.openFundModal = function(id) {
  const m = milestoneById(id);
  if (!guard('fund', m)) return;
  const total = m.amount + m.fee;
  const canUseWallet = state.user.wallet.balance >= total;

  showModal(`Fund Escrow: ${m.title}`, `
    <div class="p-3 bg-light rounded border small mb-3">
      <div class="d-flex justify-content-between mb-1"><span>Milestone</span><strong>${money(m.amount)}</strong></div>
      <div class="d-flex justify-content-between mb-1"><span>Escrow Protection Fee (3%)</span><span>${money(m.fee)}</span></div>
      <div class="d-flex justify-content-between pt-2 border-top fw-bold"><span>Total Due</span><span class="text-success fs-6">${money(total)}</span></div>
    </div>
    <label class="form-label small fw-semibold">Payment Source</label>
    <div class="d-flex flex-column gap-2 mb-3">
      <label class="p-2 border rounded d-flex align-items-center gap-2 ${!canUseWallet ? 'opacity-50' : ''}">
        <input type="radio" name="fund-src" value="wallet" ${canUseWallet ? 'checked' : 'disabled'}>
        <span class="small"><strong>Wallet Balance</strong> (${money(state.user.wallet.balance)} available)</span>
      </label>
      <label class="p-2 border rounded d-flex align-items-center gap-2">
        <input type="radio" name="fund-src" value="upi" ${!canUseWallet ? 'checked' : ''}>
        <span class="small"><strong>UPI / NetBanking</strong> (direct escrow transfer)</span>
      </label>
    </div>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-emerald btn-sm" onclick="submitFund('${m.id}')">Lock Funds in Escrow</button>`);
};

window.submitFund = function(id) {
  const m = milestoneById(id);
  if (!guard('fund', m)) return;
  const src = $('input[name="fund-src"]:checked')?.value || 'upi';
  const total = m.amount + m.fee;

  if (src === 'wallet') {
    if (state.user.wallet.balance < total) {
      toast('Insufficient wallet balance. Choose UPI/NetBanking or add funds.', 'error');
      return;
    }
    state.user.wallet.balance -= total;
  }

  const vault = `VLT-${randDigits(4)}`;
  m.status = 'funded';
  m.escrowVaultId = vault;
  m.history.push({ time: nowStamp(), action: 'Escrow Funded', actor: state.user.name, note: `${money(m.amount)} locked in ${vault} via ${src.toUpperCase()}.` });
  state.data.transactions.unshift({ id: `TXN-${randDigits(6)}`, date: txnDate(), type: 'ESCROW_DEPOSIT', milestoneId: m.id, milestoneTitle: m.title, amount: m.amount, from: state.user.name, to: `Vault ${vault}`, status: 'LOCKED' });

  saveState();
  closeModal();
  refreshUI();
  toast(`Funded ${money(m.amount)} into ${vault}.`);
};

window.openSubmitModal = function(id) {
  const m = milestoneById(id);
  if (!guard('submit', m)) return;
  showModal(`Submit Deliverable: ${m.title}`, `
    ${m.revisionNote ? `<div class="alert alert-warning small"><strong>Requested Changes:</strong> ${esc(m.revisionNote)}</div>` : ''}
    <div class="mb-3">
      <label class="form-label small fw-semibold">Work Summary *</label>
      <textarea id="sub-summary" class="form-control form-control-sm" rows="3" placeholder="Describe what was completed and verified..."></textarea>
    </div>
    <div class="row g-2 mb-3">
      <div class="col-sm-6">
        <label class="form-label small fw-semibold">Preview URL</label>
        <input id="sub-preview" type="url" class="form-control form-control-sm" placeholder="https://staging.example.com">
      </div>
      <div class="col-sm-6">
        <label class="form-label small fw-semibold">Repo / PR URL</label>
        <input id="sub-repo" type="url" class="form-control form-control-sm" placeholder="https://github.com/org/repo/pull/1">
      </div>
    </div>
    <div class="mb-2">
      <label class="form-label small fw-semibold">Attach Deliverable Files (optional)</label>
      <input id="sub-files" type="file" class="form-control form-control-sm" multiple>
    </div>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-emerald btn-sm" onclick="submitWork('${m.id}')">Submit for Review</button>`);
};

window.submitWork = function(id) {
  const m = milestoneById(id);
  if (!guard('submit', m)) return;
  const summary = $('#sub-summary').value.trim();
  if (!summary) {
    $('#sub-summary').classList.add('is-invalid');
    toast('Please enter a work summary.', 'error');
    return;
  }

  const pickedFiles = [...($('#sub-files')?.files || [])].map(f => ({
    name: f.name,
    size: f.size > 1024 * 1024 ? `${(f.size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB`
  }));

  m.status = 'submitted';
  m.revisionNote = '';
  m.deliverables = {
    summary,
    previewUrl: $('#sub-preview').value.trim(),
    repoUrl: $('#sub-repo').value.trim(),
    submittedAt: nowStamp(),
    files: pickedFiles
  };
  m.history.push({ time: nowStamp(), action: 'Deliverable Submitted', actor: state.user.name, note: summary.slice(0, 80) });

  saveState();
  closeModal();
  refreshUI();
  toast('Deliverable submitted for client review.');
};

window.openApproveModal = function(id) {
  const m = milestoneById(id);
  if (!guard('approve', m)) return;
  const fl = userById(m.freelancerId);
  showModal(`Approve Milestone: ${m.title}`, `
    <p class="small">Releasing <strong>${money(m.amount)}</strong> from Vault <code class="mono">${esc(m.escrowVaultId)}</code> to <strong>${esc(fl.name)}</strong>. This cannot be undone.</p>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-success btn-sm" onclick="submitApprove('${m.id}')">Approve &amp; Release Payment</button>`);
};

window.submitApprove = function(id) {
  const m = milestoneById(id);
  if (!guard('approve', m)) return;
  const fl = userById(m.freelancerId);
  const txnId = `TXN-${randDigits(6)}`;
  const invNo = `INV-2026-${randDigits(4)}`;

  m.status = 'released';
  m.resolution = { type: 'approved', resolvedAt: nowStamp(), resolvedBy: state.user.name, freelancerPayout: m.amount, clientRefund: 0, transactionId: txnId, invoiceNumber: invNo, notes: 'Approved by client.' };
  m.history.push({ time: nowStamp(), action: 'Approved & Released', actor: state.user.name, note: `${money(m.amount)} released to ${fl.name} (${invNo}).` });

  if (fl.wallet) {
    fl.wallet.available += m.amount;
    fl.wallet.lifetimeEarnings += m.amount;
  }
  if (state.user.wallet) state.user.wallet.spentTotal += m.amount;

  state.data.transactions.unshift({ id: txnId, date: txnDate(), type: 'ESCROW_RELEASE', milestoneId: m.id, milestoneTitle: m.title, amount: m.amount, from: `Vault ${m.escrowVaultId}`, to: fl.name, status: 'COMPLETED' });

  saveState();
  closeModal();
  refreshUI();
  toast(`Released ${money(m.amount)} to ${fl.name}.`);
};

window.openReviseModal = function(id) {
  const m = milestoneById(id);
  if (!guard('revise', m)) return;
  showModal(`Request Revisions: ${m.title}`, `
    <label class="form-label small fw-semibold">What needs to be updated? *</label>
    <textarea id="rev-msg" class="form-control form-control-sm" rows="3" placeholder="Specify fixes required before approval..."></textarea>
    <div class="form-text small">Funds remain safely locked in escrow while changes are made.</div>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-warning btn-sm" onclick="submitRevise('${m.id}')">Send Revision Request</button>`);
};

window.submitRevise = function(id) {
  const m = milestoneById(id);
  if (!guard('revise', m)) return;
  const note = $('#rev-msg').value.trim();
  if (!note) {
    $('#rev-msg').classList.add('is-invalid');
    return toast('Enter revision details.', 'error');
  }
  // move to revision_requested so freelancer can re-submit while escrow stays locked
  m.status = 'revision_requested';
  m.revisionNote = note;
  m.history.push({ time: nowStamp(), action: 'Revisions Requested', actor: state.user.name, note });

  saveState();
  closeModal();
  refreshUI();
  toast('Revision request sent to freelancer.', 'warn');
};

window.openDisputeModal = function(id) {
  const m = milestoneById(id);
  if (!guard('dispute', m)) return;
  showModal(`Raise Dispute: ${m.title}`, `
    <div class="alert alert-danger small">Raising a dispute freezes Vault <span class="mono">${esc(m.escrowVaultId)}</span> and assigns a neutral arbitrator.</div>
    <div class="mb-2">
      <label class="form-label small fw-semibold">Category</label>
      <select id="disp-cat" class="form-select form-select-sm">
        <option>Deliverable Quality</option>
        <option>Scope Mismatch</option>
        <option>Missed Deadline</option>
      </select>
    </div>
    <div>
      <label class="form-label small fw-semibold">Reason &amp; Evidence Summary *</label>
      <textarea id="disp-claim" class="form-control form-control-sm" rows="3" placeholder="Explain clearly what failed requirements..."></textarea>
    </div>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-danger btn-sm" onclick="submitDispute('${m.id}')">Submit Dispute</button>`);
};

window.submitDispute = function(id) {
  const m = milestoneById(id);
  if (!guard('dispute', m)) return;
  const claim = $('#disp-claim').value.trim();
  if (!claim) return toast('Describe the dispute reason.', 'error');

  const caseId = `CASE-2026-${randDigits(4)}`;
  m.status = 'disputed';
  m.dispute = { caseId, raisedAt: nowStamp(), category: $('#disp-cat').value, clientClaim: claim, freelancerResponse: 'Pending response from contractor.', freelancerResponded: false, arbitratorId: 'u5' };
  m.history.push({ time: nowStamp(), action: 'Dispute Raised', actor: state.user.name, note: `Opened ${caseId}: ${claim.slice(0, 60)}` });
  state.data.transactions.unshift({ id: `TXN-${randDigits(6)}`, date: txnDate(), type: 'DISPUTE_HOLD', milestoneId: m.id, milestoneTitle: m.title, amount: m.amount, from: `Vault ${m.escrowVaultId}`, to: 'Escrow Hold', status: 'FROZEN' });

  saveState();
  closeModal();
  refreshUI('disputes');
  toast(`Dispute ${caseId} filed.`, 'warn');
};

window.openRebuttalModal = function(id) {
  const m = milestoneById(id);
  if (!guard('rebut', m)) return;
  showModal(`Submit Response: ${m.dispute.caseId}`, `
    <div class="p-2 bg-light rounded border small mb-3"><strong>Client Claim:</strong> ${esc(m.dispute.clientClaim)}</div>
    <label class="form-label small fw-semibold">Your Defense &amp; Evidence Notes *</label>
    <textarea id="rebut-text" class="form-control form-control-sm" rows="4" placeholder="Respond to the client's claim with commit links or proof..."></textarea>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-primary btn-sm" onclick="submitRebuttal('${m.id}')">Submit Response</button>`);
};

window.submitRebuttal = function(id) {
  const m = milestoneById(id);
  if (!guard('rebut', m)) return;
  const txt = $('#rebut-text').value.trim();
  if (!txt) return toast('Please write your response.', 'error');
  m.dispute.freelancerResponse = txt;
  m.dispute.freelancerResponded = true;
  m.history.push({ time: nowStamp(), action: 'Contractor Response Filed', actor: state.user.name, note: txt.slice(0, 70) });
  saveState();
  closeModal();
  refreshUI();
  toast('Response added to dispute dossier.');
};

window.openVerdictModal = function(id, mode) {
  const m = milestoneById(id);
  if (!guard('arbitrate', m)) return;
  const splitControl = mode === 'split' ? `
    <div class="mb-3 p-3 bg-light rounded border">
      <label class="form-label small fw-semibold d-flex justify-content-between">
        <span>Freelancer Share: <strong id="split-pct-lbl">50%</strong></span>
        <span id="split-amt-lbl" class="tabular">${money(Math.round(m.amount / 2))} / ${money(m.amount - Math.round(m.amount / 2))}</span>
      </label>
      <input type="range" class="form-range" id="split-pct" min="10" max="90" step="5" value="50" oninput="updateSplitPreview(${m.amount}, this.value)">
    </div>` : '';

  const headline = mode === 'freelancer' ? `Release ${money(m.amount)} to ${esc(userById(m.freelancerId).name)}`
    : mode === 'client' ? `Refund ${money(m.amount)} to ${esc(userById(m.clientId).name)}`
    : 'Custom Split Settlement';

  showModal(`Arbitration Ruling: ${m.dispute.caseId}`, `
    <div class="alert alert-light border small fw-semibold mb-3">${headline}</div>
    ${splitControl}
    <label class="form-label small fw-semibold">Written Verdict Rationale *</label>
    <textarea id="arb-notes" class="form-control form-control-sm" rows="3" placeholder="Explain the basis for this decision..."></textarea>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-danger btn-sm" onclick="submitVerdict('${m.id}', '${mode}')">Confirm Ruling</button>`);
};

window.updateSplitPreview = function(total, pct) {
  const flAmt = Math.round((total * Number(pct)) / 100);
  $('#split-pct-lbl').textContent = `${pct}%`;
  $('#split-amt-lbl').textContent = `${money(flAmt)} / ${money(total - flAmt)}`;
};

window.submitVerdict = function(id, mode) {
  const m = milestoneById(id);
  if (!guard('arbitrate', m)) return;
  const notes = $('#arb-notes').value.trim();
  if (!notes) return toast('Enter written ruling notes.', 'error');

  const fl = userById(m.freelancerId);
  const cl = userById(m.clientId);
  const pct = mode === 'freelancer' ? 100 : mode === 'client' ? 0 : Number($('#split-pct').value);
  const flAmt = Math.round((m.amount * pct) / 100);
  const clAmt = m.amount - flAmt;
  const txnId = `TXN-${randDigits(6)}`;
  const invNo = `INV-2026-${randDigits(4)}`;

  if (flAmt > 0 && fl.wallet) {
    fl.wallet.available += flAmt;
    fl.wallet.lifetimeEarnings += flAmt;
  }
  if (clAmt > 0 && cl.wallet) cl.wallet.balance += clAmt;
  if (flAmt > 0 && cl.wallet) cl.wallet.spentTotal += flAmt;
  state.user.casesResolved = (state.user.casesResolved || 0) + 1;

  m.status = 'released';
  m.resolution = { type: `arbitration_${mode}`, resolvedAt: nowStamp(), resolvedBy: state.user.name, freelancerPayout: flAmt, clientRefund: clAmt, transactionId: txnId, invoiceNumber: invNo, notes };
  m.history.push({ time: nowStamp(), action: 'Arbitration Closed', actor: state.user.name, note: `Freelancer: ${money(flAmt)}, Client refund: ${money(clAmt)}.` });

  const toLabel = mode === 'client' ? cl.name : mode === 'freelancer' ? fl.name : `${fl.name} & ${cl.name}`;
  state.data.transactions.unshift({ id: txnId, date: txnDate(), type: 'ARBITRATION_SETTLEMENT', milestoneId: m.id, milestoneTitle: m.title, amount: m.amount, from: `Vault ${m.escrowVaultId}`, to: toLabel, status: 'COMPLETED' });

  saveState();
  closeModal();
  refreshUI('disputes');
  toast('Arbitration ruling issued and funds settled.');
};

window.openCreateContractModal = function() {
  if (!guard('create_contract')) return;
  const fls = state.data.users.filter(u => u.role === 'freelancer');
  showModal('New Contract', `
    <div class="mb-2"><label class="form-label small fw-semibold">Project Title *</label><input id="c-title" class="form-control form-control-sm" placeholder="e.g. Mobile App Checkout"></div>
    <div class="mb-2"><label class="form-label small fw-semibold">Scope Summary *</label><textarea id="c-desc" class="form-control form-control-sm" rows="3" placeholder="Brief overview of deliverables..."></textarea></div>
    <div><label class="form-label small fw-semibold">Contractor</label><select id="c-fl" class="form-select form-select-sm">${fls.map(f => `<option value="${f.id}">${esc(f.name)} (${esc(f.title)})</option>`).join('')}</select></div>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-emerald btn-sm" onclick="submitCreateContract()">Create Contract</button>`);
};

window.submitCreateContract = function() {
  if (!guard('create_contract')) return;
  const title = $('#c-title').value.trim();
  const description = $('#c-desc').value.trim();
  if (!title || !description) return toast('Fill out title and scope.', 'error');

  state.data.contracts.unshift({ id: `CTR-${randDigits(3)}`, title, description, clientId: state.user.id, freelancerId: $('#c-fl').value, status: 'active', createdAt: new Date().toISOString().slice(0, 10) });
  saveState();
  closeModal();
  refreshUI('contracts');
  toast('Contract created.');
};

window.openCreateMilestoneModal = function(preselectedContract = '') {
  if (!guard('create_milestone')) return;
  const contracts = state.data.contracts.filter(c => c.clientId === state.user.id);
  const fls = state.data.users.filter(u => u.role === 'freelancer');
  if (!contracts.length) return toast('Create a contract first.', 'warn');

  showModal('New Milestone', `
    <div class="mb-2"><label class="form-label small fw-semibold">Contract</label><select id="m-ctr" class="form-select form-select-sm" onchange="$('#m-fl').value=contractById(this.value).freelancerId">${contracts.map(c => `<option value="${c.id}" ${c.id === preselectedContract ? 'selected' : ''}>${esc(c.id)}: ${esc(c.title)}</option>`).join('')}</select></div>
    <div class="mb-2"><label class="form-label small fw-semibold">Milestone Title *</label><input id="m-title" class="form-control form-control-sm" placeholder="e.g. API Integration"></div>
    <div class="mb-2"><label class="form-label small fw-semibold">Acceptance Criteria *</label><textarea id="m-desc" class="form-control form-control-sm" rows="2" placeholder="What defines completion..."></textarea></div>
    <div class="row g-2 mb-2">
      <div class="col-6"><label class="form-label small fw-semibold">Amount (₹) *</label><input id="m-amt" type="number" min="100" class="form-control form-control-sm" placeholder="5000"></div>
      <div class="col-6"><label class="form-label small fw-semibold">Due Date *</label><input id="m-due" type="date" min="${new Date().toISOString().slice(0, 10)}" class="form-control form-control-sm"></div>
    </div>
    <div><label class="form-label small fw-semibold">Freelancer</label><select id="m-fl" class="form-select form-select-sm">${fls.map(f => `<option value="${f.id}">${esc(f.name)}</option>`).join('')}</select></div>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-emerald btn-sm" onclick="submitCreateMilestone()">Create Milestone</button>`);
  const defaultCtr = preselectedContract || contracts[0].id;
  $('#m-fl').value = contractById(defaultCtr).freelancerId;
};

window.submitCreateMilestone = function() {
  if (!guard('create_milestone')) return;
  const title = $('#m-title').value.trim();
  const description = $('#m-desc').value.trim();
  const amount = Number($('#m-amt').value);
  const dueDate = $('#m-due').value;
  if (!title || !description || amount < 100 || !dueDate) return toast('Complete all fields (min ₹100).', 'error');

  state.data.milestones.unshift({
    id: `m_${Date.now().toString(36)}`, contractId: $('#m-ctr').value, title, description, amount, fee: Math.round(amount * 0.03),
    clientId: state.user.id, freelancerId: $('#m-fl').value, status: 'pending', createdAt: new Date().toISOString().slice(0, 10),
    dueDate, escrowVaultId: null, revisionNote: '', deliverables: null, dispute: null, resolution: null,
    history: [{ time: nowStamp(), action: 'Milestone Created', actor: state.user.name, note: `Created with budget ${money(amount)}.` }]
  });

  saveState();
  closeModal();
  refreshUI('milestones');
  toast(`Milestone "${title}" added.`);
};

window.openTopUpModal = function() {
  if (state.user.role !== 'client') return;
  showModal('Add Funds to Wallet', `
    <div class="mb-2"><label class="form-label small fw-semibold">Deposit Amount (₹) *</label><input id="topup-amt" type="number" min="500" value="10000" class="form-control form-control-sm"></div>
    <div><label class="form-label small fw-semibold">Method</label><select id="topup-method" class="form-select form-select-sm"><option>UPI Instant</option><option>NEFT / IMPS Bank Transfer</option><option>Corporate Card</option></select></div>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-emerald btn-sm" onclick="submitTopUp()">Deposit Funds</button>`);
};

window.submitTopUp = function() {
  const amt = Number($('#topup-amt').value);
  if (amt < 500) return toast('Minimum deposit is ₹500.', 'error');
  state.user.wallet.balance += amt;
  state.data.transactions.unshift({ id: `TXN-${randDigits(6)}`, date: txnDate(), type: 'WALLET_TOPUP', milestoneId: '-', milestoneTitle: `Account Deposit (${$('#topup-method').value})`, amount: amt, from: $('#topup-method').value, to: `${state.user.name} Wallet`, status: 'COMPLETED' });
  saveState();
  closeModal();
  refreshUI();
  toast(`Added ${money(amt)} to wallet.`);
};

window.openWithdrawModal = function() {
  if (state.user.role !== 'freelancer') return;
  const avail = state.user.wallet.available;
  showModal('Withdraw Earnings', `
    <div class="small text-muted mb-2">Available balance: <strong class="text-dark tabular">${money(avail)}</strong></div>
    <div class="mb-2"><label class="form-label small fw-semibold">Amount (₹) *</label><input id="wd-amt" type="number" min="100" max="${avail}" value="${avail}" class="form-control form-control-sm"></div>
    <div><label class="form-label small fw-semibold">Destination Account *</label><input id="wd-dest" class="form-control form-control-sm" value="HDFC Bank •••• 4091"></div>`,
    `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Cancel</button>
     <button class="btn btn-emerald btn-sm" onclick="submitWithdraw()">Confirm Withdrawal</button>`);
};

window.submitWithdraw = function() {
  const amt = Number($('#wd-amt').value);
  const dest = $('#wd-dest').value.trim();
  if (!amt || amt <= 0 || amt > state.user.wallet.available || !dest) return toast('Enter a valid amount within available balance.', 'error');
  state.user.wallet.available -= amt;
  state.data.transactions.unshift({ id: `TXN-${randDigits(6)}`, date: txnDate(), type: 'PAYOUT_WITHDRAWAL', milestoneId: '-', milestoneTitle: `Payout to ${dest}`, amount: amt, from: `${state.user.name} Wallet`, to: dest, status: 'COMPLETED' });
  saveState();
  closeModal();
  refreshUI();
  toast(`Withdrew ${money(amt)} to ${dest}.`);
};

// render print layout outside modal containers so browsers don't clip pages
function openPrintableDocument(title, html) {
  $('#print-area').innerHTML = html;
  showModal(title, html, `<button class="btn btn-outline-secondary btn-sm" onclick="closeModal()">Close</button><button class="btn btn-dark btn-sm" onclick="window.print()"><i class="bi bi-printer me-1"></i>Print / Save PDF</button>`, true);
}

window.printInvoice = function(id) {
  const m = milestoneById(id);
  if (!m) return;
  const cl = userById(m.clientId);
  const fl = userById(m.freelancerId);
  const inv = m.resolution?.invoiceNumber || `INV-2026-${m.id.toUpperCase()}`;

  openPrintableDocument(`Invoice ${inv}`, `
    <div class="p-3 bg-white">
      <div class="d-flex justify-content-between border-bottom pb-3 mb-3">
        <div>
          <h4 class="fw-bold mb-0">Gig<span class="text-accent">Escrow</span></h4>
          <small class="text-muted">Escrow Settlement Invoice</small>
        </div>
        <div class="text-end">
          <strong class="mono d-block">${esc(inv)}</strong>
          <small class="text-muted">${esc(m.resolution?.resolvedAt || m.createdAt)}</small>
        </div>
      </div>
      <div class="row small mb-4">
        <div class="col-6"><span class="text-muted d-block">Client</span><strong>${esc(cl.name)}</strong><div class="text-muted">${esc(cl.email)}</div></div>
        <div class="col-6 text-end"><span class="text-muted d-block">Contractor</span><strong>${esc(fl.name)}</strong><div class="text-muted">${esc(fl.email)}</div></div>
      </div>
      <table class="table table-bordered small mb-3">
        <thead class="table-light"><tr><th>Milestone</th><th>Vault</th><th class="text-end">Paid</th></tr></thead>
        <tbody>
          <tr><td>${esc(m.title)}</td><td class="mono">${esc(m.escrowVaultId || '-')}</td><td class="text-end tabular">${money(m.resolution?.freelancerPayout ?? m.amount)}</td></tr>
          ${m.resolution?.clientRefund ? `<tr><td>Client Refund</td><td class="mono">${esc(m.escrowVaultId || '-')}</td><td class="text-end tabular">${money(m.resolution.clientRefund)}</td></tr>` : ''}
        </tbody>
      </table>
      <div class="small text-muted">Transaction Ref: <span class="mono">${esc(m.resolution?.transactionId || '-')}</span></div>
    </div>`);
};

window.printAgreement = function(contractId) {
  const c = contractById(contractId);
  const ms = state.data.milestones.filter(m => m.contractId === c.id);
  openPrintableDocument(`Agreement ${c.id}`, `
    <div class="p-3 bg-white">
      <div class="d-flex justify-content-between border-bottom pb-2 mb-3">
        <h5 class="fw-bold mb-0">Escrow Service Agreement (${esc(c.id)})</h5>
        <span class="small text-muted">${fmtDate(c.createdAt)}</span>
      </div>
      <p class="small"><strong>Project:</strong> ${esc(c.title)} — ${esc(c.description)}</p>
      <p class="small"><strong>Client:</strong> ${esc(userById(c.clientId).name)} &nbsp;|&nbsp; <strong>Contractor:</strong> ${esc(userById(c.freelancerId).name)} &nbsp;|&nbsp; <strong>Arbitrator:</strong> Suhana Jamdar</p>
      <h6 class="small fw-bold text-uppercase mt-3">Milestones</h6>
      <ul class="list-group list-group-flush small">
        ${ms.map(m => `<li class="list-group-item px-0 d-flex justify-content-between"><span>${esc(m.title)} (${m.status})</span><strong class="tabular">${money(m.amount)}</strong></li>`).join('')}
      </ul>
    </div>`);
};

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

window.exportCSV = function() {
  const rows = [['ID', 'Contract', 'Title', 'Amount', 'Status', 'Client', 'Freelancer', 'DueDate']];
  state.data.milestones.forEach(m => rows.push([m.id, m.contractId, `"${m.title.replace(/"/g, '""')}"`, m.amount, m.status, `"${userById(m.clientId).name}"`, `"${userById(m.freelancerId).name}"`, m.dueDate]));
  triggerDownload(new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' }), 'gigescrow-milestones.csv');
  toast('CSV downloaded.');
};

window.exportJSON = function() {
  triggerDownload(new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' }), 'gigescrow-backup.json');
  toast('JSON backup downloaded.');
};

window.resetDemoData = function() {
  if (!confirm('Reset all local changes back to sample data?')) return;
  localStorage.removeItem(STORAGE_KEY);
  loadInitialData().then(() => {
    const sameUser = userById(state.user.id);
    state.user = sameUser.role ? sameUser : state.data.users[0];
    refreshUI('dashboard');
    toast('Sample data restored.');
  });
};

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

document.addEventListener('DOMContentLoaded', async () => {
  await loadInitialData();
  const savedUid = sessionStorage.getItem(SESSION_USER_KEY);
  if (savedUid && userById(savedUid).role) {
    signIn(savedUid);
  } else {
    renderLogin();
  }
});
