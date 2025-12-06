import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import * as booksAPI from "../api/books";
import "./PageStyles.css";

function Bookshop() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    booksAPI.getAllBooks().then(data => setBooks(data));
  }, []);

  function handleSelect(book) {
    console.log("Selected book:", book);
    // Add navigation later
  }

  return (
    <div className="page-container">
      <h1>Bookshop</h1>

      <div className="grid">
        {books.map(book => (
          <BookCard key={book.id} book={book} onSelect={handleSelect} />
        ))}
      </div>
    </div>
  );
}

export default Bookshop;
