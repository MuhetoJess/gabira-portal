import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  createDonation,
  deleteDonation,
  fetchCharities,
  fetchDonorDonations,
  formatRWF,
  updateDonation
} from "../services/dataService";

export default function DonorDashboard() {
  const { session } = useAuth();
  const [donations, setDonations] = useState([]);
  const [charities, setCharities] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ charityId: "", amount: "", frequency: "ONCE", note: "" });
  const [msg, setMsg] = useState({ text: "", type: "" });

  const refreshDonations = async () => {
    try {
      const data = await fetchDonorDonations(session.id);
      setDonations(data);
    } catch (err) {
      setMsg({ text: err.message || "Failed to load donations.", type: "error" });
    }
  };

  useEffect(() => {
    refreshDonations();
    fetchCharities()
      .then((data) => setCharities(data))
      .catch((err) => setMsg({ text: err.message || "Failed to load charities.", type: "error" }));
  }, [session.id]);

  const total = donations.reduce((sum, d) => sum + Number(d.amount), 0);
  const charitiesSupported = new Set(donations.map((d) => d.charityId)).size;

  const resetForm = () => {
    setEditingId(null);
    setForm({ charityId: "", amount: "", frequency: "ONCE", note: "" });
  };

  const handlePledgeSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: "", type: "" });

    try {
      if (editingId) {
        await updateDonation(editingId, {
          charityId: form.charityId,
          amount: Number(form.amount),
          frequency: form.frequency,
          note: form.note
        });
        setMsg({ text: "Pledge updated successfully.", type: "success" });
      } else {
        await createDonation({
          donorId: session.id,
          charityId: form.charityId,
          amount: Number(form.amount),
          frequency: form.frequency,
          note: form.note
        });
        setMsg({
          text: `Thank you! Your pledge of ${formatRWF(form.amount)} has been recorded.`,
          type: "success"
        });
      }
      resetForm();
      await refreshDonations();
    } catch (err) {
      setMsg({ text: err.message || "Failed to save pledge.", type: "error" });
    }
  };

  const handleEdit = (donation) => {
    setEditingId(donation.id);
    setForm({
      charityId: donation.charityId,
      amount: String(donation.amount),
      frequency: donation.frequency || "ONCE",
      note: donation.note || ""
    });
    setMsg({ text: "", type: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this pledge?")) return;
    setMsg({ text: "", type: "" });
    try {
      await deleteDonation(id);
      if (editingId === id) resetForm();
      setMsg({ text: "Pledge deleted.", type: "success" });
      await refreshDonations();
    } catch (err) {
      setMsg({ text: err.message || "Failed to delete pledge.", type: "error" });
    }
  };

  return (
    <main>
      <div className="dash-header">
        <div>
          <h2>Welcome back, <span>{session?.name}</span></h2>
          <p>Here's a summary of your giving on Gabira.</p>
        </div>
      </div>

      <section className="stats-grid" aria-label="Donor summary">
        <div className="stat-card">
          <div className="stat-value">{formatRWF(total)}</div>
          <div className="stat-label">Total Donated</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{donations.length}</div>
          <div className="stat-label">Donations Made</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{charitiesSupported}</div>
          <div className="stat-label">Charities Supported</div>
        </div>
      </section>

      <div className="dash-grid">
        <div>
          <h2 className="section-title">Your Donation History</h2>
          <div className="table-wrap">
            {donations.length === 0 ? (
              <p className="empty-state">You haven't made any donations yet &mdash; make your first pledge!</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Charity</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Note</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody id="donorDonationsBody">
                  {donations.map((d) => (
                    <tr key={d.id}>
                      <td>{d.donationDate}</td>
                      <td>{d.charityName}</td>
                      <td>{formatRWF(d.amount)}</td>
                      <td>
                        <span className={`badge ${d.status?.toLowerCase() === "completed" ? "completed" : "pending"}`}>
                          {d.status}
                        </span>
                      </td>
                      <td>{d.note || "—"}</td>
                      <td style={{ display: "flex", gap: "0.4rem" }}>
                        {d.status?.toUpperCase() === "PENDING" && (
                          <button type="button" className="cause-tab" onClick={() => handleEdit(d)}>
                            Edit
                          </button>
                        )}
                        <button type="button" className="cause-tab" onClick={() => handleDelete(d.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div>
          <h2 className="section-title">{editingId ? "Edit Pledge" : "Make a New Pledge"}</h2>
          <form className="app-form" onSubmit={handlePledgeSubmit}>
            <div className="form-row">
              <label>Charity</label>
              <select
                required
                value={form.charityId}
                onChange={(e) => setForm({ ...form, charityId: e.target.value })}
              >
                <option value="" disabled>Select a charity</option>
                {charities.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <label>Amount (RWF)</label>
              <input
                type="number"
                required
                min={1000}
                max={10000000}
                step={500}
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
            </div>

            <div className="form-row">
              <label>Frequency</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="frequency"
                    value="ONCE"
                    checked={form.frequency === "ONCE"}
                    onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                  /> One-time
                </label>
                <label>
                  <input
                    type="radio"
                    name="frequency"
                    value="MONTHLY"
                    checked={form.frequency === "MONTHLY"}
                    onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                  /> Monthly
                </label>
              </div>
            </div>

            <div className="form-row">
              <label>Note (optional)</label>
              <textarea
                rows={3}
                maxLength={200}
                placeholder="e.g. For school supplies"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
              />
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button type="submit" className="submit-btn">
                {editingId ? "Save Changes" : "Submit Pledge"}
              </button>
              {editingId && (
                <button type="button" className="cause-tab" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
            {msg.text && <div className={`form-msg show ${msg.type}`}>{msg.text}</div>}
          </form>
        </div>
      </div>
    </main>
  );
}
