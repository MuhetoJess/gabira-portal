import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ text: "", type: "" });

    try {
      await login("admin", email, password);
      setMsg({ text: "Admin login successful. Redirecting to Admin Dashboard...", type: "success" });
      setTimeout(() => {
        navigate("/admin-dashboard");
      }, 600);
    } catch (err) {
      setMsg({ text: err.message, type: "error" });
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="auth-wrap">
        <h2 className="section-title">Admin Portal</h2>

        <section className="auth-panel active">
          <form className="app-form" onSubmit={handleSubmit}>
            <h2>Administrator Login</h2>
            <p className="form-sub">
              Default admin: <code>admin@gabiragiving.rw</code> / <code>Admin123</code>
            </p>

            <div className="form-row">
              <label htmlFor="admin-email">Admin Email Address</label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-row">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Signing in..." : "Log In as Admin"}
            </button>
            {msg.text && <div className={`form-msg show ${msg.type}`}>{msg.text}</div>}
          </form>
        </section>

        <p className="auth-switch">
          Looking for donor or charity login? <Link to="/login">Go to standard login</Link>.
        </p>
      </div>
    </main>
  );
}
