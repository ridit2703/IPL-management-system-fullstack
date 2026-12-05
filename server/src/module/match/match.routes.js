
// import { Router } from "express";

// import {
//   createMatchController,
//   getAllMatchesController,
//   getMatchByIdController,
//   updateMatchController,
//   deleteMatchController,
// } from "./match.controller.js";

// import validate from "../../common/middleware/validate.middleware.js";

// import CreateMatchDto from "./dto/create-match.dto.js";
// import UpdateMatchDto from "./dto/update-match.dto.js";

// import {
//   authenticate,
//   authorize,
// } from "../auth/auth.middleware.js";

// const router = Router();

// // All match routes require login
// router.use(authenticate);

// // All logged-in users can view matches
// router.get("/", getAllMatchesController);
// router.get("/:id", getMatchByIdController);

// // Only admins can create matches
// router.post(
//   "/create",
//   authorize("admin"),
//   validate(CreateMatchDto),
//   createMatchController
// );

// // Only admins can update matches
// router.patch(
//   "/:id",
//   authorize("admin"),
//   validate(UpdateMatchDto),
//   updateMatchController
// );

// // Only admins can delete matches
// router.delete(
//   "/:id",
//   authorize("admin"),
//   deleteMatchController
// );

// export default router;



import { Router } from "express";

import {
  createMatchController,
  getAllMatchesController,
  getMatchByIdController,
  updateMatchController,
  deleteMatchController,
} from "./match.controller.js";

import validate from "../../common/middleware/validate.middleware.js";

import CreateMatchDto from "./dto/create-match.dto.js";
import UpdateMatchDto from "./dto/update-match.dto.js";

import {
  authenticate,
  authorize,
} from "../auth/auth.middleware.js";

const router = Router();

// Public routes: everyone can view matches
router.get("/", getAllMatchesController);
router.get("/:id", getMatchByIdController);

// Protected routes: only admins can manage matches
router.post(
  "/create",
  authenticate,
  authorize("admin"),
  validate(CreateMatchDto),
  createMatchController
);

router.patch(
  "/:id",
  authenticate,
  authorize("admin"),
  validate(UpdateMatchDto),
  updateMatchController
);

router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  deleteMatchController
);

export default router;

