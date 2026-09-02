import { compare } from "bcryptjs";
import { User } from "../../domain/User";
import { UserEmail } from "../../domain/UserEmail";
import { UserRepository } from "../../domain/UserRepository";
import { UserNotFoundError } from "../../domain/UserNotFoundError";
import { TokenService } from "../../infrastructure/TokenService";

export interface LoginResult {
  token: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

export class UserLogin {
  constructor(
    private repository: UserRepository,
    private tokenService: TokenService,
  ) {}

  async run(email: string, password: string): Promise<LoginResult> {
    const user = (await this.repository.getOne({
      email: new UserEmail(email),
    })) as User & { pass: string };
    if (!user) throw new UserNotFoundError("User not found");
    const isPasswordValid = await compare(password, String(user.pass));
    if (!isPasswordValid) throw new Error("Invalid credentials");

    const payload = {
      userId: user.id?.value as string,
      email: user.email.value,
      name: user.name.value,
      role: user.role ?? "employed",
      businessId: user.businessId,
    };
    return {
      token: this.tokenService.generateToken(payload),
      refreshToken: this.tokenService.generateRefreshToken(payload),
      user: {
        id: payload.userId,
        email: payload.email,
        name: payload.name,
        role: payload.role,
      },
    };
  }
}
