import { Business } from "../../domain/Business";
import { BusinessDescription } from "../../domain/BusinessDescription";
import { BusinessId } from "../../domain/BusinessId";
import { BusinessName } from "../../domain/BusinessName";
import { BusinessNotFoundError } from "../../domain/BusinessNotFoundError";
import { BusinessRepository } from "../../domain/BusinessRepository";

export class BusinessEdit {
  constructor(private repository: BusinessRepository) {}

  async run(
    id: string,
    name: string,
    description: string
  ): Promise<Business> {
    const productId = new BusinessId(id);

    const existingBusiness = await this.repository.getOneById(productId);

    if (!existingBusiness) {
      throw new BusinessNotFoundError(`Business with id ${id} not found`);
    }

    const updatedBusiness = new Business(
      productId,
      new BusinessName(name),
      new BusinessDescription(description),
      existingBusiness.ownerId,
      existingBusiness.createdAt
    );

    return this.repository.edit(updatedBusiness);
  }
}
