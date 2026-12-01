
import Joi from "joi";
import BaseDto from "../../../common/dto/base.dto.js";

class UpdateMatchDto extends BaseDto {
  static schema = Joi.object({
    team1: Joi.string().hex().length(24),

    team2: Joi.string().hex().length(24),

    matchDate: Joi.date().iso(),

    venue: Joi.string().trim().min(2).max(100),

    status: Joi.string().valid(
      "scheduled",
      "live",
      "completed",
      "abandoned"
    ),

    tossWinner: Joi.string().hex().length(24).allow(null),

    tossDecision: Joi.string()
      .valid("bat", "bowl")
      .allow(null),

    team1Score: Joi.object({
      runs: Joi.number().integer().min(0),
      wickets: Joi.number().integer().min(0).max(10),
      overs: Joi.number().min(0),
    }),

    team2Score: Joi.object({
      runs: Joi.number().integer().min(0),
      wickets: Joi.number().integer().min(0).max(10),
      overs: Joi.number().min(0),
    }),

    winner: Joi.string().hex().length(24).allow(null),

    resultSummary: Joi.string().trim().max(200).allow(""),
  })
    .min(1)
    .custom((value, helpers) => {
      if (
        value.team1 &&
        value.team2 &&
        value.team1 === value.team2
      ) {
        return helpers.error("any.invalid");
      }

      return value;
    });
}

export default UpdateMatchDto;
