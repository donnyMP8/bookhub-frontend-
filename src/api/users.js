import client from "./client";

// Get all users
export async function getAllUsers() {
  const res = await client.get("/users/");  // Added function
  return res.data;
}

// Get user by ID
export async function getUser(id) {
  const res = await client.get(`/users/${id}`);  // Removed /api
  return res.data;
}

// Create a new user
export async function createUser(userData) {
  const res = await client.post("/users/", userData);  // Removed /api
  return res.data;
}

// Update user info (NOT in your backend - removed this function)
// Your backend doesn't have PUT /users/{id}, so this won't work