import { Sale } from "../../domain/Sale";
import { SaleRepository } from "../../domain/SaleRepository";

export class SaleCreate {
  constructor(private repository: SaleRepository) {}

  async run(sale: Sale): Promise<Sale> {
    const saved = await this.repository.save(sale);
    return saved;
  }
}
