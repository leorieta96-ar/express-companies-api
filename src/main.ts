import express = require("express");
import cors = require("cors");
import cookieParser = require("cookie-parser");
import { ExpressUserRouter } from "./lib/User/infrastructure/ExpressUserRouter";
import { ExpressAuthRouter } from "./lib/User/infrastructure/ExpressAuthRouter";
import { ExpressProductRouter } from "./lib/Product/infrastructure/ExpressProductRouter";
import { ExpressBusinessRouter } from "./lib/Business/infrastructure/ExpressBusinessRouter";
import { ExpressSaleRouter } from "./lib/Sales/infrastructure/ExpressSaleRouter";
import { env } from "./lib/Shared/infrastructure/env";
import { connectToDatabase } from "./lib/Shared/infrastructure/mongoose";
import initializeErrorHandling from "./errorHandling";
import logger from "./Shared/infrastructure/logger";
import { httpLogger } from "./httpLogger";

// Configuración de la aplicación
const app = express();
/* TODO: llevar a env */
const allowedOrigins = [env.FRONTEND_URL];
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(httpLogger);

// Middleware de rutas
const initializeRoutes = (app: express.Application) => {
  app.use("/api/users", ExpressUserRouter);
  app.use("/auth", ExpressAuthRouter);
  app.use("/api/auth", ExpressAuthRouter);
  app.use("/api/products", ExpressProductRouter);
  app.use("/api/business", ExpressBusinessRouter);
  app.use("/api/sales", ExpressSaleRouter);
};

// Inicialización del servidor
const startServer = async () => {
  try {
    await connectToDatabase(env.DATABASE_URL);

    initializeRoutes(app);
    initializeErrorHandling(app);

    app.listen(env.PORT, () => {
      logger.info(`Server is running on http://localhost:${env.PORT}`);
    });
  } catch (error) {
    logger.error("Failed to connect to the database:", error);
    process.exit(1); // Termina el proceso si no se puede conectar a la base de datos
  }
};

// Inicio de la aplicación
startServer();
