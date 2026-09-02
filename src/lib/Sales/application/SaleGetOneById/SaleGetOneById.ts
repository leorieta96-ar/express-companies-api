import { Sale } from "../../domain/Sale";
import { SaleRepository } from "../../domain/SaleRepository";
import { SaleNotFoundError } from "../../domain/SaleNotFoundError";

export class SaleGetOneById {
  constructor(private repository: SaleRepository) {}

  async run(id: string): Promise<Sale> {
    const sale = await this.repository.getById(id);
    if (!sale) throw new SaleNotFoundError(id);
    return sale;
  }
}
