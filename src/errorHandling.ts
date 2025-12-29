import { Application, Request, Response, NextFunction } from "express";
import errorDictionary from "./errorDictionary";
import { ZodError } from "zod";
import logger from "./Shared/infrastructure/logger";

// ... tus clases de error y errorDictionary ...

const initializeErrorHandling = (app: Application) => {
  app.use((err: unknown, _: Request, res: Response, __: NextFunction) => {
    if (err instanceof ZodError) {
      return res.status(errorDictionary.ValidationError.status).json({
        message: errorDictionary.ValidationError.message,
        details: err,
      });
    }
    if (err instanceof Error) {
      const errorData = errorDictionary[err.constructor.name];

      if (errorData) {
        return res
          .status(errorData.status)
          .json({ message: errorData.message });
      }

      // Error no mapeado en el diccionario
      if (process.env.NODE_ENV === "development") {
        logger.error(err.stack);
      } else {
        logger.error(err.message);
      }
      return res.status(500).json({ message: "Error interno del servidor" });
    }

    logger.error("Excepción no Error:", err);
    return res.status(500).json({ message: "Algo salió mal" });
  });
};

export default initializeErrorHandling;
