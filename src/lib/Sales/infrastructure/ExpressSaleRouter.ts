import { Router } from "express";
import { z } from "zod";
import { ExpressSaleController } from "./ExpressSaleController";
import { validateBody } from "../../Shared/infrastructure/validateBody";
import { validateIdParam } from "../../Shared/infrastructure/validateIdParam";
import { queryParamsMiddleware } from "../../Shared/infrastructure/queryParamsMiddleware";

const createSaleSchema = z.object({
  businessId: z.string().uuid(),
  sellerId: z.string().uuid().optional(),
  client: z.object({ name: z.string().optional(), email: z.string().email().optional(), documentId: z.string().optional() }).optional(),
  items: z.array(z.object({ productId: z.string().uuid(), productNameSnapshot: z.string().optional(), productPriceSnapshot: z.number().positive(), quantity: z.number().int().min(1) })),
  currency: z.string().optional(),
  tax: z.number().optional(),
  discount: z.number().optional(),
  paymentMethod: z.string().optional(),
  notes: z.string().optional(),
});

const ExpressSaleRouter = Router();
const controller = new ExpressSaleController();

ExpressSaleRouter.get("/", queryParamsMiddleware, controller.getAll.bind(controller));
ExpressSaleRouter.get("/:id", validateIdParam, controller.getOneById.bind(controller));
ExpressSaleRouter.post("/", validateBody(createSaleSchema), controller.create.bind(controller));
ExpressSaleRouter.delete("/:id", validateIdParam, controller.delete.bind(controller));
ExpressSaleRouter.get("/:id/payments", validateIdParam, controller.getPayments.bind(controller));

export { ExpressSaleRouter };
