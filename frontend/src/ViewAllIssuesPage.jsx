import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ViewAllIssuesPage() {
  const nav = useNavigate();
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8082/issueReturn/issued")
      .then((res) => setIssues(res.data))
      .catch((err) => console.error("Error fetching issues:", err));
  }, []);

  return (
    <div className="page-card">
      <div className="page-actions">
        <h2 className="page-title">All Issued Books</h2>
        <button className="button danger small" onClick={() => nav("/issue-return")}>Back</button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Issue ID</th>
              <th>Book ID</th>
              <th>Member ID</th>
              <th>Availability</th>
              <th>Issue Date</th>
              <th>Return Date</th>
            </tr>
          </thead>
          <tbody>
            {issues.length > 0 ? (
              issues.map((issue, idx) => (
                <tr key={idx}>
                  <td className="center nowrap">{issue.issueId}</td>
                  <td className="center nowrap">{issue.bookId}</td>
                  <td className="center nowrap">{issue.memberId}</td>
                  <td className="center">
                    <span className={issue.availability ? "badge badge-yes" : "badge badge-no"}>
                      {issue.availability ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="center nowrap">{issue.issueDate}</td>
                  <td className="center nowrap">{issue.returnDate || "Not Returned"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="center">No issues found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewAllIssuesPage;
