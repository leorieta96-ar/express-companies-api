import { Product } from "../../domain/Product";
import { ProductId } from "../../domain/ProductId";
import { ProductNotFoundError } from "../../domain/ProductNotFoundError";
import { ProductRepository } from "../../domain/ProductRepository";

export class ProductDelete {
  constructor(private repository: ProductRepository) {}

  async run(id: string): Promise<Product> {
    const productId = new ProductId(id);
    // TODO: Validar que el producto pertenece al negocio correspondiente antes de eliminar
    const product = await this.repository.delete(productId);

    if (!product) {
      throw new ProductNotFoundError(`Product with id ${id} not found`);
    }

    return product;
  }
}
