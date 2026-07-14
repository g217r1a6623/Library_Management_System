import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ViewBooksPage() {
  const nav = useNavigate();

  const [books,setBooks]=useState([]);
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
       
            const response =await axios.get("http://localhost:8082/books");
            const data=response.data;
            console.log(data);
      setBooks(data);
    } catch {
      alert("Failed to fetch books");
    }
  };

  return (
    <div className="page-card">
      <div className="page-actions">
        <h2 className="page-title">Book Inventory</h2>
        <button className="button secondary small" onClick={() => nav("/books")}>Back</button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Book ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Status</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr key={b.bookId}>
                <td className="center nowrap">{b.bookId}</td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.category}</td>
                <td>{b.status}</td>
                <td className="center">
                  <span className={b.availability ? "badge badge-yes" : "badge badge-no"}>
                    {b.availability ? "Available" : "Unavailable"}
                  </span>
                </td>
                <td className="center">
                  <button className="button primary small" onClick={() => nav(`/update-book/${b.bookId}`)}>
                    Update
                  </button>
                  <button className="button secondary small" onClick={() => nav(`/update-availability/${b.bookId}`)}>
                    Availability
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

export default ViewBooksPage;
