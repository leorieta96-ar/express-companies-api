import {
  BusinessRepository,
  PaginatedResponse,
} from "../domain/BusinessRepository";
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
      ownerId: business.ownerId?.value,
    });
    return this.mapToDomain(await newBusiness.save());
  }

  async getAll(pagination?: {
    page: number;
    pageSize: number;
    order: "asc" | "desc";
    filter?: any;
  }): Promise<PaginatedResponse<Business>> {
    const page = pagination?.page ?? 0;
    const pageSize = pagination?.pageSize ?? 10;
    const order = pagination?.order === "desc" ? -1 : 1;
    let query: any = {};
    if (pagination?.filter) {
      const filter = pagination.filter;
      if (typeof filter === "object") {
        // Usar el objeto directamente como query
        query = { ...filter };
      } else if (typeof filter === "string") {
        if (filter.includes(",") && !filter.includes(" ")) {
          // Tratar como IDs
          const ids = filter.split(",").map((id) => id.trim());
          query._id = { $in: ids };
        } else {
          // Tratar como texto
          query.$or = [
            { name: { $regex: filter, $options: "i" } },
            { description: { $regex: filter, $options: "i" } },
          ];
        }
      }
    }
    const total = await BusinessModel.countDocuments(query);
    const businesss = await BusinessModel.find(query)
      .sort({ created_at: order })
      .skip(page * pageSize)
      .limit(pageSize);
    const totalPages = Math.ceil(total / pageSize);
    return {
      data: businesss.map((business) => this.mapToDomain(business)),
      pagination: {
        page,
        pageSize,
        total,
        totalPages,
      },
    };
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
        ownerId: business.ownerId?.value,
      },
      { new: true },
    );

    if (!updatedBusiness) {
      throw new Error("Business not found for update");
    }

    return this.mapToDomain(updatedBusiness);
  }

  async delete(id: BusinessId): Promise<Business | null> {
    const business = await BusinessModel.findOneAndDelete(
      { _id: id.value },
      { returnDocument: "before" },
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
      business.ownerId ? new OwnerId(business.ownerId) : undefined,
      new BusinessCreatedAt(business.created_at),
    );
  }
}
