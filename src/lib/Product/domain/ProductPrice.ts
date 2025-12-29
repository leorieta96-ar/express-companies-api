export class ProductPrice {
  value: number;

  constructor(value: number) {
    this.value = value;
    this.ensureIsValid();
  }

  private ensureIsValid() {
    if (this.value < 0) {
      throw new Error("ProductPrice must be a positive number");
    }
    if (this.value > 999999.99) {
      throw new Error("ProductPrice must be less than 999999.99");
    }
  }

  public getFormattedPrice(): string {
    return `$${this.value.toFixed(2)}`;
  }
}
