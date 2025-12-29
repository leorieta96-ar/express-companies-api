import { User } from "../../domain/User";
import { UserId } from "../../domain/UserId";
import { UserNotFoundError } from "../../domain/UserNotFoundError";
import { UserRepository } from "../../domain/UserRepository";

export class UserDelete {
  constructor(private repository: UserRepository) {}

  async run(id: string): Promise<User | null> {
    const userId = new UserId(id);
    const userExists = await this.repository.getOneById(userId);

    if (!userExists) throw new UserNotFoundError("User not found");

    return this.repository.delete(userId);
  }
}
