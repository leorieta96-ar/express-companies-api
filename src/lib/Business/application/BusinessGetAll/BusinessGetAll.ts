import { Business } from "../../domain/Business";
import { BusinessRepository } from "../../domain/BusinessRepository";

export class BusinessGetAll {
  constructor(private repository: BusinessRepository) {}

  async run(): Promise<Business[]> {
    // TODO: solo puede hacer el super admin
    return this.repository.getAll();
  }
}
