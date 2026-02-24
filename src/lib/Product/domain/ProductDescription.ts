export class ProductDescription {
  value: string;

  constructor(value: string) {
    this.value = value;
    this.ensureIsValid();
  }

  private ensureIsValid() {
    if (this.value.length > 500) {
      throw new Error(
        "ProductDescription must be less than 500 characters long",
      );
    }
  }
}
