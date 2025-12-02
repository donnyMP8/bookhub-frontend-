import client from "./client";

export async function borrowBook(data) {
  const res = await client.post("/borrows", data);
  return res.data;
}

export async function getBorrowHistory(userId) {
  const res = await client.get(`/borrows/history/${userId}`);
  return res.data;
}

export async function returnBook(borrowId) {
  const res = await client.post(`/borrows/return/${borrowId}`);
  return res.data;
}
