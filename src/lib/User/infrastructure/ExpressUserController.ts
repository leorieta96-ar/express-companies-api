import { NextFunction, Request, Response } from "express";
import { ServiceContainer } from "../../Shared/infrastructure/ServiceContainer";
import { UserNotFoundError } from "../domain/UserNotFoundError";

export class ExpressUserController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      // Obtener paginación desde req.pagination (middleware)
      const { page = 0, pageSize = 10, order = "asc" } = req.pagination ?? {};
      // Pasar los parámetros al caso de uso (ajusta ServiceContainer si es necesario)
      const users = await ServiceContainer.user.getAll.run(page, pageSize, order);
      return res.status(200).json(users.map((user) => user.mapToPrimitives()));
    } catch (error) {
      next(error);
    }
  }

  async getOneById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await ServiceContainer.user.getOneById.run(req.params.id);

      return res.json(user.mapToPrimitives()).status(200);
    } catch (error) {
      if (error instanceof UserNotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, pass, businessId, role } = req.body as {
        name: string;
        email: string;
        pass: string;
        businessId: string;
        role: "admin" | "employed";
      };
      const user = await ServiceContainer.user.create.run(
        name,
        email,
        pass,
        businessId,
        role
      );
      return res.status(201).send(user.mapToPrimitives());
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, pass } = req.body as {
        email: string;
        pass: string;
      };
      const token = await ServiceContainer.user.login.run(email, pass);
      return res.status(201).send({ token });
    } catch (error) {
      next(error);
    }
  }

  async edit(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { name, email, createdAt, businessId, role } = req.body as {
        name: string;
        email: string;
        createdAt: string;
        businessId?: string;
        role?: "admin" | "employed";
      };
      await ServiceContainer.user.edit.run(
        id,
        name,
        email,
        new Date(createdAt),
        businessId,
        role
      );
      return res.status(204).send();
    } catch (error) {
      if (error instanceof UserNotFoundError) {
        return res.status(404).json({ message: error.message });
      }
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await ServiceContainer.user.delete.run(req.params.id);

      return res.status(204).send(user);
    } catch (error) {
      if (error instanceof UserNotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      next(error);
    }
  }
}
