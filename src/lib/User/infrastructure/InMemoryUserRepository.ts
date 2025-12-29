import { User } from "../domain/User";
import { UserId } from "../domain/UserId";
import { UserRepository } from "../domain/UserRepository";

export class InMemoryUserRepository implements UserRepository {
  getOne(user: Partial<User>): Promise<User | null> {
    throw new Error("Method not implemented.");
  }
  private users: User[] = [];

  async create(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }

  async getAll(pagination?: { page: number; pageSize: number; order: "asc" | "desc" }): Promise<User[]> {
    let result = [...this.users];
    if (pagination?.order === "desc") {
      result = result.reverse();
    }
    const start = (pagination?.page ?? 0) * (pagination?.pageSize ?? 10);
    const end = start + (pagination?.pageSize ?? 10);
    return result.slice(start, end);
  }

  async getOneById(id: UserId): Promise<User | null> {
    return this.users.find((user) => user.id!!.value === id.value) || null;
  }

  async edit(user: User): Promise<User> {
    const index = this.users.findIndex((u) => u.id!!.value == user.id!!.value);
    this.users[index] = user;
    return user;
  }

  async delete(id: UserId): Promise<User> {
    this.users = this.users.filter((user) => user.id!!.value !== id.value);
    return this.users[0];
  }
}
