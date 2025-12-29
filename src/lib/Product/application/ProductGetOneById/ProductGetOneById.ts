import { Product } from "../../domain/Product";
import { ProductId } from "../../domain/ProductId";
import { ProductNotFoundError } from "../../domain/ProductNotFoundError";
import { ProductRepository } from "../../domain/ProductRepository";

export class ProductGetOneById {
  constructor(private repository: ProductRepository) {}

  async run(id: string): Promise<Product> {
    const productId = new ProductId(id);
    const product = await this.repository.getOneById(productId);

    // TODO: Validar que el producto pertenece al negocio correspondiente
    if (!product) {
      throw new ProductNotFoundError(`Product with id ${id} not found`);
    }

    return product;
  }
}
