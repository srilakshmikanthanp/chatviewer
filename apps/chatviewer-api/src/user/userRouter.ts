// Copyright (c) 2022 Sri Lakshmi Kanthan P
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import { userPostController, userGetController, userPatchController, userDeleteController } from "./userController"
import { userPatchValidator, userPostValidator } from "./userValidator";
import { authenticator } from "../middlewares";
import { Router } from "express";

const router = Router({ mergeParams: true });

router.post("/", userPostValidator, userPostController);
router.get("/me", authenticator, userGetController);
router.patch("/me", authenticator, userPatchValidator, userPatchController);
router.delete("/me", authenticator, userDeleteController);

export default router;
