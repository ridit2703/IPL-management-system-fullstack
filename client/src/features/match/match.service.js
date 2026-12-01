
import { apiRequest } from "../../lib/api-client";

// Get all matches
export const getAllMatches = () => {
  return apiRequest("/matches");
};

// Get match by ID
export const getMatchById = (id) => {
  return apiRequest(`/matches/${id}`);
};

// Create match
export const createMatch = (matchData) => {
  return apiRequest("/matches/create", {
    method: "POST",
    body: matchData,
  });
};

// Update match
export const updateMatch = (id, matchData) => {
  return apiRequest(`/matches/${id}`, {
    method: "PATCH",
    body: matchData,
  });
};

// Delete match
export const deleteMatch = (id) => {
  return apiRequest(`/matches/${id}`, {
    method: "DELETE",
  });
};
