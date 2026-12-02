
import {
  createInvitation,
  acceptInvitation,
} from "./invitation.service.js";

import ApiResponse from "../../common/utils/api-response.js";

export const createInvitationController = async (req, res, next) => {
  try {
    const { invitation, token } = await createInvitation(
      req.body,
      req.user.id
    );

    // Temporary development link.
    // In production, send this link through your email provider.
    const invitationUrl =
      `${process.env.CLIENT_URL}/accept-invitation?token=${token}`;

    const responseData = {
      id: invitation._id,
      email: invitation.email,
      role: invitation.role,
      team: invitation.team,
      expiresAt: invitation.expiresAt,
    };

    if (process.env.NODE_ENV !== "production") {
      responseData.invitationUrl = invitationUrl;
    }

    return ApiResponse.created(
      res,
      "Invitation created successfully.",
      responseData
    );
  } catch (error) {
    next(error);
  }
};

export const acceptInvitationController = async (req, res, next) => {
  try {
    const user = await acceptInvitation(req.body);

    return ApiResponse.created(
      res,
      "Invitation accepted. Your account has been created.",
      user
    );
  } catch (error) {
    next(error);
  }
};
