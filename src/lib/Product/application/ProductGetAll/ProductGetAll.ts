import { Product } from "../../domain/Product";
import { ProductRepository } from "../../domain/ProductRepository";

export class ProductGetAll {
  constructor(private repository: ProductRepository) {}

  async run(): Promise<Product[]> {
    // TODO: Validar que los productos devueltos pertenezcan al negocio correspondiente
    return this.repository.getAll();
  }
}
