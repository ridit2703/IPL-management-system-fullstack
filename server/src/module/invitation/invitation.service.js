
import crypto from "crypto";
import mongoose from "mongoose";

import Invitation from "./invitation.model.js";
import User from "../auth/auth.model.js";
import Team from "../team/team.model.js";

import ApiError from "../../common/utils/api-error.js";

const INVITATION_EXPIRY_HOURS = 24;

// Generate a secure invitation token.
const generateInvitationToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

// Hash the invitation token before storing it.
const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

// Create invitation
export const createInvitation = async (data, adminId) => {
  const email = data.email.toLowerCase().trim();

  // Check whether the email is already registered.
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw ApiError.conflict("This email is already registered.");
  }

  // Check whether a pending invitation already exists.
  const existingInvitation = await Invitation.findOne({
    email,
    status: "pending",
    expiresAt: { $gt: new Date() },
  });

  if (existingInvitation) {
    throw ApiError.conflict(
      "A pending invitation already exists for this email."
    );
  }

  // Validate team.
  if (["owner", "player"].includes(data.role)) {
    if (!data.team) {
      throw ApiError.badRequest("Team is required.");
    }

    const teamExists = await Team.findById(data.team);

    if (!teamExists) {
      throw ApiError.notFound("Team not found.");
    }
  }

  // Generate token.
  const token = generateInvitationToken();
  const tokenHash = hashToken(token);

  // Set expiry.
  const expiresAt = new Date(
    Date.now() + INVITATION_EXPIRY_HOURS * 60 * 60 * 1000
  );

  const invitation = await Invitation.create({
    email,
    role: data.role,
    team: data.team || null,
    tokenHash,
    expiresAt,
    invitedBy: adminId,
  });

  // Return raw token only to the controller.
  return {
    invitation,
    token,
  };
};

// Accept invitation.
export const acceptInvitation = async (data) => {
  const { token, name, password } = data;

  const tokenHash = hashToken(token);

  // Find invitation using hashed token.
  const invitation = await Invitation.findOne({
    tokenHash,
    status: "pending",
    expiresAt: { $gt: new Date() },
  }).select("+tokenHash");

  if (!invitation) {
    throw ApiError.badRequest(
      "Invalid, expired, or already used invitation."
    );
  }

  // Check whether email is already registered.
  const existingUser = await User.findOne({
    email: invitation.email,
  });

  if (existingUser) {
    throw ApiError.conflict(
      "An account already exists with this email."
    );
  }

  // Validate team again.
  if (["owner", "player"].includes(invitation.role)) {
    const teamExists = await Team.findById(invitation.team);

    if (!teamExists) {
      throw ApiError.badRequest(
        "The assigned team no longer exists."
      );
    }
  }

  // Prevent duplicate owner assignments.
  if (invitation.role === "owner") {
    const existingOwner = await User.findOne({
      role: "owner",
      team: invitation.team,
    });

    if (existingOwner) {
      throw ApiError.conflict(
        "This team already has an owner."
      );
    }
  }

  // Create account.
  // Password hashing is already handled by auth.model.js.
  const user = await User.create({
    name,
    email: invitation.email,
    password,
    role: invitation.role,
    team: invitation.team,
  });

  // Mark invitation as accepted.
  invitation.status = "accepted";
  invitation.acceptedAt = new Date();
  //invitation.tokenHash = undefined;

  await invitation.save();

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    team: user.team,
  };
};
