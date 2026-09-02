import { NextFunction, Request, Response } from "express";
import { ServiceContainer } from "../../Shared/infrastructure/ServiceContainer";
import { ProductNotFoundError } from "../domain/ProductNotFoundError";
import { AuthenticatedRequest } from "../../Shared/infrastructure/roleAuthMiddleware";

export class ExpressProductController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        page = 0,
        pageSize = 10,
        order = "asc",
        filter,
      } = req.pagination ?? {};
      const result = await ServiceContainer.product.getAll.run(
        page,
        pageSize,
        order,
        filter,
      );

      return res.status(200).json({
        data: result.data.map((product) => product.mapToPrimitives()),
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOneById(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await ServiceContainer.product.getOneById.run(
        req.params.id,
      );

      return res.json(product.mapToPrimitives()).status(200);
    } catch (error) {
      if (error instanceof ProductNotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      next(error);
    }
  }

  async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { name, price, description, stock, images, cost, code } =
        req.body as {
          name: string;
          price: number;
          description: string;
          stock: number;
          images: string[];
          cost: number;
          code: string;
        };
      // businessId viene del usuario autenticado
      const businessId = req.user?.businessId;
      if (!businessId) {
        return res.status(401).json({ error: "User not authenticated" });
      }
      const product = await ServiceContainer.product.create.run(
        name,
        price,
        description,
        businessId,
        stock,
        images,
        cost,
        code,
      );

      return res.status(201).send(product.mapToPrimitives());
    } catch (error) {
      next(error);
    }
  }

  async edit(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { name, price, description, stock, images, cost, code } = req.body as {
        name: string;
        price: number;
        description: string;
        stock: number;
        images: string[];
        cost: number;
        code: string;
      };
      const product = await ServiceContainer.product.edit.run(
        id,
        name,
        price,
        description,
        stock,
        images,
        cost,
        code,
      );

      return res.status(200).send(product.mapToPrimitives());
    } catch (error) {
      if (error instanceof ProductNotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      next(error);
    }
  }

  async delete(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const product = await ServiceContainer.product.delete.run(req.params.id);

      return res.status(200).send(product.mapToPrimitives());
    } catch (error) {
      if (error instanceof ProductNotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      next(error);
    }
  }
}
