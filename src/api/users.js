import client from "./client";

export async function getUser(id) {
  const res = await client.get(`/users/${id}`);
  return res.data;
}

export async function createUser(userData) {
  const res = await client.post("/users", userData);
  return res.data;
}

export async function updateUser(id, updates) {
  const res = await client.put(`/users/${id}`, updates);
  return res.data;
}
