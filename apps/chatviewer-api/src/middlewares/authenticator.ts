import { Request, Response, NextFunction } from "express";
import { IJwtAuthPayload } from "../types/jwt";
import * as jsonwebtoken from "jsonwebtoken";
import * as env from "../env/env";

/**
 * Authenticator middleware, used to authenticate the user.
 *
 * @param req Request object
 * @param res Response object
 * @param next Next function
 */
export default async function authenticator(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      error: "No token provided"
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "No token provided"
    });
  }

  try {
    const decoded = jsonwebtoken.verify(token, env.getJwtSecret()) as IJwtAuthPayload;
    res.locals.user_auth_payload = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({
      error: "Invalid token"
    });
  }
}
