import { Sale } from "./Sale";

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface SaleFindOptions {
  businessId?: string;
  sellerId?: string;
  page?: number;
  pageSize?: number;
  filter?: any;
  order?: "asc" | "desc";
}

export interface SaleRepository {
  save(sale: Sale): Promise<Sale>;
  getById(id: string): Promise<Sale | null>;
  getAll(pagination?: { page: number; pageSize: number; order: "asc" | "desc"; filter?: any }): Promise<PaginatedResponse<Sale>>;
  delete(id: string): Promise<Sale | null>;
  update(sale: Sale): Promise<Sale>;
}
