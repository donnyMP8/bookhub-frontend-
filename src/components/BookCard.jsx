import "./BookCard.css";

function BookCard({ book, onSelect }) {
  return (
    <div className="book-card" onClick={() => onSelect(book)}>
      <img
        src={book.cover_url || "https://via.placeholder.com/150"}
        alt={book.title}
      />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
    </div>
  );
}

export default BookCard;
