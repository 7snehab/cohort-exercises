import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization?.slice(7);
  console.log(token);

  if (!token) {
    return res.status(404).json({
      message: "Invalid token",
    });
  }
  try {
    const decoded = jwt.verify(token, "secret") as JwtPayload;
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(500).json({
      message: "server error",
    });
  }
};
