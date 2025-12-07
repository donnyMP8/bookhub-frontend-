import client from "./client";

// Get all borrows
export async function getAllBorrows() {
  const res = await client.get("/borrows/");
  return res.data;
}

// Borrow a book
export async function borrowBook(data) {
  const res = await client.post("/borrows/", data);  // Removed /api
  return res.data;
}

// Return a borrowed book
export async function returnBook(borrowId) {
  const res = await client.put(`/borrows/${borrowId}/return`);  // Changed to PUT, removed /api
  return res.data;
}

// Note: Your backend doesn't have /borrows/history/{userId}
// You'll need to filter on the frontend or add this endpoint to backend