import { compare } from "bcryptjs";
import { User } from "../../domain/User";
import { UserEmail } from "../../domain/UserEmail";
import { UserRepository } from "../../domain/UserRepository";
import { UserNotFoundError } from "../../domain/UserNotFoundError";
import { TokenService } from "../../infrastructure/TokenService";

export class UserLogin {
  constructor(
    private repository: UserRepository,
    private tokenService: TokenService,
  ) {}

  async run(email: string, hashPass: string): Promise<string> {
    const user = (await this.repository.getOne({
      email: new UserEmail(email),
    })) as User & { pass: string };
    if (!user) throw new UserNotFoundError("User not found");
    const isPasswordValid = compare(hashPass, user.pass);
    /* TODO error */
    if (!isPasswordValid) throw new Error("Invalid credentials");
    const token = this.tokenService.generateToken({ userId: user.id });
    return token;
  }
}
