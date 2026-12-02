
import Joi from "joi";
import BaseDto from "../../../common/dto/base.dto.js";

class AcceptInvitationDto extends BaseDto {
  static schema = Joi.object({
    token: Joi.string()
      .required(),

    name: Joi.string()
      .trim()
      .min(2)
      .max(35)
      .required(),

    password: Joi.string()
      .min(8)
      .max(128)
      .required(),
  });
}

export default AcceptInvitationDto;
