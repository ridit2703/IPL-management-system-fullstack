
import mongoose from "mongoose";

import Match from "./match.model.js";
import Team from "../team/team.model.js";
import ApiError from "../../common/utils/api-error.js";

// Helper: validate MongoDB ID
const validateId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw ApiError.badRequest("Invalid match ID");
  }
};

// Helper: check whether teams exist
const validateTeams = async (team1, team2) => {
  if (team1.toString() === team2.toString()) {
    throw ApiError.badRequest("A team cannot play against itself");
  }

  const teams = await Team.find({
    _id: { $in: [team1, team2] },
  });

  if (teams.length !== 2) {
    throw ApiError.notFound("One or both teams not found");
  }
};

// Helper: validate winner/toss winner
const validateMatchTeam = (teamId, team1, team2, fieldName) => {
  if (
    teamId &&
    ![team1.toString(), team2.toString()].includes(teamId.toString())
  ) {
    throw ApiError.badRequest(
      `${fieldName} must be one of the playing teams`
    );
  }
};

// CREATE MATCH
const createMatch = async (data) => {
  const {
    team1,
    team2,
    tossWinner,
    winner,
  } = data;

  await validateTeams(team1, team2);

  if (tossWinner) {
    validateMatchTeam(tossWinner, team1, team2, "Toss winner");
  }

  if (winner) {
    validateMatchTeam(winner, team1, team2, "Winner");
  }

  if (data.status !== "completed" && winner) {
    throw ApiError.badRequest(
      "A winner can only be assigned to a completed match"
    );
  }

  if (data.status === "completed" && !winner) {
    throw ApiError.badRequest(
      "Winner is required for a completed match"
    );
  }

  const match = await Match.create(data);

  return Match.findById(match._id)
    .populate("team1", "name shortName logo")
    .populate("team2", "name shortName logo")
    .populate("winner", "name shortName logo")
    .populate("tossWinner", "name shortName logo");
};

// GET ALL MATCHES
const getAllMatches = async () => {
  return Match.find()
    .populate("team1", "name shortName logo")
    .populate("team2", "name shortName logo")
    .populate("winner", "name shortName logo")
    .populate("tossWinner", "name shortName logo")
    .sort({ matchDate: 1 });
};

// GET MATCH BY ID
const getMatchById = async (id) => {
  validateId(id);

  const match = await Match.findById(id)
    .populate("team1", "name shortName logo")
    .populate("team2", "name shortName logo")
    .populate("winner", "name shortName logo")
    .populate("tossWinner", "name shortName logo");

  if (!match) {
    throw ApiError.notFound("Match not found");
  }

  return match;
};

// UPDATE MATCH
const updateMatch = async (id, data) => {
  validateId(id);

  const existingMatch = await Match.findById(id);

  if (!existingMatch) {
    throw ApiError.notFound("Match not found");
  }

  const team1 = data.team1 || existingMatch.team1;
  const team2 = data.team2 || existingMatch.team2;

  await validateTeams(team1, team2);

  const tossWinner =
    data.tossWinner !== undefined
      ? data.tossWinner
      : existingMatch.tossWinner;

  const winner =
    data.winner !== undefined
      ? data.winner
      : existingMatch.winner;

  const status = data.status || existingMatch.status;

  if (tossWinner) {
    validateMatchTeam(tossWinner, team1, team2, "Toss winner");
  }

  if (winner) {
    validateMatchTeam(winner, team1, team2, "Winner");
  }

  if (status !== "completed" && winner) {
    throw ApiError.badRequest(
      "A winner can only be assigned to a completed match"
    );
  }

  if (status === "completed" && !winner) {
    throw ApiError.badRequest(
      "Winner is required for a completed match"
    );
  }

  const updatedMatch = await Match.findByIdAndUpdate(
    id,
    { $set: data },
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("team1", "name shortName logo")
    .populate("team2", "name shortName logo")
    .populate("winner", "name shortName logo")
    .populate("tossWinner", "name shortName logo");

  return updatedMatch;
};

// DELETE MATCH
const deleteMatch = async (id) => {
  validateId(id);

  const match = await Match.findByIdAndDelete(id);

  if (!match) {
    throw ApiError.notFound("Match not found");
  }

  return match;
};

export {
  createMatch,
  getAllMatches,
  getMatchById,
  updateMatch,
  deleteMatch,
};
