import { hash } from "bcryptjs";
import { User } from "../../domain/User";
import { UserEmail } from "../../domain/UserEmail";
/* import { UserCreatedAt } from "../../domain/UserCreatedAt";
import { UserId } from "../../domain/UserId"; */
import { UserName } from "../../domain/UserName";
import { UserRepository } from "../../domain/UserRepository";

export class UserCreate {
  constructor(private repository: UserRepository) {}

  async run(
    name: string,
    email: string,
    pass: String,
    businessId: string,
    role: 'admin' | 'employed'
  ): Promise<User> {
    const hashedPassword = await hash(String(pass), 10);
    const user = new User(
      undefined,
      new UserName(name),
      new UserEmail(email),
      undefined,
      hashedPassword,
      businessId,
      role
    );
    return this.repository.create(user);
  }
}
