import client from "./client";

// Get user by ID
export async function getUser(id) {
  const res = await client.get(`/api/users/${id}`);
  return res.data;
}

// Create a new user
export async function createUser(userData) {
  const res = await client.post("/api/users/", userData);
  return res.data;
}

// Update user info
export async function updateUser(id, updates) {
  const res = await client.put(`/api/users/${id}`, updates);
  return res.data;
}
