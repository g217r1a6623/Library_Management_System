import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ViewMembersPage() {
  const nav = useNavigate();

const [members,setMembers]=useState([]);
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
       
            const response =await axios.get("http://localhost:8082/members");
            const data=response.data;
            // console.log(data);
      setMembers(data);
    } catch {
      alert("Failed to fetch Members");
    }
  };



  return (
    <div className="page-card">
      <div className="page-actions">
        <h2 className="page-title">Library Members</h2>
        <button className="button secondary small" onClick={() => nav("/members")}>Back</button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Member ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Gender</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.memberId}>
                <td className="center nowrap">{m.memberId}</td>
                <td>{m.name}</td>
                <td>{m.email}</td>
                <td>{m.mobile}</td>
                <td className="center">{m.gender}</td>
                <td>{m.address}</td>
                <td className="center">
                  <button
                    className="button primary small"
                    onClick={() => nav(`/update-member/${m.memberId}`, { state: m })}
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


const thStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "center",
  fontWeight: "bold",
};
const tdStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "center",
};
const btnStyle = {
  backgroundColor: "#3498db",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default ViewMembersPage;
