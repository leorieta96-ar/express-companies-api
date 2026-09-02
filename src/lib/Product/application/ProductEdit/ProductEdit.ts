import { Product } from "../../domain/Product";
import { ProductDescription } from "../../domain/ProductDescription";
import { ProductId } from "../../domain/ProductId";
import { ProductName } from "../../domain/ProductName";
import { ProductNotFoundError } from "../../domain/ProductNotFoundError";
import { ProductPrice } from "../../domain/ProductPrice";
import { ProductCode } from "../../domain/ProductCode";
import { ProductRepository } from "../../domain/ProductRepository";

export class ProductEdit {
  constructor(private repository: ProductRepository) {}

  async run(
    id: string,
    name: string,
    price: number,
    description: string,
    stock: number,
    images: string[],
    cost: number,
    code: string,
  ): Promise<Product> {
    const productId = new ProductId(id);
    const existingProduct = await this.repository.getOneById(productId);
    // TODO: Validar que el producto pertenece al negocio correspondiente
    if (!existingProduct) {
      throw new ProductNotFoundError(`Product with id ${id} not found`);
    }
    const updatedProduct = new Product(
      productId,
      new ProductName(name),
      new ProductPrice(price),
      new ProductDescription(description),
      existingProduct.businessId,
      stock,
      images,
      cost,
      new ProductCode(code),
      existingProduct.createdAt,
    );
    return this.repository.edit(updatedProduct);
  }
}
