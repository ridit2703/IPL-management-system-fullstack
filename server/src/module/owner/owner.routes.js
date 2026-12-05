
// import { Router } from "express";
// import { createOwnerController, deleteOwnerController, getOwnerProfileController ,updateOwnerController} from "./owner.controller.js";
// import validate from "../../common/middleware/validate.js";
// import CreateOwnerDto from "./dto/create-owner.dto.js";

// const router = Router();

// router.post(
//   "/create",
//   validate(CreateOwnerDto),
//   createOwnerController
// );

// router.post("/",getOwnerProfileController);

// router.patch(
//   "/profile",
  
//   validate(UpdateOwnerDto),
//   updateOwnerController
// );

// router.delete("/:id",deleteOwnerController)

// export default router;


import { Router } from "express";

import {
  createOwnerController,
  deleteOwnerController,
  getOwnerProfileController,
  updateOwnerController,
} from "./owner.controller.js";

import validate from "../../common/middleware/validate.js";

import CreateOwnerDto from "./dto/create-owner.dto.js";
import UpdateOwnerDto from "./dto/update-owner.dto.js";

import {
  authenticate,
  authorize,
} from "../auth/auth.middleware.js";

const router = Router();

// Admin-only: create an owner
router.post(
  "/create",
  authenticate,
  authorize("admin"),
  validate(CreateOwnerDto),
  createOwnerController
);

// Authenticated owner: view own profile
router.get(
  "/profile",
  authenticate,
  authorize("owner"),
  getOwnerProfileController
);

// Authenticated owner: update own profile
router.patch(
  "/profile",
  authenticate,
  authorize("owner"),
  validate(UpdateOwnerDto),
  updateOwnerController
);

// Admin-only: delete an owner
router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  deleteOwnerController
);

export default router;

