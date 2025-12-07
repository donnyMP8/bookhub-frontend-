import client from "./client";

// Get recommendations for a user
export async function getRecommendations(userId) {
  const res = await client.get(`/recommendations/${userId}`);
  return res.data;
}