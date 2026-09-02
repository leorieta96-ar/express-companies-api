import { Product } from "../../domain/Product";
import { ProductCreatedAt } from "../../domain/ProductCreatedAt";
import { ProductDescription } from "../../domain/ProductDescription";
import { ProductName } from "../../domain/ProductName";
import { ProductPrice } from "../../domain/ProductPrice";
import { ProductCode } from "../../domain/ProductCode";
import { ProductRepository } from "../../domain/ProductRepository";

export class ProductCreate {
  constructor(private repository: ProductRepository) {}

  async run(
    name: string,
    price: number,
    description: string,
    businessId: string,
    stock: number,
    images: string[],
    cost: number,
    code: string,
  ): Promise<Product> {
    // TODO: Validar que el producto se cree bajo un negocio existente
    const product = new Product(
      undefined,
      new ProductName(name),
      new ProductPrice(price),
      new ProductDescription(description),
      businessId,
      stock,
      images,
      cost,
      new ProductCode(code),
      new ProductCreatedAt(),
    );
    return this.repository.create(product);
  }
}
