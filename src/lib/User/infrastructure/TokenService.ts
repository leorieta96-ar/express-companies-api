import { sign, verify, JwtPayload } from "jsonwebtoken";
import logger from "../../../Shared/infrastructure/logger";

export class TokenService implements TokenService {
  private secret: string;
  private expiresIn: string;

  constructor(secrect: string, expiresIn: string) {
    // Obtiene la clave secreta y el tiempo de expiración desde las variables de entorno
    this.secret = secrect || "default_secret"; // Cambia a una clave segura
    this.expiresIn = expiresIn || "1h"; // Define el tiempo de expiración que necesites
  }

  // Método para generar un token
  generateToken(payload: object): string {
    return sign(payload, this.secret, { expiresIn: this.expiresIn });
  }

  // Método para verificar un token y obtener el payload
  verifyToken(token: string): string | JwtPayload | null {
    try {
      return verify(token, this.secret);
    } catch (error) {
      logger.error("Invalid token:", error);
      return null;
    }
  }
}
