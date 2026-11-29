// Copyright (c) 2022 Sri Lakshmi Kanthan P
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import { Request, Response, NextFunction } from "express";
import * as yup from "yup";

export async function userPostValidator(req: Request, res: Response, next: NextFunction) {
  const objectSchema = yup.object({
    token: yup.string().required(),
  });

  try {
    await objectSchema.validate(req.body);
    next();
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : String(err),
    });
  }
}

export async function userPatchValidator(req: Request, res: Response, next: NextFunction) {
  const objectSchema = yup.object({
    name: yup.string(),
  });

  try {
    await objectSchema.validate(req.body);
    next();
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : String(err),
    });
  }
}
