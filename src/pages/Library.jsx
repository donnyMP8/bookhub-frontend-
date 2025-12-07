import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import * as booksAPI from "../api/books";
import "./PageStyles.css";

function Library() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    booksAPI.getAllBooks().then(data => setBooks(data));
  }, []);

  return (
    <div className="page-container">
      <h1>Library Collection</h1>

      <div className="grid">
        {books.map(book => (
          <BookCard key={book.id} book={book} onSelect={() => {}} />
        ))}
      </div>
    </div>
  );
}

export default Library;
