
import { apiRequest } from "../../lib/api-client";

// Admin creates an invitation
export const createInvitation = (data) =>
  apiRequest("/invitations/create", {
    method: "POST",
    body: data,
  });

// Invited user accepts invitation
export const acceptInvitation = (data) =>
  apiRequest("/invitations/accept", {
    method: "POST",
    body: data,
  });
