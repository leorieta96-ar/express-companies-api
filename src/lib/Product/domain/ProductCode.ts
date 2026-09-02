export class ProductCode {
  readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error("Product code cannot be empty");
    }
    if (value.length > 50) {
      throw new Error("Product code cannot exceed 50 characters");
    }
    this.value = value.trim();
  }
}
