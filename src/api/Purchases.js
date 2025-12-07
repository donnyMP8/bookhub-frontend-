import client from "./client";

// Get all purchases
export async function getAllPurchases() {
  const res = await client.get("/purchases/");
  return res.data;
}

// Create a purchase
export async function createPurchase(data) {
  const res = await client.post("/purchases/", data);
  return res.data;
}