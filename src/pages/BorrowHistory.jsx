import { useEffect, useState } from "react";
import * as borrowsAPI from "../api/borrows";
import "./PageStyles.css";

function BorrowHistory() {
  const [history, setHistory] = useState([]);

  // Temporary: using userId = 1 until auth is built
  const userId = 1;

  useEffect(() => {
    
    borrowsAPI.getAllBorrows().then(data => {
      // Filter borrows for this user
      const userBorrows = data.filter(borrow => borrow.user_id === userId);
      setHistory(userBorrows);
    });
  }, []);

  return (
    <div className="page-container">
      <h1>Your Borrow History</h1>

      <ul className="history-list">
        {history.map(entry => (
          <li key={entry.id}>
            Book ID: {entry.book_id} — Borrowed on {new Date(entry.borrowed_at).toLocaleDateString()}
            {entry.returned ? " (Returned ✅)" : " (Active 📖)"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BorrowHistory;