import { SaleRepository } from "../../domain/SaleRepository";
import { SaleNotFoundError } from "../../domain/SaleNotFoundError";

export class SaleDelete {
  constructor(private repository: SaleRepository) {}

  async run(id: string) {
    const existing = await this.repository.getById(id);
    if (!existing) throw new SaleNotFoundError(id);
    return this.repository.delete(id);
  }
}
