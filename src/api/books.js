import client from "./client";

// Get all books
export async function getAllBooks() {
  const res = await client.get("/books/");  // Removed /api
  return res.data;
}

// Get single book by ID
export async function getBookById(id) {
  const res = await client.get(`/books/${id}`);  // Removed /api
  return res.data;
}

// Search books (title, author, price range)
export async function searchBooks(query) {
  const res = await client.get(`/books/search/`, {  // Removed /api, added trailing slash
    params: { q: query },
  });
  return res.data;
}

// Add a new book
export async function addBook(bookData) {
  const res = await client.post("/books/", bookData);  // Removed /api
  return res.data;
}