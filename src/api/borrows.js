import client from "./client";

// Borrow a book
export async function borrowBook(data) {
  const res = await client.post("/api/borrows/", data);
  return res.data;
}

// Get borrow history for a user
export async function getBorrowHistory(userId) {
  const res = await client.get(`/api/borrows/history/${userId}`);
  return res.data;
}

// Return a borrowed book
export async function returnBook(borrowId) {
  const res = await client.post(`/api/borrows/return/${borrowId}`);
  return res.data;
}
