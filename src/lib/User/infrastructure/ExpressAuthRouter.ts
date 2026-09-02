import { Router } from "express";
import { z } from "zod";
import { validateBody } from "../../Shared/infrastructure/validateBody";
import { roleAuthMiddleware } from "../../Shared/infrastructure/roleAuthMiddleware";
import { ServiceContainer } from "../../Shared/infrastructure/ServiceContainer";
import { ExpressAuthController } from "./ExpressAuthController";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1).optional(),
});

const ExpressAuthRouter = Router();
const controller = new ExpressAuthController();
const auth = roleAuthMiddleware(ServiceContainer.tokenService, []);

ExpressAuthRouter.post("/login", validateBody(loginSchema), controller.login.bind(controller));
ExpressAuthRouter.post("/refresh", validateBody(refreshSchema), controller.refresh.bind(controller));
ExpressAuthRouter.get("/me", auth, controller.me.bind(controller));
ExpressAuthRouter.post("/logout", controller.logout.bind(controller));

export { ExpressAuthRouter };
