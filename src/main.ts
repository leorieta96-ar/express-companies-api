import * as express from "express";
import * as cors from "cors";
import { ExpressUserRouter } from "./lib/User/infrastructure/ExpressUserRouter";
import { ExpressProductRouter } from "./lib/Product/infrastructure/ExpressProductRouter";
import { ExpressBusinessRouter } from "./lib/Business/infrastructure/ExpressBusinessRouter";
import { env } from "./lib/Shared/infrastructure/env";
import { connectToDatabase } from "./lib/Shared/infrastructure/mongoose";
import initializeErrorHandling from "./errorHandling";
import logger from "./Shared/infrastructure/logger";

// Configuración de la aplicación
const app = express();
/* TODO: llevar a env */
const allowedOrigins = ["http://localhost:3001", "https://tu-dominio.com"];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));
app.use(express.json());

// Middleware de rutas
const initializeRoutes = (app: express.Application) => {
  app.use("/api/users", ExpressUserRouter);
  app.use("/api/products", ExpressProductRouter);
  app.use("/api/business", ExpressBusinessRouter);
}

// Middleware de manejo de errores
/* const initializeErrorHandling = (app: express.Application) => {
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof Error) {
      logger.error(err.stack);
      return res.status(500).json({ message: err.message });
    }
    logger.error(err);
    return res.status(500).json({ message: "Something went wrong" });
  });
} */

// Inicialización del servidor
const startServer = async () => {
  try {
    await connectToDatabase(env.DATABASE_URL);

    initializeRoutes(app);
    initializeErrorHandling(app);

    app.listen(env.PORT || 3000, () => {
      logger.info(`Server is running on http://localhost:${env.PORT || 3000}`);
    });
  } catch (error) {
    logger.error("Failed to connect to the database:", error);
    process.exit(1); // Termina el proceso si no se puede conectar a la base de datos
  }
}

// Inicio de la aplicación
startServer();
