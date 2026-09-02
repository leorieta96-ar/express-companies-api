import { Request, Response, NextFunction } from "express";
import { TokenService } from "../../User/infrastructure/TokenService";
import { AuthTokenPayload } from "../../User/infrastructure/TokenService";

// Extiende el tipo Request para incluir user
export interface AuthenticatedRequest extends Request {
  user?: AuthTokenPayload;
}

// rolesPermitidos: array de strings con los roles válidos para la ruta
export function roleAuthMiddleware(
  tokenService: TokenService,
  rolesPermitidos: string[],
) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !/^Bearer\s+\S+$/.test(authHeader)) {
      return res.status(401).json({ error: "Token no proporcionado" });
    }
    const token = authHeader.slice("Bearer ".length).trim();
    const payload = tokenService.verifyToken(token);
    if (!payload) {
      return res.status(401).json({ error: "Token inválido" });
    }
    // Verifica el rol
    const userRole = payload.role;
    if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(userRole)) {
      return res
        .status(403)
        .json({ error: "No tienes permisos para acceder a esta ruta" });
    }
    req.user = payload;
    next();
  };
}
