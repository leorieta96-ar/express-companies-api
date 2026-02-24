import { z } from "zod";
import { Router, Request, Response, NextFunction } from "express";
import { roleAuthMiddleware } from "../../Shared/infrastructure/roleAuthMiddleware";
import { TokenService } from "../../User/infrastructure/TokenService";
import { validateIdParam } from "../../Shared/infrastructure/validateIdParam";
import { validateBody } from "../../Shared/infrastructure/validateBody";
import { ExpressUserController } from "./ExpressUserController";
import { queryParamsMiddleware } from "../../Shared/infrastructure/queryParamsMiddleware";

const createUserSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  pass: z.string().min(8),
  businessId: z.string().min(5),
  role: z.enum(["admin", "employed"]),
});

const loginSchema = z.object({
  email: z.string().min(3),
  pass: z.string().min(3),
});

const updateUserSchema = z.object({
  name: z.string().min(3).optional(),
  email: z.string().email().optional(),
  pass: z.string().min(8).optional(),
  businessId: z.string().min(5).optional(),
  role: z.enum(["superadmin", "admin", "employed"]).optional(),
});

const ExpressUserRouter = Router();
const controller = new ExpressUserController();
const tokenService = new TokenService(
  process.env.JWT_SECRET || "default_secret",
  process.env.JWT_EXPIRES_IN || "1h",
);
const userAuth = roleAuthMiddleware(tokenService, ["user"]);

ExpressUserRouter.get(
  "/",
  /* userAuth, */ queryParamsMiddleware,
  controller.getAll,
);
ExpressUserRouter.get(
  "/:id/",
  userAuth,
  validateIdParam,
  controller.getOneById,
);
ExpressUserRouter.post(
  "/",
  /* userAuth, */
  validateBody(createUserSchema),
  controller.create,
);
ExpressUserRouter.post("/login", validateBody(loginSchema), controller.login);
ExpressUserRouter.put(
  "/:id",
  userAuth,
  validateIdParam,
  validateBody(updateUserSchema),
  controller.edit,
);
ExpressUserRouter.delete("/:id", userAuth, validateIdParam, controller.delete);

export { ExpressUserRouter };
