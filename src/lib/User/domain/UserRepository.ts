import { User } from "./User";
import { UserId } from "./UserId";

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface UserRepository {
  create(user: User): Promise<User>;
  getAll(pagination?: {
    page: number;
    pageSize: number;
    order: "asc" | "desc";
    filter?: any;
  }): Promise<PaginatedResponse<User>>;
  getOne(user: Partial<User>): Promise<User | null>;
  getOneById(id: UserId): Promise<User | null>;
  edit(user: User): Promise<User>;
  delete(id: UserId): Promise<User | null>;
}
