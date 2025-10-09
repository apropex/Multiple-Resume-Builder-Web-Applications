import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import _env from "../config";
import { User } from "../models/User";

export default async function protect(req: Request, res: Response, next: NextFunction) {
  try {
    let token = req.headers.authorization;

    if (token && token.startsWith("Bearer")) {
      token = token.split(" ")[1];
      const decoded = jwt.verify(token, _env.jwt_secret) as JwtPayload;
      const user = await User.findById(decoded.id).select("-password");

      if (!user) throw new Error("User not found, while checking token");

      req.user = user as JwtPayload;
      return next();
    }

    res.status(401).json({ message: "Unauthorized, token not found" });
  } catch (error: any) {
    res.status(401).json({ message: "Token failed", error: error.message });
  }
}
