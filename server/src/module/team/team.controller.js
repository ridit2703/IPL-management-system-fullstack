

import * as teamService from "./team.service.js";
import ApiResponse from "../../common/utils/api-response.js";
import ApiError from "../../common/utils/api-error.js";

const getAllTeamsController = async (req, res, next) => {
  try {
    const teams = await teamService.getAllTeams();

    return ApiResponse.ok(
      res,
      "Teams fetched successfully",
      teams
    );
  } catch (error) {
    next(error);
  }
};

const createTeamController = async (req, res, next) => {
  try {
    const team = await teamService.createTeam(req.body);

    return ApiResponse.created(
      res,
      "Team created successfully",
      team
    );
  } catch (error) {
    next(error);
  }
};

const updateTeamController = async (req, res, next) => {
  try {
    const team = await teamService.updateTeam(
      req.params.id,
      req.body
    );

    return ApiResponse.ok(
      res,
      "Team updated successfully",
      team
    );
  } catch (error) {
    next(error);
  }
};

const deleteTeamController = async (req, res, next) => {
  try {
    const team = await teamService.deleteTeam(req.params.id);

    return ApiResponse.ok(
      res,
      "Team deleted successfully",
      team
    );
  } catch (error) {
    next(error);
  }
};

const getTeamByIdController = async (req, res, next) => {
  try {
    const team = await teamService.getTeamById(req.params.id);

    return ApiResponse.ok(
      res,
      "Team fetched successfully",
      team
    );
  } catch (error) {
    next(error);
  }
};


const getTeamDetailsController = async (req, res, next) => {
  try {
    const details = await teamService.getTeamDetails(
      req.params.id
    );

    return ApiResponse.ok(
      res,
      "Team details fetched successfully",
      details
    );
  } catch (error) {
    next(error);
  }
};


export {
  getAllTeamsController,
   getTeamByIdController,
  createTeamController,
  updateTeamController,
    getTeamDetailsController,
  deleteTeamController
};
