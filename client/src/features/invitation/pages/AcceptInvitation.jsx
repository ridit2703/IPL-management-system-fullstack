
import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { acceptInvitation } from "../invitation.service";
import "./AcceptInvitation.css";

function AcceptInvitation() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [form, setForm] = useState({
    name: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("Invitation token is missing.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      await acceptInvitation({
        token,
        name: form.name.trim(),
        password: form.password,
      });

      setSuccess(true);
    } catch (err) {
      setError(err.message || "Unable to accept invitation.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="accept-invitation-page">
        <div className="accept-invitation-card">
          <h2>Invalid Invitation</h2>
          <p>The invitation link does not contain a valid token.</p>
          <Link to="/login">Go to Login</Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="accept-invitation-page">
        <div className="accept-invitation-card">
          <h2>Account Created!</h2>
          <p>Your invitation has been accepted successfully.</p>
          <p>You can now log in using your email and password.</p>

          <button onClick={() => navigate("/login")}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="accept-invitation-page">
      <div className="accept-invitation-card">
        <h2>Accept Invitation</h2>
        <p>Create your account to join the IPL Management System.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              minLength={2}
              maxLength={35}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              minLength={8}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
            />
          </div>

          {error && <p className="invitation-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Accept Invitation"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AcceptInvitation;
