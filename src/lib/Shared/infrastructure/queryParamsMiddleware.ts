import { Request, Response, NextFunction } from "express";
import { z } from "zod";

const querySchema = z.object({
  page: z
    .preprocess((v) => (typeof v === "string" && v !== "" ? Number(v) : v), z.number().int().min(0).default(0)),
  pageSize: z
    .preprocess((v) => (typeof v === "string" && v !== "" ? Number(v) : v), z.number().int().min(1).max(100).default(10)),
  order: z.enum(["asc", "desc"]).default("asc"),
});

declare global {
  namespace Express {
    interface Request {
      pagination?: { page: number; pageSize: number; order: "asc" | "desc" };
    }
  }
}

export const queryParamsMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  const result = querySchema.safeParse(req.query);
  if (!result.success) {
    req.pagination = { page: 0, pageSize: 10, order: "asc" };
    return next();
  }
  const { page, pageSize, order } = result.data;
  req.pagination = { page, pageSize, order };
  next();
};

export default queryParamsMiddleware;
