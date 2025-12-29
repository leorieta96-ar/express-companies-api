import { UserCreatedAt } from "./UserCreatedAt";
import { UserEmail } from "./UserEmail";
import { UserId } from "./UserId";
import { UserName } from "./UserName";

export class User {
  id?: UserId;
  name: UserName;
  email: UserEmail;
  createdAt?: UserCreatedAt;
  pass?: String;
  businessId?: string;
  role?: 'admin' | 'employed';

  constructor(
    id: UserId | undefined,
    name: UserName,
    email: UserEmail,
    createdAt?: UserCreatedAt | undefined,
    pass?: String,
    businessId?: string,
    role?: 'admin' | 'employed',
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.createdAt = createdAt;
    this.pass = pass!!;
    this.businessId = businessId;
    this.role = role;
  }

  public nameAndEmail() {
    return `${this.name} - ${this.email}`;
  }

  public mapToPrimitives() {
    return {
      id: this.id?.value,
      name: this.name.value,
      email: this.email.value,
      createdAt: this.createdAt?.value,
      pass: this.pass,
      businessId: this.businessId,
      role: this.role,
    };
  }
}
