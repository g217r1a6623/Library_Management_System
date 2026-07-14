import React from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div>
      <header className="app-header">
        <div className="brand">
          <div className="brand-logo">📚</div>
          <div>
            <div className="brand-title">MedPlus Library</div>
            <div className="brand-subtitle">Smart library workflow for your team</div>
          </div>
        </div>

        <div className="header-actions">
          <nav className="top-nav">
            <Link to="/" className="nav-link">Dashboard</Link>
            <Link to="/books" className="nav-link">Books</Link>
            <Link to="/members" className="nav-link">Members</Link>
            <Link to="/reports" className="nav-link">Reports</Link>
          </nav>

          <div className="user-chip">
            <span>👤</span>
            <span>{user?.name || user?.email}</span>
            {user?.role ? <span className="role-chip">{user.role.toUpperCase()}</span> : null}
          </div>

          <button onClick={logout} className="button outline logout-button">
            Logout
          </button>
        </div>
      </header>
      <main className="content-area">
        <Outlet />
      </main>
    </div>
  );
}
