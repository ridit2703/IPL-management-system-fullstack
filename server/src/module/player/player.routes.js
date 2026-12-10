// import { Router } from "express";

// import validate from "../../common/middleware/validate.middleware.js";

// import CreatePlayerDto from "./dto/create-player.dto.js";
// import UpdatePlayerDto from "./dto/update-player.dto.js";

// import {
//   createPlayerController,
//   getAllPlayersController,
//   getPlayerByIdController,
//   updatePlayerController,
//   deletePlayerController
// } from "./player.controller.js";

// const router = Router();

// // GET all players
// router.get("/", getAllPlayersController);


// // GET player by ID
// router.get("/:id", getPlayerByIdController);

// // CREATE player
// router.post(
//   "/create",
//   validate(CreatePlayerDto),
//   createPlayerController
// );

// // UPDATE player
// router.patch(
//   "/:id",
//   validate(UpdatePlayerDto),
//   updatePlayerController
// );

// // DELETE player
// router.delete("/:id", deletePlayerController);

// export default router;


import { Router } from "express";

import validate from "../../common/middleware/validate.middleware.js";

import CreatePlayerDto from "./dto/create-player.dto.js";
import UpdatePlayerDto from "./dto/update-player.dto.js";

import {
  createPlayerController,
  getAllPlayersController,
  getPlayerByIdController,
  updatePlayerController,
  deletePlayerController,
} from "./player.controller.js";

import {
  authenticate,
  authorize,
} from "../auth/auth.middleware.js";

const router = Router();

// Public routes: everyone can view players
router.get("/", getAllPlayersController);
router.get("/:id", authenticate, getPlayerByIdController);

// Protected routes: only admins can manage players
router.post(
  "/create",
  authenticate,
  authorize("admin"),
  validate(CreatePlayerDto),
  createPlayerController
);

router.patch(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(UpdatePlayerDto),
  updatePlayerController
);

router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  deletePlayerController
);

export default router;
