import { Business } from "./Business";
import { BusinessId } from "./BusinessId";

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface BusinessRepository {
  create(product: Business): Promise<Business>;
  getAll(pagination?: {
    page: number;
    pageSize: number;
    order: "asc" | "desc";
    filter?: any;
  }): Promise<PaginatedResponse<Business>>;
  getOneById(id: BusinessId): Promise<Business | null>;
  edit(product: Business): Promise<Business>;
  delete(id: BusinessId): Promise<Business | null>;
}
