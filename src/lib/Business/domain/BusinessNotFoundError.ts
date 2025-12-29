export class BusinessNotFoundError extends Error {
  constructor(message: string = "Business not found") {
    super(message);
    this.name = "BusinessNotFoundError";
  }
}
