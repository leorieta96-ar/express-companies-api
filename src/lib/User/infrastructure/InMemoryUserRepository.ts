import { User } from "../domain/User";
import { UserId } from "../domain/UserId";
import { UserRepository, PaginatedResponse } from "../domain/UserRepository";

export class InMemoryUserRepository implements UserRepository {
  getOne(user: Partial<User>): Promise<User | null> {
    throw new Error("Method not implemented.");
  }
  private users: User[] = [];

  async create(user: User): Promise<User> {
    this.users.push(user);
    return user;
  }

  async getAll(pagination?: {
    page: number;
    pageSize: number;
    order: "asc" | "desc";
    filter?: any;
  }): Promise<PaginatedResponse<User>> {
    let result = [...this.users];
    if (pagination?.filter) {
      const filter = pagination.filter;
      if (typeof filter === "object" && filter._id) {
        // Filtro por IDs desde objeto
        const ids = Array.isArray(filter._id) ? filter._id : [filter._id];
        result = result.filter((user) => ids.includes(user.id!.value));
      } else if (typeof filter === "string") {
        if (filter.includes(",") && !filter.includes(" ")) {
          // Tratar como IDs
          const ids = filter.split(",").map((id) => id.trim());
          result = result.filter((user) => ids.includes(user.id!.value));
        } else {
          // Tratar como texto
          result = result.filter(
            (user) =>
              user.name.value.toLowerCase().includes(filter.toLowerCase()) ||
              user.email.value.toLowerCase().includes(filter.toLowerCase()),
          );
        }
      }
      // Para otros filtros objeto, podrías agregar lógica adicional si es necesario
    }
    if (pagination?.order === "desc") {
      result = result.reverse();
    }
    const page = pagination?.page ?? 0;
    const pageSize = pagination?.pageSize ?? 10;
    const start = page * pageSize;
    const end = start + pageSize;
    const data = result.slice(start, end);
    const total = result.length;
    const totalPages = Math.ceil(total / pageSize);
    return {
      data,
      pagination: {
        page,
        pageSize,
        total,
        totalPages,
      },
    };
  }

  async getOneById(id: UserId): Promise<User | null> {
    return this.users.find((user) => user.id!!.value === id.value) || null;
  }

  async edit(user: User): Promise<User> {
    const index = this.users.findIndex((u) => u.id!!.value == user.id!!.value);
    this.users[index] = user;
    return user;
  }

  async delete(id: UserId): Promise<User> {
    this.users = this.users.filter((user) => user.id!!.value !== id.value);
    return this.users[0];
  }
}
