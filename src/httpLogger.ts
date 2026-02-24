import morgan = require("morgan");
import logger from "./Shared/infrastructure/logger";

export const httpLogger = morgan(":method :url :status", {
  stream: {
    write: (message) => {
      logger.info(message.trim());
    },
  },
});
