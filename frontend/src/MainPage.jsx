import React from "react";
import { useNavigate } from "react-router-dom";

export default function MainPage() {
  const navigate = useNavigate();

  return (
    <div className="page home-page">
      <section className="hero-card">
        <div className="hero-copy">
          <span className="eyebrow">Dashboard</span>
          <h1>Library management made elegant</h1>
          <p>Fast, polished workflows for books, members, issue/return operations, and reports.</p>
        </div>
        <div className="hero-actions">
          <button className="button primary" onClick={() => navigate("/books")}>Manage books</button>
          <button className="button secondary" onClick={() => navigate("/members")}>Manage members</button>
        </div>
      </section>

      <div className="dashboard-grid">
        <article className="dashboard-tile">
          <div>
            <h3>Book catalog</h3>
            <p>Browse records, update availability, and keep your catalog accurate.</p>
          </div>
          <button className="button outline" onClick={() => navigate("/view-books")}>
            View books
          </button>
        </article>

        <article className="dashboard-tile">
          <div>
            <h3>Members</h3>
            <p>Quickly register, update, and review member details in one place.</p>
          </div>
          <button className="button outline" onClick={() => navigate("/view-members")}>
            View members
          </button>
        </article>

        <article className="dashboard-tile">
          <div>
            <h3>Issue & return</h3>
            <p>Process lending and returns with the fastest possible flow.</p>
          </div>
          <button className="button outline" onClick={() => navigate("/issue-return")}>
            Start issue flow
          </button>
        </article>

        <article className="dashboard-tile">
          <div>
            <h3>Reports</h3>
            <p>See overdue items, category counts, and active member insights instantly.</p>
          </div>
          <button className="button outline" onClick={() => navigate("/reports")}>
            Generate reports
          </button>
        </article>
      </div>
    </div>
  );
}
