import { z } from "zod";
import { Router } from "express";
import { validateIdParam } from "../../Shared/infrastructure/validateIdParam";
import { ExpressBusinessController } from "./ExpressBusinessController";
import { roleAuthMiddleware } from "../../Shared/infrastructure/roleAuthMiddleware";
import { TokenService } from "../../User/infrastructure/TokenService";

const createBusinessSchema = z.object({
  name: z.string().min(3),
  description: z.string(),
  ownerId: z.string().uuid(),
});

const editBusinessSchema = z.object({
  name: z.string().min(3),
  description: z.string(),
  ownerId: z.string().uuid(),
});

const ExpressBusinessRouter = Router();
const controller = new ExpressBusinessController();
const tokenService = new TokenService(
  process.env.JWT_SECRET || "default_secret",
  process.env.JWT_EXPIRES_IN || "1h"
);
const userAuth = roleAuthMiddleware(tokenService, ["user"]);

// TODO: Validar que el producto pertenece al negocio antes de devolver la lista
ExpressBusinessRouter.get("/", userAuth, controller.getAll);

// TODO: Validar que el producto pertenece al negocio antes de devolverlo
ExpressBusinessRouter.get(
  "/:id",
  userAuth,
  validateIdParam,
  controller.getOneById
);

ExpressBusinessRouter.post(
  "/",
  userAuth,
  (req) => createBusinessSchema.parse(req.body),
  // TODO: Validar que el producto se cree bajo un negocio existente
  controller.create
);

// TODO: Validar que el producto pertenece al negocio antes de editarlo
ExpressBusinessRouter.put(
  "/:id",
  userAuth,
  validateIdParam,
  (req) => editBusinessSchema.parse(req.body),
  controller.edit
);

// TODO: Validar que el producto pertenece al negocio antes de eliminarlo
ExpressBusinessRouter.delete(
  "/:id",
  userAuth,
  validateIdParam,
  controller.delete
);

export { ExpressBusinessRouter };
