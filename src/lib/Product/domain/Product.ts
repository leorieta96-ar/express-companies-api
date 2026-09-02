import { ProductCreatedAt } from "./ProductCreatedAt";
import { ProductDescription } from "./ProductDescription";
import { ProductId } from "./ProductId";
import { ProductName } from "./ProductName";
import { ProductPrice } from "./ProductPrice";
import { ProductCode } from "./ProductCode";

export class Product {
  id?: ProductId;
  name: ProductName;
  price: ProductPrice;
  description: ProductDescription;
  businessId: string;
  stock: number;
  images: string[];
  cost: number;
  code: ProductCode;
  createdAt?: ProductCreatedAt;

  constructor(
    id: ProductId | undefined,
    name: ProductName,
    price: ProductPrice,
    description: ProductDescription,
    businessId: string,
    stock: number,
    images: string[],
    cost: number,
    code: ProductCode,
    createdAt?: ProductCreatedAt | undefined,
  ) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.description = description;
    this.businessId = businessId;
    this.stock = stock;
    this.images = images;
    this.cost = cost;
    this.code = code;
    this.createdAt = createdAt;
  }

  public getFormattedPrice(): string {
    return this.price.getFormattedPrice();
  }

  public nameAndPrice(): string {
    return `${this.name.value} - ${this.getFormattedPrice()}`;
  }

  public mapToPrimitives() {
    return {
      id: this.id?.value,
      name: this.name.value,
      price: this.price.value,
      description: this.description.value,
      businessId: this.businessId,
      stock: this.stock,
      images: this.images,
      cost: this.cost,
      code: this.code.value,
      createdAt: this.createdAt?.value,
    };
  }
}
