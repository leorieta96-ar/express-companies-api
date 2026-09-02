import { Request, Response, NextFunction } from "express";
import { z } from "zod";

const querySchema = z.object({
  page: z.preprocess(
    (v) => (typeof v === "string" && v !== "" ? Number(v) : v),
    z.number().int().min(0).default(0),
  ),
  pageSize: z.preprocess(
    (v) => (typeof v === "string" && v !== "" ? Number(v) : v),
    z.number().int().min(1).max(100).default(10),
  ),
  order: z.enum(["asc", "desc"]).default("asc"),
  filter: z.string().optional(),
});

declare global {
  namespace Express {
    interface Request {
      pagination?: {
        page: number;
        pageSize: number;
        order: "asc" | "desc";
        filter?: any;
      };
    }
  }
}

export const queryParamsMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const result = querySchema.safeParse(req.query);
  if (!result.success) {
    req.pagination = { page: 0, pageSize: 10, order: "asc" };
    return next();
  }
  const { page, pageSize, order, filter } = result.data;
  let parsedFilter = filter;
  /* console.log(
    "Raw filter:",
    filter && (filter.startsWith("{") || filter.startsWith("[")),
  ); */
  if (filter && (filter.startsWith("{") || filter.startsWith("["))) {
    try {
      parsedFilter = JSON.parse(filter);
      /* console.log("Parsed filter:", parsedFilter); */
    } catch (e) {
      // Si no es JSON válido, dejar como string
    }
  }
  req.pagination = { page, pageSize, order, filter: parsedFilter };
  next();
};

export default queryParamsMiddleware;
