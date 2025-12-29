import { Business } from "../../domain/Business";
import { BusinessId } from "../../domain/BusinessId";
import { BusinessNotFoundError } from "../../domain/BusinessNotFoundError";
import { BusinessRepository } from "../../domain/BusinessRepository";

export class BusinessGetOneById {
  constructor(private repository: BusinessRepository) {}

  async run(id: string): Promise<Business> {
    const productId = new BusinessId(id);
    const product = await this.repository.getOneById(productId);

    // TODO: Validar que el producto pertenece al negocio correspondiente
    if (!product) {
      throw new BusinessNotFoundError(`Business with id ${id} not found`);
    }

    return product;
  }
}
