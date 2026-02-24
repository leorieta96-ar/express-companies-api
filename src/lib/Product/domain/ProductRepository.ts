import { Product } from "./Product";
import { ProductId } from "./ProductId";

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface ProductRepository {
  create(product: Product): Promise<Product>;
  getAll(pagination?: {
    page: number;
    pageSize: number;
    order: "asc" | "desc";
    filter?: any;
  }): Promise<PaginatedResponse<Product>>;
  getOneById(id: ProductId): Promise<Product | null>;
  edit(product: Product): Promise<Product>;
  delete(id: ProductId): Promise<Product | null>;
}
