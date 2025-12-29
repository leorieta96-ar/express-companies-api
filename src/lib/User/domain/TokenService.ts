import { JwtPayload } from "jsonwebtoken";

export interface TokenService {
    generateToken(payload: object): string;
    verifyToken(token: string): string | JwtPayload | null  ;
}
