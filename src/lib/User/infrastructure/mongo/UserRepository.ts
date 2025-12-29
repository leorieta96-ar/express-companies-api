import { UserRepository } from "../../domain/UserRepository";
import { User } from "../../domain/User";
import { UserId } from "../../domain/UserId";
import { UserName } from "../../domain/UserName";
import { UserEmail } from "../../domain/UserEmail";
import { UserCreatedAt } from "../../domain/UserCreatedAt";
import { UserModel } from "./UserModel";

export class MongooseUserRepository implements UserRepository {
  async create(user: User): Promise<User> {
    const newUser = new UserModel({
      name: user.name.value,
      email: user.email.value,
      pass: user.pass,
      businessId: user.businessId,
      role: user.role,
    });
    return this.mapToDomain(await newUser.save());
  }

  async getAll(pagination?: { page: number; pageSize: number; order: "asc" | "desc" }): Promise<User[]> {
    const page = pagination?.page ?? 0;
    const pageSize = pagination?.pageSize ?? 10;
    const order = pagination?.order === "desc" ? -1 : 1;
    const users = await UserModel.find()
      .sort({ created_at: order })
      .skip(page * pageSize)
      .limit(pageSize);
    return users.map((user) => this.mapToDomain(user));
  }

  async getOneById(id: UserId): Promise<User | null> {
    const user = await UserModel.findById(id.value, {}, {});

    if (!user) {
      return null;
    }

    return this.mapToDomain(user);
  }

  async getOne({ email, name }: Partial<User>): Promise<User | null> {
    const user = await UserModel.findOne({
      ...(email && { email: email?.value }),
      ...(name && { name: name?.value }),
    });
    if (!user) {
      return null;
    }
    return this.mapToDomainWithHash(user);
  }

  async edit(user: User): Promise<User> {
    const update: any = {};
    if (user.name) update.name = user.name.value;
    if (user.email) update.email = user.email.value;
    if (user.businessId) update.businessId = user.businessId;
    if (user.role) update.role = user.role;
    return this.mapToDomain(
      await UserModel.findOneAndUpdate(
        { _id: user.id!!.value },
        update,
        { new: true }
      )
    );
  }

  async delete(id: UserId): Promise<User | null> {
    const user = await UserModel.findOneAndDelete(
      { _id: id.value },
      { returnDocument: "before" }
    );
    if (!user) {
      return null;
    }
    return this.mapToDomain(user);
  }

  private mapToDomain(user: any): User {
    return new User(
      new UserId(user.id ?? user._id?.toString()),
      new UserName(user.name),
      new UserEmail(user.email),
      new UserCreatedAt(user.created_at),
      user.pass,
      user.businessId?.toString(),
      user.role
    );
  }

  private mapToDomainWithHash(user: any): User {
    return new User(
      new UserId(user.id ?? user._id?.toString()),
      new UserName(user.name),
      new UserEmail(user.email),
      new UserCreatedAt(user.created_at),
      user.pass,
      user.businessId?.toString(),
      user.role
    );
  }
}
