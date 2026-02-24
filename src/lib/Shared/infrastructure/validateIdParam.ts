import { z } from "zod";
import { Request, Response, NextFunction } from "express";

const idParamSchema = z.object({ id: z.string().uuid() });

export function validateIdParam(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    idParamSchema.parse(req.params);
    next();
  } catch (err) {
    return res.status(400).json({ error: "Invalid UUID in 'id' param" });
  }
}
