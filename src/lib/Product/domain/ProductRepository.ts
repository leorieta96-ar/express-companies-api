import { Product } from "./Product";
import { ProductId } from "./ProductId";

export interface ProductRepository {
  create(product: Product): Promise<Product>;
  getAll(): Promise<Product[]>;
  getOneById(id: ProductId): Promise<Product | null>;
  edit(product: Product): Promise<Product>;
  delete(id: ProductId): Promise<Product | null>;
}
