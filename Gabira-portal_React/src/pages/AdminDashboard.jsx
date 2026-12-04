import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  createAdminUser,
  downloadAdminCsv,
  fetchAdminDashboard,
  fetchAdminReport,
  fetchAdminUsers,
  fetchAllDonations,
  fetchContactMessages,
  formatRWF
} from "../services/dataService";

export default function AdminDashboard() {
  const { session } = useAuth();
  const [activeTab, setActiveTab] = useState("donations");
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState({ donors: [], charities: [], admins: [] });
  const [donations, setDonations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [feedback, setFeedback] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    password: "",
    roleTitle: "Operations Admin"
  });

  const [reportFilters, setReportFilters] = useState({
    startDate: "",
    endDate: "",
    status: "",
    category: ""
  });
  const [report, setReport] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [dashData, usersData, donationsData, messagesData] = await Promise.all([
        fetchAdminDashboard(),
        fetchAdminUsers(),
        fetchAllDonations(),
        fetchContactMessages()
      ]);
      setDashboard(dashData);
      setUsers(usersData);
      setDonations(donationsData);
      setMessages(messagesData);
    } catch (err) {
      setFeedback({ text: err.message || "Failed to load admin data.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setFeedback({ text: "", type: "" });
    try {
      const created = await createAdminUser(newAdmin);
      setNewAdmin({ name: "", email: "", password: "", roleTitle: "Operations Admin" });
      setFeedback({ text: `Admin "${created.name}" created successfully.`, type: "success" });
      await loadAdminData();
    } catch (err) {
      setFeedback({ text: err.message, type: "error" });
    }
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    setReportLoading(true);
    setFeedback({ text: "", type: "" });
    try {
      const data = await fetchAdminReport(reportFilters);
      setReport(data);
    } catch (err) {
      setFeedback({ text: err.message, type: "error" });
    } finally {
      setReportLoading(false);
    }
  };

  const handleExport = async (resource) => {
    setFeedback({ text: "", type: "" });
    try {
      await downloadAdminCsv(resource);
      setFeedback({ text: `Exported ${resource}.csv`, type: "success" });
    } catch (err) {
      setFeedback({ text: err.message, type: "error" });
    }
  };

  const categories = Object.keys(dashboard?.categoryBreakdown || {});

  return (
    <main>
      <div className="dash-header">
        <div>
          <h2>Admin Dashboard &mdash; <span>{session?.name}</span></h2>
          <p>Platform-wide visibility, analytics, reporting, and CSV exports.</p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button type="button" className="cause-tab" onClick={() => handleExport("donations")}>
            Export Donations CSV
          </button>
          <button type="button" className="cause-tab" onClick={() => handleExport("donors")}>
            Export Donors CSV
          </button>
          <button type="button" className="cause-tab" onClick={() => handleExport("charities")}>
            Export Charities CSV
          </button>
          <button type="button" className="cause-tab" onClick={() => handleExport("admins")}>
            Export Admins CSV
          </button>
          <button type="button" className="cause-tab" onClick={() => handleExport("messages")}>
            Export Messages CSV
          </button>
        </div>
      </div>

      {feedback.text && (
        <div className={`form-msg show ${feedback.type}`} style={{ marginBottom: "1.2rem" }}>
          {feedback.text}
        </div>
      )}

      {loading ? (
        <p className="empty-state">Loading platform analytics...</p>
      ) : (
        <>
          <section className="stats-grid" aria-label="Platform analytics">
            <div className="stat-card">
              <div className="stat-value">{formatRWF(dashboard?.totalAmountRwf)}</div>
              <div className="stat-label">Total Pledged ({dashboard?.totalDonations || 0} gifts)</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{formatRWF(dashboard?.completedAmountRwf)}</div>
              <div className="stat-label">Completed ({dashboard?.completedDonationsCount || 0})</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{formatRWF(dashboard?.pendingAmountRwf)}</div>
              <div className="stat-label">Pending ({dashboard?.pendingDonationsCount || 0})</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {dashboard?.totalDonors || 0} / {dashboard?.totalCharities || 0} / {dashboard?.totalAdmins || 0}
              </div>
              <div className="stat-label">Donors / Charities / Admins</div>
            </div>
          </section>

          <div className="dash-grid" style={{ marginBottom: "2.5rem" }}>
            <div>
              <h2 className="section-title">Category Breakdown</h2>
              <div className="table-wrap">
                {categories.length === 0 ? (
                  <p className="empty-state">No donation categories yet.</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Total Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categories.map((cat) => (
                        <tr key={cat}>
                          <td>{cat}</td>
                          <td>{formatRWF(dashboard.categoryBreakdown[cat])}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            <div>
              <h2 className="section-title">Top Charities</h2>
              <div className="table-wrap">
                {!dashboard?.topCharities?.length ? (
                  <p className="empty-state">No charity activity yet.</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Charity</th>
                        <th>Gifts</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboard.topCharities.map((c) => (
                        <tr key={c.id}>
                          <td>{c.name}</td>
                          <td>{c.donationCount}</td>
                          <td>{formatRWF(c.totalAmount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>

          <section style={{ marginBottom: "2.5rem" }}>
            <div className="role-tabs" role="tablist">
              {[
                { id: "donations", label: `Donations (${donations.length})` },
                { id: "donors", label: `Donors (${users.donors.length})` },
                { id: "charities", label: `Charities (${users.charities.length})` },
                { id: "admins", label: `Admins (${users.admins.length})` },
                { id: "messages", label: `Messages (${messages.length})` },
                { id: "reports", label: "Report Generator" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={activeTab === tab.id ? "active" : ""}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === "donations" && (
              <div className="table-wrap">
                {donations.length === 0 ? (
                  <p className="empty-state">No donations found.</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Donor</th>
                        <th>Charity</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Frequency</th>
                        <th>Status</th>
                        <th>Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {donations.map((d) => (
                        <tr key={d.id}>
                          <td>{d.donationDate}</td>
                          <td>{d.donorName}</td>
                          <td>{d.charityName}</td>
                          <td>{d.charityCategory}</td>
                          <td>{formatRWF(d.amount)}</td>
                          <td>{d.frequency}</td>
                          <td>
                            <span className={`badge ${d.status?.toLowerCase() === "completed" ? "completed" : "pending"}`}>
                              {d.status}
                            </span>
                          </td>
                          <td>{d.note || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === "donors" && (
              <div className="table-wrap">
                {users.donors.length === 0 ? (
                  <p className="empty-state">No donors registered.</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Joined Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.donors.map((d) => (
                        <tr key={d.id}>
                          <td>{d.name}</td>
                          <td>{d.email}</td>
                          <td>{d.phone}</td>
                          <td>{d.joinedDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === "charities" && (
              <div className="table-wrap">
                {users.charities.length === 0 ? (
                  <p className="empty-state">No charities registered.</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Reg Number</th>
                        <th>Email</th>
                        <th>Category</th>
                        <th>Joined Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.charities.map((c) => (
                        <tr key={c.id}>
                          <td>{c.name}</td>
                          <td>{c.regNumber}</td>
                          <td>{c.email}</td>
                          <td>{c.category}</td>
                          <td>{c.joinedDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === "admins" && (
              <div className="dash-grid">
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role Title</th>
                        <th>Joined Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.admins.map((a) => (
                        <tr key={a.id}>
                          <td>{a.name}</td>
                          <td>{a.email}</td>
                          <td>{a.roleTitle}</td>
                          <td>{a.joinedDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <form className="app-form" onSubmit={handleCreateAdmin}>
                  <h3>Add New Admin</h3>
                  <div className="form-row">
                    <label>Full Name</label>
                    <input
                      type="text"
                      required
                      value={newAdmin.name}
                      onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                    />
                  </div>
                  <div className="form-row">
                    <label>Email Address</label>
                    <input
                      type="email"
                      required
                      value={newAdmin.email}
                      onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                    />
                  </div>
                  <div className="form-row">
                    <label>Password</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newAdmin.password}
                      onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                    />
                  </div>
                  <div className="form-row">
                    <label>Role Title</label>
                    <input
                      type="text"
                      value={newAdmin.roleTitle}
                      onChange={(e) => setNewAdmin({ ...newAdmin, roleTitle: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="submit-btn">Create Admin</button>
                </form>
              </div>
            )}

            {activeTab === "messages" && (
              <div className="table-wrap">
                {messages.length === 0 ? (
                  <p className="empty-state">No contact messages received.</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Created At</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Subject</th>
                        <th>Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {messages.map((m) => (
                        <tr key={m.id}>
                          <td>{m.createdAt ? String(m.createdAt).slice(0, 16).replace("T", " ") : "—"}</td>
                          <td>{m.name}</td>
                          <td>{m.email}</td>
                          <td>{m.subject}</td>
                          <td>{m.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === "reports" && (
              <div>
                <form className="app-form" onSubmit={handleGenerateReport} style={{ marginBottom: "1.5rem" }}>
                  <h3>Generate Filtered Report</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
                    <div className="form-row">
                      <label>Start Date</label>
                      <input
                        type="date"
                        value={reportFilters.startDate}
                        onChange={(e) => setReportFilters({ ...reportFilters, startDate: e.target.value })}
                      />
                    </div>
                    <div className="form-row">
                      <label>End Date</label>
                      <input
                        type="date"
                        value={reportFilters.endDate}
                        onChange={(e) => setReportFilters({ ...reportFilters, endDate: e.target.value })}
                      />
                    </div>
                    <div className="form-row">
                      <label>Status</label>
                      <select
                        value={reportFilters.status}
                        onChange={(e) => setReportFilters({ ...reportFilters, status: e.target.value })}
                      >
                        <option value="">All</option>
                        <option value="PENDING">PENDING</option>
                        <option value="COMPLETED">COMPLETED</option>
                      </select>
                    </div>
                    <div className="form-row">
                      <label>Category</label>
                      <input
                        type="text"
                        placeholder="e.g. Education"
                        value={reportFilters.category}
                        onChange={(e) => setReportFilters({ ...reportFilters, category: e.target.value })}
                      />
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                    <button type="submit" className="submit-btn" disabled={reportLoading}>
                      {reportLoading ? "Generating..." : "Generate Report"}
                    </button>
                    {report && (
                      <button type="button" className="cause-tab" onClick={() => window.print()}>
                        Print Report
                      </button>
                    )}
                  </div>
                </form>

                {report && (
                  <div className="table-wrap" style={{ padding: "1.2rem" }}>
                    <p style={{ marginBottom: "1rem" }}>
                      <strong>Report Summary:</strong> {report.totalCount} donations | Total:{" "}
                      <strong>{formatRWF(report.totalAmountRwf)}</strong> | Completed:{" "}
                      <strong>{formatRWF(report.completedAmountRwf)}</strong> | Pending:{" "}
                      <strong>{formatRWF(report.pendingAmountRwf)}</strong>
                    </p>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Donor</th>
                          <th>Charity</th>
                          <th>Category</th>
                          <th>Amount</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {report.donations.map((d) => (
                          <tr key={d.id}>
                            <td>{d.donationDate}</td>
                            <td>{d.donorName}</td>
                            <td>{d.charityName}</td>
                            <td>{d.charityCategory}</td>
                            <td>{formatRWF(d.amount)}</td>
                            <td>
                              <span className={`badge ${d.status?.toLowerCase() === "completed" ? "completed" : "pending"}`}>
                                {d.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
