import { Business } from "../../domain/Business";
import {
  BusinessRepository,
  PaginatedResponse,
} from "../../domain/BusinessRepository";

export class BusinessGetAll {
  constructor(private repository: BusinessRepository) {}

  async run(
    page: number = 0,
    pageSize: number = 10,
    order: "asc" | "desc" = "asc",
    filter?: any,
  ): Promise<PaginatedResponse<Business>> {
    // TODO: solo puede hacer el super admin
    return this.repository.getAll({ page, pageSize, order, filter });
  }
}
