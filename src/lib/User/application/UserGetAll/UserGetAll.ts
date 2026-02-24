import { User } from "../../domain/User";
import { UserRepository, PaginatedResponse } from "../../domain/UserRepository";

export class UserGetAll {
  constructor(private repository: UserRepository) {}

  async run(
    page: number = 0,
    pageSize: number = 10,
    order: "asc" | "desc" = "asc",
    filter?: any,
  ): Promise<PaginatedResponse<User>> {
    return this.repository.getAll({ page, pageSize, order, filter });
  }
}
