import { Business } from "../../domain/Business";
import { BusinessCreatedAt } from "../../domain/BusinessCreatedAt";
import { BusinessDescription } from "../../domain/BusinessDescription";
import { BusinessName } from "../../domain/BusinessName";
import { BusinessRepository } from "../../domain/BusinessRepository";
import { OwnerId } from "../../domain/OwnerId";

export class BusinessCreate {
  constructor(private repository: BusinessRepository) {}

  async run(
    name: string,
    description: string,
    ownerId: string
  ): Promise<Business> {
    const product = new Business(
      undefined,
      new BusinessName(name),
      new BusinessDescription(description),
      new OwnerId(ownerId),
      new BusinessCreatedAt()
    );

    return this.repository.create(product);
  }
}
