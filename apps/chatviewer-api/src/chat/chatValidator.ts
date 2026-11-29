// Copyright (c) 2022 Sri Lakshmi Kanthan P
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import { Request, Response, NextFunction } from "express";
import * as yup from "yup";

export async function postChatValidator (req: Request, res: Response, next: NextFunction) {
  const schema = yup.object().shape({
    name: yup.string().required(),
    driveFileId: yup.string().required(),
  });

  try {
    await schema.validate(req.body);
    next();
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : String(err)
    });
  }
}

export async function patchChatValidator (req: Request, res: Response, next: NextFunction) {
  const schema = yup.object({
    name: yup.string(),
  });

  try {
    await schema.validate(req.body);
    next();
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : String(err)
    });
  }
}
