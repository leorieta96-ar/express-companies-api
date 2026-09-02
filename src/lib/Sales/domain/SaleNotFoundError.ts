export class SaleNotFoundError extends Error {
  constructor(id: string) {
    super(`Sale with id ${id} not found`);
    this.name = "SaleNotFoundError";
  }
}
