import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "./AuthContext";

export default function LoginPage() {
  const nav = useNavigate();
  const { user, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      nav("/");
    }
  }, [user, nav]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const resp = await axios.post("http://localhost:8082/api/auth/login", {
        email,
        password,
      });

      const payload = resp.data;
      if (payload.success) {
        login({
          userId: payload.userId,
          name: payload.name,
          email,
          role: payload.role,
          token: payload.token,
        });
        nav("/");
      } else {
        setError(payload.message || "Invalid credentials");
      }
    } catch (err) {
      const message = err?.response?.data?.message || "Invalid credentials";
      setError(message);
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={handleSubmit} className="auth-card">
        <div className="auth-header">
          <span className="eyebrow">Welcome back</span>
          <h2>Login to your library</h2>
          <p className="auth-subtitle">Secure access to your library dashboard with instant workflow control.</p>
        </div>

        {error && <div className="alert error">{error}</div>}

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
            required
          />
        </div>

        <button type="submit" className="button primary block">Sign in</button>

        <div className="form-footnote">
          New user? <Link to="/register" className="link-muted">Create an account</Link>
        </div>
      </form>
    </div>
  );
}
