import { z } from "zod";
import { Router } from "express";
import { roleAuthMiddleware } from "../../Shared/infrastructure/roleAuthMiddleware";
import { TokenService } from "../../User/infrastructure/TokenService";
import { validateIdParam } from "../../Shared/infrastructure/validateIdParam";
import { validateBody } from "../../Shared/infrastructure/validateBody";
import { ExpressProductController } from "./ExpressProductController";
import { queryParamsMiddleware } from "../../Shared/infrastructure/queryParamsMiddleware";

const createProductSchema = z.object({
  name: z.string().min(3),
  price: z.number().positive(),
  description: z.string().min(1),
  stock: z.number().int().min(0),
  images: z
    .array(z.string())
    .default([])
    .refine((arr) => arr.every((url) => url.startsWith("http")), {
      message: "All images must be valid URLs",
    }),
  cost: z.number().min(0),
  code: z.string().min(1).max(50),
});

const editProductSchema = createProductSchema
  .partial()
  .refine((obj) => Object.keys(obj).length > 0, {
    message: "At least one field must be provided for update",
  });

const ExpressProductRouter = Router();
const controller = new ExpressProductController();
const tokenService = new TokenService(
  process.env.JWT_SECRET || "default_secret",
  process.env.JWT_EXPIRES_IN || "1h",
);
const userAuth = roleAuthMiddleware(tokenService, ["user"]);

// TODO: Validar que el producto pertenece al negocio antes de devolver la lista
ExpressProductRouter.get(
  "/",
  /* userAuth, */
  queryParamsMiddleware,
  controller.getAll,
);

// TODO: Validar que el producto pertenece al negocio antes de devolverlo
ExpressProductRouter.get(
  "/:id",
  /* userAuth, */
  validateIdParam,
  controller.getOneById,
);

ExpressProductRouter.post(
  "/",
  userAuth,
  validateBody(createProductSchema),
  // TODO: Validar que el producto se cree bajo un negocio existente
  controller.create,
);

// TODO: Validar que el producto pertenece al negocio antes de editarlo
ExpressProductRouter.put(
  "/:id",
  userAuth,
  validateIdParam,
  validateBody(editProductSchema),
  controller.edit,
);

// TODO: Validar que el producto pertenece al negocio antes de eliminarlo
ExpressProductRouter.delete(
  "/:id",
  userAuth,
  validateIdParam,
  controller.delete,
);

export { ExpressProductRouter };
