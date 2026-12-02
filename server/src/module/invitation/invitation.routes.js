
import { Router } from "express";

import {
  createInvitationController,
  acceptInvitationController,
} from "./invitation.controller.js";

import {
  authenticate,
  authorize,
} from "../auth/auth.middleware.js";

import validate from "../../common/middleware/validate.middleware.js";

import CreateInvitationDto from "./dto/create-invitation.dto.js";
import AcceptInvitationDto from "./dto/accept-invitation.dto.js";

const router = Router();

// Admin-only invitation creation.
router.post(
  "/create",
  authenticate,
  authorize("admin"),
  validate(CreateInvitationDto),
  createInvitationController
);

// Public route: invited users do not have JWT tokens yet.
router.post(
  "/accept",
  validate(AcceptInvitationDto),
  acceptInvitationController
);

export default router;
