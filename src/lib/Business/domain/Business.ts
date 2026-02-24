import { BusinessCreatedAt } from "./BusinessCreatedAt";
import { BusinessDescription } from "./BusinessDescription";
import { BusinessId } from "./BusinessId";
import { OwnerId } from "./OwnerId";
import { BusinessName } from "./BusinessName";

export class Business {
  id?: BusinessId;
  name: BusinessName;
  description: BusinessDescription;
  ownerId?: OwnerId;
  createdAt?: BusinessCreatedAt;

  constructor(
    id: BusinessId | undefined,
    name: BusinessName,
    description: BusinessDescription,
    ownerId?: OwnerId,
    createdAt?: BusinessCreatedAt | undefined,
  ) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.ownerId = ownerId;
    this.createdAt = createdAt;
  }

  public mapToPrimitives() {
    return {
      id: this.id?.value,
      name: this.name.value,
      description: this.description.value,
      ownerId: this.ownerId?.value,
      createdAt: this.createdAt?.value,
    };
  }
}
