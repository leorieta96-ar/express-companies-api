import { Business } from "./Business";
import { BusinessId } from "./BusinessId";

export interface BusinessRepository {
  create(product: Business): Promise<Business>;
  getAll(): Promise<Business[]>;
  getOneById(id: BusinessId): Promise<Business | null>;
  edit(product: Business): Promise<Business>;
  delete(id: BusinessId): Promise<Business | null>;
}
