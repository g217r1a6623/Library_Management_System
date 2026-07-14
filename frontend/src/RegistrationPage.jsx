import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function RegistrationPage() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const resp = await axios.post(
        "http://localhost:8082/api/auth/register",
        { name, email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (resp.status === 201) {
        setSuccess("Registration successful. Redirecting to login...");
        setTimeout(() => nav("/login"), 1200);
      }
    } catch (err) {
      const message = err?.response?.data?.message || "Registration failed.";
      setError(message);
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit} className="auth-card">
        <div className="auth-header">
          <span className="eyebrow">Create account</span>
          <h2>Register for your library</h2>
          <p className="auth-subtitle">Start using your library workflow with secure profile access.</p>
        </div>

        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-input"
            minLength={6}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Confirm password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <button type="submit" className="button primary block">Register</button>

        <div className="form-footnote">
          Already have an account? <Link to="/login" className="link-muted">Login</Link>
        </div>
      </form>
    </div>
  );
}
