import { Sale } from "../../domain/Sale";
import { SaleRepository } from "../../domain/SaleRepository";
import { SaleNotFoundError } from "../../domain/SaleNotFoundError";

export class SaleEdit {
  constructor(private repository: SaleRepository) {}

  async run(sale: Sale): Promise<Sale> {
    const existing = await this.repository.getById(sale.id ?? "");
    if (!existing) throw new SaleNotFoundError(sale.id ?? "");
    const updated = await this.repository.update(sale);
    return updated;
  }
}
