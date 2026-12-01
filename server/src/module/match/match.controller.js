m
import * as matchService from "./match.service.js";
import ApiResponse from "../../common/utils/api-response.js";

// CREATE MATCH
const createMatchController = async (req, res, next) => {
  try {
    const match = await matchService.createMatch(req.body);

    return ApiResponse.created(
      res,
      "Match created successfully",
      match
    );
  } catch (error) {
    next(error);
  }
};

// GET ALL MATCHES
const getAllMatchesController = async (req, res, next) => {
  try {
    const matches = await matchService.getAllMatches();

    return ApiResponse.ok(
      res,
      "Matches fetched successfully",
      matches
    );
  } catch (error) {
    next(error);
  }
};

// GET MATCH BY ID
const getMatchByIdController = async (req, res, next) => {
  try {
    const match = await matchService.getMatchById(req.params.id);

    return ApiResponse.ok(
      res,
      "Match fetched successfully",
      match
    );
  } catch (error) {
    next(error);
  }
};

// UPDATE MATCH
const updateMatchController = async (req, res, next) => {
  try {
    const match = await matchService.updateMatch(
      req.params.id,
      req.body
    );

    return ApiResponse.ok(
      res,
      "Match updated successfully",
      match
    );
  } catch (error) {
    next(error);
  }
};

// DELETE MATCH
const deleteMatchController = async (req, res, next) => {
  try {
    const match = await matchService.deleteMatch(req.params.id);

    return ApiResponse.ok(
      res,
      "Match deleted successfully",
      match
    );
  } catch (error) {
    next(error);
  }
};

export {
  createMatchController,
  getAllMatchesController,
  getMatchByIdController,
  updateMatchController,
  deleteMatchController,
};
