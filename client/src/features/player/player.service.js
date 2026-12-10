

// import { apiRequest } from "../../lib/api-client";

// // Get all players
// export function getAllPlayers() {
//   return apiRequest("/players");
// }

// // Get player by ID
// export function getPlayerById(id) {
//   return apiRequest(`/players/${id}`);
// }

// // Create player
// export function createPlayer(playerData) {
//   return apiRequest("/players/create", {
//     method: "POST",
//     body: JSON.stringify(playerData),
//   });
// }

// // Update player
// export function updatePlayer(id, playerData) {
//   return apiRequest(`/players/${id}`, {
//     method: "PATCH",
//     body: JSON.stringify(playerData),
//   });
// }

// // Delete player
// export function deletePlayer(id) {
//   return apiRequest(`/players/${id}`, {
//     method: "DELETE",
//   });
// }



import { apiRequest } from "../../lib/api-client.js";

// Get all players
export function getAllPlayers() {
  return apiRequest("/players");
}

// Get player by ID
export function getPlayerById(id) {
  return apiRequest(`/players/${id}`);
}

// Create player
export function createPlayer(playerData) {
  return apiRequest("/players/create", {
    method: "POST",
    body: playerData,
  });
}

// Update player
export function updatePlayer(id, playerData) {
  return apiRequest(`/players/${id}`, {
    method: "PATCH",
    body: playerData,
  });
}

// Delete player
export function deletePlayer(id) {
  return apiRequest(`/players/${id}`, {
    method: "DELETE",
  });
}
