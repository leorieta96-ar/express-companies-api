import { User } from "./User";
import { UserId } from "./UserId";

export interface UserRepository {
  create(user: User): Promise<User>;
  getAll(pagination?: { page: number; pageSize: number; order: "asc" | "desc" }): Promise<User[]>;
  getOne(user: Partial<User>): Promise<User | null>;
  getOneById(id: UserId): Promise<User | null>;
  edit(user: User): Promise<User>;
  delete(id: UserId): Promise<User | null>;
}
