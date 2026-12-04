import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchCharityDonations, formatRWF, updateDonationStatus } from "../services/dataService";

export default function CharityDashboard() {
  const { session } = useAuth();
  const [donations, setDonations] = useState([]);
  const [msg, setMsg] = useState({ text: "", type: "" });

  const refreshDonations = async () => {
    try {
      const data = await fetchCharityDonations(session.id);
      setDonations(data);
    } catch (err) {
      setMsg({ text: err.message || "Failed to load received donations.", type: "error" });
    }
  };

  useEffect(() => {
    refreshDonations();
  }, [session.id]);

  const handleMarkCompleted = async (id) => {
    setMsg({ text: "", type: "" });
    try {
      await updateDonationStatus(id, "COMPLETED");
      setMsg({ text: "Donation marked as COMPLETED.", type: "success" });
      await refreshDonations();
    } catch (err) {
      setMsg({ text: err.message || "Failed to update status.", type: "error" });
    }
  };

  const total = donations.reduce((sum, d) => sum + Number(d.amount), 0);
  const donorCount = new Set(donations.map((d) => d.donorId)).size;
  const pendingCount = donations.filter((d) => d.status?.toLowerCase() === "pending").length;

  const byDonor = {};
  donations.forEach((d) => {
    if (!byDonor[d.donorId]) byDonor[d.donorId] = { name: d.donorName, total: 0, count: 0 };
    byDonor[d.donorId].total += Number(d.amount);
    byDonor[d.donorId].count += 1;
  });
  const topDonors = Object.values(byDonor).sort((a, b) => b.total - a.total);

  return (
    <main>
      <div className="dash-header">
        <div>
          <h2>Welcome back, <span>{session?.name}</span></h2>
          <p>Here's a summary of donations received through Gabira.</p>
        </div>
      </div>

      {msg.text && (
        <div className={`form-msg show ${msg.type}`} style={{ marginBottom: "1.2rem" }}>
          {msg.text}
        </div>
      )}

      <section className="stats-grid" aria-label="Charity summary">
        <div className="stat-card">
          <div className="stat-value">{formatRWF(total)}</div>
          <div className="stat-label">Total Received</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{donorCount}</div>
          <div className="stat-label">Unique Donors</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">Pending Pledges</div>
        </div>
      </section>

      <div className="dash-grid">
        <div>
          <h2 className="section-title">Donations Received</h2>
          <div className="table-wrap">
            {donations.length === 0 ? (
              <p className="empty-state">No donations recorded yet.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Donor</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Note</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody id="charityDonationsBody">
                  {donations.map((d) => (
                    <tr key={d.id}>
                      <td>{d.donationDate}</td>
                      <td>{d.donorName}</td>
                      <td>{formatRWF(d.amount)}</td>
                      <td>
                        <span className={`badge ${d.status?.toLowerCase() === "completed" ? "completed" : "pending"}`}>
                          {d.status}
                        </span>
                      </td>
                      <td>{d.note || "—"}</td>
                      <td>
                        {d.status?.toUpperCase() === "PENDING" ? (
                          <button
                            type="button"
                            className="cause-tab"
                            onClick={() => handleMarkCompleted(d.id)}
                          >
                            Mark Completed
                          </button>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div>
          <h2 className="section-title">Top Donors</h2>
          <div className="table-wrap">
            <ul id="charityDonorList" style={{ padding: "1.2rem 1.4rem" }}>
              {topDonors.length === 0 ? (
                <li className="empty-state">No donors yet.</li>
              ) : (
                topDonors.map((d, index) => (
                  <li key={index}>
                    <strong>{d.name}</strong> &mdash; {formatRWF(d.total)} across {d.count} gift{d.count > 1 ? "s" : ""}
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
