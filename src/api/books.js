
import client from "./client";

export async function getAllBooks() {
  const res = await client.get("/books");
  return res.data;
}

export async function getBookById(id) {
  const res = await client.get(`/books/${id}`);
  return res.data;
}

export async function searchBooks(query) {
  const res = await client.get(`/books/search`, {
    params: { q: query }
  });
  return res.data;
}

export async function addBook(bookData) {
  const res = await client.post("/books", bookData);
  return res.data;
}
