import { sign, verify, JwtPayload, SignOptions } from "jsonwebtoken";
import logger from "../../../Shared/infrastructure/logger";

export type AuthTokenPayload = JwtPayload & {
  userId: string;
  email: string;
  name: string;
  role: string;
  businessId: string;
  type: "access" | "refresh";
};

export class TokenService {
  private readonly secret: string;
  private readonly refreshSecret: string;
  private readonly expiresIn: SignOptions["expiresIn"];
  private readonly refreshExpiresIn: SignOptions["expiresIn"];

  constructor(
    secret: string,
    expiresIn: SignOptions["expiresIn"] = "1h",
    refreshSecret = secret,
    refreshExpiresIn: SignOptions["expiresIn"] = "30d",
  ) {
    this.secret = secret || "default_secret";
    this.refreshSecret = refreshSecret || this.secret;
    this.expiresIn = expiresIn;
    this.refreshExpiresIn = refreshExpiresIn;
  }

  generateToken(payload: object): string {
    return sign({ ...payload, type: "access" }, this.secret, {
      algorithm: "HS256",
      expiresIn: this.expiresIn,
    });
  }

  generateRefreshToken(payload: object): string {
    return sign({ ...payload, type: "refresh" }, this.refreshSecret, {
      algorithm: "HS256",
      expiresIn: this.refreshExpiresIn,
    });
  }

  verifyToken(token: string): AuthTokenPayload | null {
    return this.verify(token, this.secret, "access");
  }

  verifyRefreshToken(token: string): AuthTokenPayload | null {
    return this.verify(token, this.refreshSecret, "refresh");
  }

  private verify(
    token: string,
    secret: string,
    expectedType: AuthTokenPayload["type"],
  ): AuthTokenPayload | null {
    try {
      const payload = verify(token, secret, { algorithms: ["HS256"] });
      if (
        typeof payload !== "object" ||
        payload === null ||
        payload.type !== expectedType ||
        typeof payload.userId !== "string"
      ) {
        return null;
      }
      return payload as AuthTokenPayload;
    } catch (error) {
      logger.debug("Invalid token", error);
      return null;
    }
  }
}
