export class SaleItem {
  productId: string;
  productNameSnapshot: string;
  productPriceSnapshot: number;
  quantity: number;
  subtotal: number;

  constructor(
    productId: string,
    productNameSnapshot: string,
    productPriceSnapshot: number,
    quantity: number,
  ) {
    this.productId = productId;
    this.productNameSnapshot = productNameSnapshot;
    this.productPriceSnapshot = productPriceSnapshot;
    this.quantity = quantity;
    this.subtotal = this.productPriceSnapshot * this.quantity;
  }

  public mapToPrimitives() {
    return {
      productId: this.productId,
      productNameSnapshot: this.productNameSnapshot,
      productPriceSnapshot: this.productPriceSnapshot,
      quantity: this.quantity,
      subtotal: this.subtotal,
    };
  }
}
