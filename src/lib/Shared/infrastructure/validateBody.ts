import { z } from "zod";
import { Request, Response, NextFunction } from "express";

export const validateBody =
  (schema: z.ZodSchema) =>
  (req: Request, res: Response, next: NextFunction) => {
    schema.parse(req.body);
    next();
  };
