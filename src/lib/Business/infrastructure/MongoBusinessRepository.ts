import { BusinessRepository } from "../domain/BusinessRepository";
import { Business } from "../domain/Business";
import { BusinessId } from "../domain/BusinessId";
import { BusinessName } from "../domain/BusinessName";
import { BusinessDescription } from "../domain/BusinessDescription";
import { BusinessCreatedAt } from "../domain/BusinessCreatedAt";
import { BusinessModel } from "./BusinessModel";
import { OwnerId } from "../domain/OwnerId";

export class MongoBusinessRepository implements BusinessRepository {
  async create(business: Business): Promise<Business> {
    const newBusiness = new BusinessModel({
      name: business.name.value,
      description: business.description.value,
    });
    return this.mapToDomain(await newBusiness.save());
  }

  async getAll(): Promise<Business[]> {
    const businesss = await BusinessModel.find();
    return businesss.map((business) => this.mapToDomain(business));
  }

  async getOneById(id: BusinessId): Promise<Business | null> {
    const business = await BusinessModel.findById(id.value, {}, {});

    if (!business) {
      return null;
    }

    return this.mapToDomain(business);
  }

  async edit(business: Business): Promise<Business> {
    const updatedBusiness = await BusinessModel.findByIdAndUpdate(
      business.id!!.value,
      {
        name: business.name.value,
        description: business.description.value,
      },
      { new: true }
    );

    if (!updatedBusiness) {
      throw new Error("Business not found for update");
    }

    return this.mapToDomain(updatedBusiness);
  }

  async delete(id: BusinessId): Promise<Business | null> {
    const business = await BusinessModel.findOneAndDelete(
      { _id: id.value },
      { returnDocument: "before" }
    );
    if (!business) {
      return null;
    }
    return this.mapToDomain(business);
  }

  private mapToDomain(business: any): Business {
    return new Business(
      new BusinessId(business.id),
      new BusinessName(business.name),
      new BusinessDescription(business.description),
      new OwnerId(business.ownerId),
      new BusinessCreatedAt(new Date(business.created_at))
    );
  }
}
