
// import { Router } from "express";
// import validate from "../../common/middleware/validate.middleware.js";
// import CreateTeamDto from "./dto/create-team.dto.js";
// import { createTeamController, getAllTeamsController,updateTeamController,deleteTeamController} from "./team.controller.js";

// import updateTeamDto from "./dto/update-team.dto.js"
// const router = Router();


// router.get("/",getAllTeamsController)

// router.post("/create",validate(CreateTeamDto),createTeamController);

// router.patch("/:id",validate(updateTeamDto),updateTeamController);

// router.delete("/:id", deleteTeamController );
// export default router


import { Router } from "express";

import validate from "../../common/middleware/validate.middleware.js";

import CreateTeamDto from "./dto/create-team.dto.js";
import UpdateTeamDto from "./dto/update-team.dto.js";

import {
  createTeamController,
  getAllTeamsController,
  updateTeamController,
  deleteTeamController,
  getTeamDetailsController,
  getTeamByIdController
} from "./team.controller.js";

import {
  authenticate,
  authorize,
} from "../auth/auth.middleware.js";

const router = Router();

// Public route: everyone can view teams
router.get("/", getAllTeamsController);


router.get(
  "/:id",
  authenticate,
  getTeamByIdController
);
// Admin-only routes: manage teams
router.post(
  "/create",
  authenticate,
  authorize("admin"),
  validate(CreateTeamDto),
  createTeamController
);

router.patch(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(UpdateTeamDto),
  updateTeamController
);

router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  deleteTeamController
);

router.get(
  "/:id/details",
  authenticate,
  getTeamDetailsController
);

export default router;
