import { NextFunction, Request, Response } from "express";
import { ServiceContainer } from "../../Shared/infrastructure/ServiceContainer";
import { AuthenticatedRequest } from "../../Shared/infrastructure/roleAuthMiddleware";
import { UserNotFoundError } from "../domain/UserNotFoundError";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

export class ExpressAuthController {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await ServiceContainer.user.login.run(
        req.body.email,
        req.body.password,
      );
      this.setAuthCookies(res, result.token, result.refreshToken);
      return res.status(200).json(result);
    } catch (error) {
      if (error instanceof UserNotFoundError || (error as Error).message === "Invalid credentials") {
        return res.status(400).json({ message: "Credenciales inválidas" });
      }
      return next(error);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const refreshToken = req.body.refreshToken || req.cookies?.refreshToken;
      const payload = refreshToken
        ? ServiceContainer.tokenService.verifyRefreshToken(refreshToken)
        : null;
      if (!payload) {
        return res.status(401).json({ message: "Refresh token inválido o expirado" });
      }

      const tokenPayload = {
        userId: payload.userId,
        email: payload.email,
        name: payload.name,
        role: payload.role,
      };
      const token = ServiceContainer.tokenService.generateToken(tokenPayload);
      const rotatedRefreshToken = ServiceContainer.tokenService.generateRefreshToken(tokenPayload);
      this.setAuthCookies(res, token, rotatedRefreshToken);
      return res.status(200).json({ token, refreshToken: rotatedRefreshToken });
    } catch (error) {
      return next(error);
    }
  }

  async me(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const user = await ServiceContainer.user.getOneById.run(req.user!!.userId);
      return res.status(200).json({
        user: {
          id: user.id!!.value,
          email: user.email.value,
          name: user.name.value,
          role: user.role,
        },
      });
    } catch (error) {
      if (error instanceof UserNotFoundError) {
        return res.status(401).json({ message: "Usuario no autorizado" });
      }
      return next(error);
    }
  }

  logout(_req: Request, res: Response) {
    res.clearCookie("token", cookieOptions);
    res.clearCookie("refreshToken", cookieOptions);
    return res.status(204).send();
  }

  private setAuthCookies(res: Response, token: string, refreshToken: string) {
    res.cookie("token", token, { ...cookieOptions, maxAge: 60 * 60 * 1000 });
    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });
  }
}
