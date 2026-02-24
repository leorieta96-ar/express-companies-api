import { z } from "zod";
import { Router } from "express";
import { validateIdParam } from "../../Shared/infrastructure/validateIdParam";
import { validateBody } from "../../Shared/infrastructure/validateBody";
import { ExpressBusinessController } from "./ExpressBusinessController";
import { roleAuthMiddleware } from "../../Shared/infrastructure/roleAuthMiddleware";
import { TokenService } from "../../User/infrastructure/TokenService";
import { queryParamsMiddleware } from "../../Shared/infrastructure/queryParamsMiddleware";

const createBusinessSchema = z.object({
  name: z.string().min(3),
  description: z.string(),
  ownerId: z.string().uuid().optional(),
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
  process.env.JWT_EXPIRES_IN || "1h",
);
const userAuth = roleAuthMiddleware(tokenService, ["user"]);

// TODO: Validar que el producto pertenece al negocio antes de devolver la lista
ExpressBusinessRouter.get(
  "/",
  /* userAuth */ queryParamsMiddleware,
  controller.getAll,
);

// TODO: Validar que el producto pertenece al negocio antes de devolverlo
// TODO: Añadir ownerAuth middleware para que solo el dueño pueda ver su negocio
ExpressBusinessRouter.get(
  "/:id",
  userAuth,
  validateIdParam,
  controller.getOneById,
);

ExpressBusinessRouter.post(
  "/",
  /* userAuth, */
  validateBody(createBusinessSchema),
  // TODO: Validar que el producto se cree bajo un negocio existente
  controller.create,
);

// TODO: Validar que el producto pertenece al negocio antes de editarlo
ExpressBusinessRouter.put(
  "/:id",
  userAuth,
  validateIdParam,
  validateBody(editBusinessSchema),
  controller.edit,
);

// TODO: Validar que el producto pertenece al negocio antes de eliminarlo
ExpressBusinessRouter.delete(
  "/:id",
  userAuth,
  validateIdParam,
  controller.delete,
);

export { ExpressBusinessRouter };
