import { Sale } from "../../domain/Sale";
import { SaleRepository } from "../../domain/SaleRepository";

export class SaleGetAll {
  constructor(private repository: SaleRepository) {}

  async run(
    page: number = 0,
    pageSize: number = 10,
    order: "asc" | "desc" = "asc",
    filter?: any,
  ) {
    return this.repository.getAll({ page, pageSize, order, filter });
  }
}
