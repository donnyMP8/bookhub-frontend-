import client from "./client";

// Get all books
export async function getAllBooks() {
  const res = await client.get("/api/books/");
  return res.data;
}

// Get single book by ID
export async function getBookById(id) {
  const res = await client.get(`/api/books/${id}`);
  return res.data;
}

// Search books (title, author, price range)
export async function searchBooks(query) {
  const res = await client.get(`/api/books/search`, {
    params: { q: query },
  });
  return res.data;
}

// Add a new book
export async function addBook(bookData) {
  const res = await client.post("/api/books/", bookData);
  return res.data;
}
