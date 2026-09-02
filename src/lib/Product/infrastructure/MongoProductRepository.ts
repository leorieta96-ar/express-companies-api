import {
  ProductRepository,
  PaginatedResponse,
} from "../domain/ProductRepository";
import { Product } from "../domain/Product";
import { ProductId } from "../domain/ProductId";
import { ProductName } from "../domain/ProductName";
import { ProductPrice } from "../domain/ProductPrice";
import { ProductDescription } from "../domain/ProductDescription";
import { ProductCreatedAt } from "../domain/ProductCreatedAt";
import { ProductCode } from "../domain/ProductCode";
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
      code: product.code.value,
      created_at: product.createdAt?.value ?? Date.now().toString(),
    });
    return this.mapToDomain(await newProduct.save());
  }

  async getAll(pagination?: {
    page: number;
    pageSize: number;
    order: "asc" | "desc";
    filter?: any;
  }): Promise<PaginatedResponse<Product>> {
    const page = pagination?.page ?? 0;
    const pageSize = pagination?.pageSize ?? 10;
    const order = pagination?.order === "desc" ? -1 : 1;
    let query: any = {};
    if (pagination?.filter) {
      const filter = pagination.filter;
      if (typeof filter === "object") {
        // Usar el objeto directamente como query
        query = { ...filter };
      } else if (typeof filter === "string") {
        if (filter.includes(",") && !filter.includes(" ")) {
          // Tratar como IDs
          const ids = filter.split(",").map((id) => id.trim());
          query._id = { $in: ids };
        } else {
          // Tratar como texto
          query.$or = [
            { name: { $regex: filter, $options: "i" } },
            { description: { $regex: filter, $options: "i" } },
          ];
        }
      }
    }
    const total = await ProductModel.countDocuments(query);
    const products = await ProductModel.find(query)
      .sort({ created_at: order })
      .skip(page * pageSize)
      .limit(pageSize);
    const totalPages = Math.ceil(total / pageSize);
    return {
      data: products.map((product) => this.mapToDomain(product)),
      pagination: {
        page,
        pageSize,
        total,
        totalPages,
      },
    };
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
        code: product.code.value,
        created_at: product.createdAt?.value ?? Date.now().toString(),
      },
      { new: true },
    );

    if (!updatedProduct) {
      throw new Error("Product not found for update");
    }

    return this.mapToDomain(updatedProduct);
  }

  async delete(id: ProductId): Promise<Product | null> {
    const product = await ProductModel.findOneAndDelete(
      { _id: id.value },
      { returnDocument: "before" },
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
      new ProductCode(product.code),
      new ProductCreatedAt(product.created_at),
    );
  }
}
