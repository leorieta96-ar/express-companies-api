import { ProductRepository } from "../domain/ProductRepository";
import { Product } from "../domain/Product";
import { ProductId } from "../domain/ProductId";
import { ProductName } from "../domain/ProductName";
import { ProductPrice } from "../domain/ProductPrice";
import { ProductDescription } from "../domain/ProductDescription";
import { ProductCreatedAt } from "../domain/ProductCreatedAt";
import { ProductModel } from "./ProductModel";

export class MongoProductRepository implements ProductRepository {
  async create(product: Product): Promise<Product> {
    const newProduct = new ProductModel({
      name: product.name.value,
      price: product.price.value,
      description: product.description.value,
      businessId: product.businessId,
      stock: product.stock,
      images: product.images,
      cost: product.cost,
      created_at: product.createdAt?.value ?? Date.now().toString(),
    });
    return this.mapToDomain(await newProduct.save());
  }

  async getAll(): Promise<Product[]> {
    const products = await ProductModel.find();
    return products.map((product) => this.mapToDomain(product));
  }

  async getOneById(id: ProductId): Promise<Product | null> {
    const product = await ProductModel.findById(id.value, {}, {});

    if (!product) {
      return null;
    }

    return this.mapToDomain(product);
  }

  async edit(product: Product): Promise<Product> {
    const updatedProduct = await ProductModel.findByIdAndUpdate(
      product.id!!.value,
      {
        name: product.name.value,
        price: product.price.value,
        description: product.description.value,
        businessId: product.businessId,
        stock: product.stock,
        images: product.images,
        cost: product.cost,
        created_at: product.createdAt?.value ?? Date.now().toString(),
      },
      { new: true }
    );

    if (!updatedProduct) {
      throw new Error("Product not found for update");
    }

    return this.mapToDomain(updatedProduct);
  }

  async delete(id: ProductId): Promise<Product | null> {
    const product = await ProductModel.findOneAndDelete(
      { _id: id.value },
      { returnDocument: "before" }
    );
    if (!product) {
      return null;
    }
    return this.mapToDomain(product);
  }

  private mapToDomain(product: any): Product {
    return new Product(
      product._id ? new ProductId(product._id.toString()) : undefined,
      new ProductName(product.name),
      new ProductPrice(product.price),
      new ProductDescription(product.description),
      product.businessId,
      product.stock,
      product.images,
      product.cost,
      new ProductCreatedAt(product.created_at)
    );
  }
}
