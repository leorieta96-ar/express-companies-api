import { Product } from "../../domain/Product";
import {
  ProductRepository,
  PaginatedResponse,
} from "../../domain/ProductRepository";

export class ProductGetAll {
  constructor(private repository: ProductRepository) {}

  async run(
    page: number = 0,
    pageSize: number = 10,
    order: "asc" | "desc" = "asc",
    filter?: any,
  ): Promise<PaginatedResponse<Product>> {
    // TODO: Validar que los productos devueltos pertenezcan al negocio correspondiente
    return this.repository.getAll({ page, pageSize, order, filter });
  }
}
