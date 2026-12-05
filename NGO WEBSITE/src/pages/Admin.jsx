import React, { useState, useEffect, useCallback } from 'react';
import {
  getDonations,
  addDonation,
  updateDonationStatus,
  deleteDonation,
  getProjects,
  addProject,
  toggleProjectStatus,
  deleteProject,
  getPaymentConfig,
  savePaymentConfig,
  isAdminAuthenticated,
  loginAdmin,
  logoutAdmin
} from '../utils/svfStore';
import './Admin.css';

export default function Admin() {
  const [authed, setAuthed] = useState(() => isAdminAuthenticated());
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('donations');
  const [donations, setDonations] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [payConfig, setPayConfig] = useState({
    upiId: 'sampooranfoundation@sbi',
    payeeName: 'Sampooran-Vikash Foundation',
    accountName: 'Sampooran-Vikash Foundation',
    accountNumber: '000000000000',
    ifsc: 'SBIN0000000',
    bankName: 'State Bank of India',
    branch: 'Patna, Bihar',
    paymentPortalUrl: 'https://pages.razorpay.com/sampooran-vikash-foundation'
  });

  // Donation filters & offline entry form
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showOfflineForm, setShowOfflineForm] = useState(false);
  const [offlineEntry, setOfflineEntry] = useState({
    fullName: '',
    email: '',
    phone: '',
    pan: '',
    amount: '',
    frequency: 'One-Time',
    focusArea: 'General Welfare',
    paymentMethod: 'Bank Transfer',
    utrNumber: '',
    status: 'Verified'
  });

  // New project form
  const [newProject, setNewProject] = useState({
    title: '',
    location: 'Patna, Bihar',
    focusArea: 'Education & Child Welfare',
    status: 'Completed',
    description: ''
  });

  const [toast, setToast] = useState('');

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  }, []);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [donList, projList, cfg] = await Promise.all([
        getDonations(),
        getProjects(),
        getPaymentConfig()
      ]);
      setDonations(donList);
      setProjects(projList);
      setPayConfig(cfg);
    } catch (err) {
      if (!isAdminAuthenticated()) {
        setAuthed(false);
      }
      notify(err.message || 'Could not reach backend server. Ensure Express API is running.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    if (authed) {
      loadAdminData();
    }
  }, [authed, loadAdminData]);

  // --- Auth Handlers ---
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      const ok = await loginAdmin(loginForm.email, loginForm.password);
      if (ok) {
        setAuthed(true);
      } else {
        setLoginError('Invalid administrator email or password.');
      }
    } catch {
      setLoginError('Cannot connect to backend server. Start the Express API on port 5000.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setAuthed(false);
    setDonations([]);
    setProjects([]);
  };

  // --- Donation Handlers ---
  const handleStatusChange = async (id, status) => {
    try {
      const updated = await updateDonationStatus(id, status);
      setDonations((prev) => prev.map((item) => (item.id === id ? updated : item)));
      notify(`Donation ${updated.receiptCode || id} marked as ${status}.`);
    } catch (err) {
      notify(err.message || 'Failed to update status.');
    }
  };

  const handleDeleteDonation = async (id) => {
    if (!window.confirm('Remove this donation record from the database?')) return;
    try {
      await deleteDonation(id);
      setDonations((prev) => prev.filter((item) => item.id !== id));
      notify('Record deleted from database.');
    } catch (err) {
      notify(err.message || 'Failed to delete record.');
    }
  };

  const handleAddOfflineDonation = async (e) => {
    e.preventDefault();
    if (!offlineEntry.amount || Number(offlineEntry.amount) <= 0) return;
    try {
      const created = await addDonation({
        ...offlineEntry,
        amount: Number(offlineEntry.amount)
      });
      setDonations((prev) => [created, ...prev]);
      setShowOfflineForm(false);
      setOfflineEntry({
        fullName: '',
        email: '',
        phone: '',
        pan: '',
        amount: '',
        frequency: 'One-Time',
        focusArea: 'General Welfare',
        paymentMethod: 'Bank Transfer',
        utrNumber: '',
        status: 'Verified'
      });
      notify(`Offline donation ${created.receiptCode || ''} saved to database.`);
    } catch (err) {
      notify(err.message || 'Failed to save offline donation.');
    }
  };

  const exportDonationsCSV = () => {
    const headers = [
      'Receipt ID',
      'Date',
      'Donor Name',
      'Email',
      'Phone',
      'PAN',
      'Amount (INR)',
      'Frequency',
      'Focus Area',
      'Payment Mode',
      'UTR / Ref ID',
      'Status'
    ];
    const rows = filteredDonations.map((d) => [
      d.receiptCode || d.id,
      d.date,
      `"${d.fullName}"`,
      d.email,
      `"${d.phone}"`,
      d.pan || 'N/A',
      d.amount,
      d.frequency,
      `"${d.focusArea}"`,
      d.paymentMethod,
      `"${d.utrNumber}"`,
      d.status
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SVF_Donations_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // --- Project Handlers ---
  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      const created = await addProject(newProject);
      setProjects((prev) => [created, ...prev]);
      setNewProject({
        title: '',
        location: 'Patna, Bihar',
        focusArea: 'Education & Child Welfare',
        status: 'Completed',
        description: ''
      });
      notify('New field activity saved to database.');
    } catch (err) {
      notify(err.message || 'Failed to add field activity.');
    }
  };

  const handleToggleProject = async (id) => {
    try {
      const updated = await toggleProjectStatus(id);
      setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
      notify(`Project marked as ${updated.status}.`);
    } catch (err) {
      notify(err.message || 'Failed to update project status.');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Remove this project record from the database?')) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify('Project removed.');
    } catch (err) {
      notify(err.message || 'Failed to delete project.');
    }
  };

  // --- Payment Config Handlers ---
  const handleSavePayment = async (e) => {
    e.preventDefault();
    try {
      const saved = await savePaymentConfig(payConfig);
      setPayConfig(saved);
      notify('SVF UPI & Bank details updated in database.');
    } catch (err) {
      notify(err.message || 'Failed to save payment settings.');
    }
  };

  // --- Derived Metrics ---
  const verifiedTotal = donations
    .filter((d) => d.status === 'Verified')
    .reduce((sum, d) => sum + Number(d.amount || 0), 0);

  const pendingItems = donations.filter((d) => d.status === 'Pending');
  const pendingTotal = pendingItems.reduce((sum, d) => sum + Number(d.amount || 0), 0);

  const filteredDonations = donations.filter((d) => {
    const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      d.fullName.toLowerCase().includes(q) ||
      d.email.toLowerCase().includes(q) ||
      d.utrNumber.toLowerCase().includes(q) ||
      (d.receiptCode && d.receiptCode.toLowerCase().includes(q)) ||
      (d.pan && d.pan.toLowerCase().includes(q));
    return matchesStatus && matchesQuery;
  });

  // ================= LOGIN VIEW =================
  if (!authed) {
    return (
      <div className="admin-login-wrapper">
        <div className="admin-login-card">
          <span className="admin-badge">Section 8 Administrative Portal</span>
          <h2>Sampooran-Vikash Foundation</h2>
          <p className="admin-login-sub">
            Sign in to verify donation UTRs, export donor ledgers, and manage field activities.
          </p>

          {loginError && <div className="admin-alert-error">{loginError}</div>}

          <form onSubmit={handleLogin} className="admin-form">
            <div className="admin-field">
              <label htmlFor="adminEmail">Administrator Email</label>
              <input
                id="adminEmail"
                type="email"
                required
                placeholder="admin@sampooranfoundation.org"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              />
            </div>

            <div className="admin-field">
              <label htmlFor="adminPass">Password</label>
              <div className="admin-pass-row">
                <input
                  id="adminPass"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                />
                <button
                  type="button"
                  className="admin-toggle-pass"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary admin-login-btn"
              disabled={loggingIn}
            >
              {loggingIn ? 'Signing In...' : 'Access Admin Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ================= DASHBOARD VIEW =================
  return (
    <div className="admin-dashboard">
      {toast && <div className="admin-toast">{toast}</div>}

      {/* Top Header Strip */}
      <div className="admin-topbar">
        <div className="container admin-topbar-inner">
          <div>
            <span className="admin-badge">SVF Control Center</span>
            <h1>Foundation Admin Dashboard</h1>
          </div>
          <div className="admin-topbar-actions">
            <button
              type="button"
              className="admin-btn-logout"
              onClick={loadAdminData}
              disabled={loading}
            >
              {loading ? 'Syncing...' : '↻ Refresh'}
            </button>
            <button
              type="button"
              className="btn btn-donate"
              onClick={() => {
                setActiveTab('donations');
                setShowOfflineForm(!showOfflineForm);
              }}
            >
              + Log Offline Donation
            </button>
            <button type="button" className="admin-btn-logout" onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="container admin-body">
        {/* KPI Summary Cards */}
        <div className="admin-kpi-grid">
          <div className="admin-kpi-card">
            <span className="kpi-label">Verified Contributions</span>
            <h3 className="kpi-value text-green">₹{verifiedTotal.toLocaleString('en-IN')}</h3>
            <span className="kpi-foot">Cleared in SVF bank account</span>
          </div>
          <div className="admin-kpi-card">
            <span className="kpi-label">Pending UTR Verification</span>
            <h3 className="kpi-value text-amber">
              {pendingItems.length} (₹{pendingTotal.toLocaleString('en-IN')})
            </h3>
            <span className="kpi-foot">Awaiting bank statement match</span>
          </div>
          <div className="admin-kpi-card">
            <span className="kpi-label">Total Donor Entries</span>
            <h3 className="kpi-value">{donations.length}</h3>
            <span className="kpi-foot">Stored in SQL database</span>
          </div>
          <div className="admin-kpi-card">
            <span className="kpi-label">Field Initiatives</span>
            <h3 className="kpi-value">{projects.length}</h3>
            <span className="kpi-foot">Published project records</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs">
          <button
            type="button"
            className={`admin-tab ${activeTab === 'donations' ? 'active' : ''}`}
            onClick={() => setActiveTab('donations')}
          >
            Donations & UTR Ledger ({donations.length})
          </button>
          <button
            type="button"
            className={`admin-tab ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            Projects & Field Drives ({projects.length})
          </button>
          <button
            type="button"
            className={`admin-tab ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            UPI & Bank Settings
          </button>
        </div>

        {/* ================= TAB 1: DONATIONS LEDGER ================= */}
        {activeTab === 'donations' && (
          <div className="admin-panel-card">
            {showOfflineForm && (
              <form onSubmit={handleAddOfflineDonation} className="admin-subform">
                <h4>Record Offline / Cheque / Direct Donation</h4>
                <div className="admin-form-grid">
                  <input
                    type="text"
                    required
                    placeholder="Donor Full Name *"
                    value={offlineEntry.fullName}
                    onChange={(e) => setOfflineEntry({ ...offlineEntry, fullName: e.target.value })}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={offlineEntry.email}
                    onChange={(e) => setOfflineEntry({ ...offlineEntry, email: e.target.value })}
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    value={offlineEntry.phone}
                    onChange={(e) => setOfflineEntry({ ...offlineEntry, phone: e.target.value })}
                  />
                  <input
                    type="text"
                    maxLength="10"
                    placeholder="PAN (Optional)"
                    value={offlineEntry.pan}
                    onChange={(e) =>
                      setOfflineEntry({ ...offlineEntry, pan: e.target.value.toUpperCase() })
                    }
                  />
                  <input
                    type="number"
                    min="1"
                    required
                    placeholder="Amount (₹) *"
                    value={offlineEntry.amount}
                    onChange={(e) => setOfflineEntry({ ...offlineEntry, amount: e.target.value })}
                  />
                  <select
                    value={offlineEntry.focusArea}
                    onChange={(e) => setOfflineEntry({ ...offlineEntry, focusArea: e.target.value })}
                  >
                    <option value="General Welfare">General Welfare</option>
                    <option value="Education & Child Welfare">Education & Child Welfare</option>
                    <option value="Healthcare & Nutrition">Healthcare & Nutrition</option>
                    <option value="Women Empowerment">Women Empowerment</option>
                    <option value="Skill Development & Livelihood">Skill Development & Livelihood</option>
                    <option value="Environmental Protection">Environmental Protection</option>
                  </select>
                  <select
                    value={offlineEntry.paymentMethod}
                    onChange={(e) =>
                      setOfflineEntry({ ...offlineEntry, paymentMethod: e.target.value })
                    }
                  >
                    <option value="Bank Transfer">Bank Transfer (NEFT/IMPS)</option>
                    <option value="UPI">UPI</option>
                    <option value="Cheque / Cash">Cheque / Cash</option>
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="UTR / Receipt Ref No. *"
                    value={offlineEntry.utrNumber}
                    onChange={(e) => setOfflineEntry({ ...offlineEntry, utrNumber: e.target.value })}
                  />
                </div>
                <div className="admin-subform-actions">
                  <button type="submit" className="btn btn-primary">
                    Save Donation Record
                  </button>
                  <button
                    type="button"
                    className="admin-btn-secondary"
                    onClick={() => setShowOfflineForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Filter & Export Toolbar */}
            <div className="admin-toolbar">
              <input
                type="text"
                className="admin-search"
                placeholder="Search by donor name, UTR, email, or PAN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <select
                className="admin-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending Verification</option>
                <option value="Verified">Verified</option>
                <option value="Rejected">Rejected</option>
              </select>
              <button type="button" className="btn btn-outline" onClick={exportDonationsCSV}>
                Export CSV
              </button>
            </div>

            {/* Responsive Table */}
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID & Date</th>
                    <th>Donor Details</th>
                    <th>Allocation</th>
                    <th>Amount</th>
                    <th>Mode & UTR Ref</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7" className="admin-empty">
                        Loading donation records from database...
                      </td>
                    </tr>
                  ) : filteredDonations.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="admin-empty">
                        No donation records found in the database yet.
                      </td>
                    </tr>
                  ) : (
                    filteredDonations.map((d) => (
                      <tr key={d.id}>
                        <td>
                          <strong>{d.receiptCode || `DON-${d.id}`}</strong>
                          <div className="muted-sm">{d.date}</div>
                        </td>
                        <td>
                          <strong>{d.fullName}</strong>
                          <div className="muted-sm">{d.email}</div>
                          <div className="muted-sm">
                            {d.phone} {d.pan ? `• PAN: ${d.pan}` : ''}
                          </div>
                        </td>
                        <td>
                          <div>{d.focusArea}</div>
                          <span className="muted-sm">{d.frequency}</span>
                        </td>
                        <td>
                          <strong>₹{Number(d.amount).toLocaleString('en-IN')}</strong>
                        </td>
                        <td>
                          <div>{d.paymentMethod}</div>
                          <code className="utr-code">{d.utrNumber}</code>
                        </td>
                        <td>
                          <span className={`status-pill status-${d.status.toLowerCase()}`}>
                            {d.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-btns">
                            {d.status !== 'Verified' && (
                              <button
                                type="button"
                                className="btn-act verify"
                                onClick={() => handleStatusChange(d.id, 'Verified')}
                              >
                                Verify
                              </button>
                            )}
                            {d.status !== 'Rejected' && (
                              <button
                                type="button"
                                className="btn-act reject"
                                onClick={() => handleStatusChange(d.id, 'Rejected')}
                              >
                                Reject
                              </button>
                            )}
                            <button
                              type="button"
                              className="btn-act delete"
                              onClick={() => handleDeleteDonation(d.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 2: PROJECTS & FIELD DRIVES ================= */}
        {activeTab === 'projects' && (
          <div className="admin-two-col">
            <div className="admin-panel-card">
              <h3>Add Field Initiative</h3>
              <form onSubmit={handleCreateProject} className="admin-form">
                <div className="admin-field">
                  <label>Project / Drive Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Health & Nutrition Camp in Patna"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>Location *</label>
                  <input
                    type="text"
                    required
                    value={newProject.location}
                    onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                  />
                </div>
                <div className="admin-form-grid-2">
                  <div className="admin-field">
                    <label>Focus Area</label>
                    <select
                      value={newProject.focusArea}
                      onChange={(e) => setNewProject({ ...newProject, focusArea: e.target.value })}
                    >
                      <option value="Education & Child Welfare">Education & Child Welfare</option>
                      <option value="Healthcare & Nutrition">Healthcare & Nutrition</option>
                      <option value="Women Empowerment">Women Empowerment</option>
                      <option value="Skill Development & Livelihood">Skill Development</option>
                      <option value="Environmental Protection">Environmental Protection</option>
                    </select>
                  </div>
                  <div className="admin-field">
                    <label>Status</label>
                    <select
                      value={newProject.status}
                      onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                    >
                      <option value="Completed">Completed</option>
                      <option value="Ongoing">Ongoing</option>
                    </select>
                  </div>
                </div>
                <div className="admin-field">
                  <label>Summary Description *</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Describe beneficiaries, items distributed, and community impact..."
                    value={newProject.description}
                    onChange={(e) =>
                      setNewProject({ ...newProject, description: e.target.value })
                    }
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Publish Initiative
                </button>
              </form>
            </div>

            <div className="admin-panel-card">
              <h3>Recorded Field Initiatives ({projects.length})</h3>
              <div className="admin-project-list">
                {projects.length === 0 ? (
                  <p className="muted-sm">No additional projects recorded in database yet.</p>
                ) : (
                  projects.map((p) => (
                    <div key={p.id} className="admin-project-item">
                      <div className="admin-project-top">
                        <span
                          className={`status-pill ${
                            p.status === 'Completed' ? 'status-verified' : 'status-pending'
                          }`}
                        >
                          {p.status}
                        </span>
                        <span className="muted-sm">
                          {p.location} • {p.date}
                        </span>
                      </div>
                      <h4>{p.title}</h4>
                      <p>{p.description}</p>
                      <div className="action-btns">
                        <button
                          type="button"
                          className="btn-act verify"
                          onClick={() => handleToggleProject(p.id)}
                        >
                          Toggle Status
                        </button>
                        <button
                          type="button"
                          className="btn-act delete"
                          onClick={() => handleDeleteProject(p.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: UPI & BANK SETTINGS ================= */}
        {activeTab === 'settings' && (
          <div className="admin-panel-card" style={{ maxWidth: '760px' }}>
            <h3>Official SVF Donation Account & UPI Settings</h3>
            <p className="muted-sm" style={{ marginBottom: '1.25rem' }}>
              Changes saved here update the UPI QR generator and NEFT/IMPS bank details on the Donate page.
            </p>
            <form onSubmit={handleSavePayment} className="admin-form">
              <div className="admin-form-grid-2">
                <div className="admin-field">
                  <label>Official UPI ID (VPA)</label>
                  <input
                    type="text"
                    required
                    value={payConfig.upiId}
                    onChange={(e) => setPayConfig({ ...payConfig, upiId: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>Payee Display Name</label>
                  <input
                    type="text"
                    required
                    value={payConfig.payeeName}
                    onChange={(e) => setPayConfig({ ...payConfig, payeeName: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-grid-2">
                <div className="admin-field">
                  <label>Bank Account Number</label>
                  <input
                    type="text"
                    required
                    value={payConfig.accountNumber}
                    onChange={(e) =>
                      setPayConfig({ ...payConfig, accountNumber: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>IFSC Code</label>
                  <input
                    type="text"
                    required
                    value={payConfig.ifsc}
                    onChange={(e) =>
                      setPayConfig({ ...payConfig, ifsc: e.target.value.toUpperCase() })
                    }
                  />
                </div>
              </div>

              <div className="admin-form-grid-2">
                <div className="admin-field">
                  <label>Bank Name</label>
                  <input
                    type="text"
                    required
                    value={payConfig.bankName}
                    onChange={(e) => setPayConfig({ ...payConfig, bankName: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>Branch</label>
                  <input
                    type="text"
                    required
                    value={payConfig.branch}
                    onChange={(e) => setPayConfig({ ...payConfig, branch: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>Razorpay Payment Page URL (for Card / Net Banking redirect)</label>
                <input
                  type="url"
                  value={payConfig.paymentPortalUrl || ''}
                  onChange={(e) =>
                    setPayConfig({ ...payConfig, paymentPortalUrl: e.target.value })
                  }
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Save Payment Settings
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}