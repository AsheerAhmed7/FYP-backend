import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { UserRoleDTO } from "../dtos/authDTO";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || "accesssecret";

export interface AuthRequest extends Request {
  user?: { userId: string; role: UserRoleDTO };
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    req.user = jwt.verify(token, ACCESS_TOKEN_SECRET) as any;
    next();
  } catch {
    return res.status(403).json({ error: "Invalid token" });
  }
};

export const authorize = (...roles: UserRoleDTO[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    if (!roles.includes(req.user.role))
      return res.status(403).json({ error: "Forbidden" });
    next();
  };
};
