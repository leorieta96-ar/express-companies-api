import { Request, Response, NextFunction } from "express";
import { TokenService } from "../../User/infrastructure/TokenService";
import { JwtPayload } from "jsonwebtoken";

// Extiende el tipo Request para incluir user
export interface AuthenticatedRequest extends Request {
  user?: JwtPayload | string;
}

// rolesPermitidos: array de strings con los roles válidos para la ruta
export function roleAuthMiddleware(
  tokenService: TokenService,
  rolesPermitidos: string[],
) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Token no proporcionado" });
    }
    const token = authHeader.split(" ")[1];
    const payload = tokenService.verifyToken(token);
    if (!payload || typeof payload !== "object") {
      return res.status(401).json({ error: "Token inválido" });
    }
    // Verifica el rol
    const userRole = (payload as any).role;
    if (!rolesPermitidos.includes(userRole)) {
      return res
        .status(403)
        .json({ error: "No tienes permisos para acceder a esta ruta" });
    }
    req.user = payload;
    next();
  };
}
