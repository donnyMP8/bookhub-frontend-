import { useEffect, useState } from "react";
import borrowsAPI from "../api/borrows";
import "./PageStyles.css";

function BorrowHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    borrowsAPI.getHistory().then(data => setHistory(data));
  }, []);

  return (
    <div className="page-container">
      <h1>Your Borrow History</h1>

      <ul className="history-list">
        {history.map(entry => (
          <li key={entry.id}>
            {entry.book_title} — borrowed on {entry.borrowed_at}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BorrowHistory;
