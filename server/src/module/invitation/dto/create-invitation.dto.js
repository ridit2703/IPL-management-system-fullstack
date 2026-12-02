
import Joi from "joi";
import BaseDto from "../../../common/dto/base.dto.js";

class CreateInvitationDto extends BaseDto {
  static schema = Joi.object({
    email: Joi.string()
      .email()
      .trim()
      .lowercase()
      .required(),

    role: Joi.string()
      .valid("admin", "owner", "player")
      .required(),

    team: Joi.string()
      .hex()
      .length(24)
      .allow(null)
      .optional(),
  }).custom((value, helpers) => {
    if (
      ["owner", "player"].includes(value.role) &&
      !value.team
    ) {
      return helpers.error("any.custom", {
        message: "A team is required for owner and player invitations.",
      });
    }

    if (value.role === "admin" && value.team) {
      return helpers.error("any.custom", {
        message: "Admin invitations must not have a team.",
      });
    }

    return value;
  });
}

export default CreateInvitationDto;
