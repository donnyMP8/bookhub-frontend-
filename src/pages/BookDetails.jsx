import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import * as booksAPI from "../api/books";
import "./PageStyles.css";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    booksAPI.getBookById(id).then(data => setBook(data));
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <div className="page-container">
      <h1>{book.title}</h1>

      <img src={book.cover_url} alt={book.title} className="details-cover" />

      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Description:</strong> {book.description}</p>
    </div>
  );
}

export default BookDetails;
