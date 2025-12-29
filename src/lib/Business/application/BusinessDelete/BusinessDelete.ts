import { Business } from "../../domain/Business";
import { BusinessId } from "../../domain/BusinessId";
import { BusinessNotFoundError } from "../../domain/BusinessNotFoundError";
import { BusinessRepository } from "../../domain/BusinessRepository";

export class BusinessDelete {
  constructor(private repository: BusinessRepository) {}

  async run(id: string): Promise<Business> {
    const productId = new BusinessId(id);
    // TODO: Borrado logico: Validar que el negocio pertenece al usuario antes de eliminar
    const product = await this.repository.delete(productId);

    if (!product) {
      throw new BusinessNotFoundError(`Business with id ${id} not found`);
    }

    return product;
  }
}
