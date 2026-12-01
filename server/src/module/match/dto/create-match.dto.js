
import Joi from "joi";
import BaseDto from "../../../common/dto/base.dto.js";

class CreateMatchDto extends BaseDto {
  static schema = Joi.object({
    team1: Joi.string().hex().length(24).required(),

    team2: Joi.string()
      .hex()
      .length(24)
      .required()
      .invalid(Joi.ref("team1"))
      .messages({
        "any.invalid": "A team cannot play against itself",
      }),

    matchDate: Joi.date().iso().required(),

    venue: Joi.string().trim().min(2).max(100).required(),

    status: Joi.string()
      .valid("scheduled", "live", "completed", "abandoned")
      .default("scheduled"),

    tossWinner: Joi.string().hex().length(24).allow(null).default(null),

    tossDecision: Joi.string()
      .valid("bat", "bowl")
      .allow(null)
      .default(null),

    team1Score: Joi.object({
      runs: Joi.number().integer().min(0).default(0),
      wickets: Joi.number().integer().min(0).max(10).default(0),
      overs: Joi.number().min(0).default(0),
    }).default({}),

    team2Score: Joi.object({
      runs: Joi.number().integer().min(0).default(0),
      wickets: Joi.number().integer().min(0).max(10).default(0),
      overs: Joi.number().min(0).default(0),
    }).default({}),

    winner: Joi.string().hex().length(24).allow(null).default(null),

    resultSummary: Joi.string().trim().max(200).allow("").default(""),
  }).custom((value, helpers) => {
    const playingTeams = [value.team1, value.team2];

    if (value.tossWinner && !playingTeams.includes(value.tossWinner)) {
      return helpers.error("any.invalid", {
        message: "Toss winner must be one of the playing teams",
      });
    }

    if (value.winner && !playingTeams.includes(value.winner)) {
      return helpers.error("any.invalid", {
        message: "Winner must be one of the playing teams",
      });
    }

    return value;
  });
}

export default CreateMatchDto;
