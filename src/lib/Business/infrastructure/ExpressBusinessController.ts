import { NextFunction, Request, Response } from "express";
import { ServiceContainer } from "../../Shared/infrastructure/ServiceContainer";
import { BusinessNotFoundError } from "../domain/BusinessNotFoundError";

export class ExpressBusinessController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        page = 0,
        pageSize = 10,
        order = "asc",
        filter,
      } = req.pagination ?? {};
      const result = await ServiceContainer.business.getAll.run(
        page,
        pageSize,
        order,
        filter,
      );

      return res.status(200).json({
        data: result.data.map((business) => business.mapToPrimitives()),
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOneById(req: Request, res: Response, next: NextFunction) {
    try {
      const business = await ServiceContainer.business.getOneById.run(
        req.params.id,
      );

      return res.json(business.mapToPrimitives()).status(200);
    } catch (error) {
      if (error instanceof BusinessNotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, ownerId, description } = req.body as {
        name: string;
        ownerId?: string;
        description: string;
      };
      const business = await ServiceContainer.business.create.run(
        name,
        description,
        ownerId,
      );

      return res.status(201).json(business.mapToPrimitives());
    } catch (error) {
      next(error);
    }
  }

  async edit(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { name, description } = req.body as {
        name: string;
        price: number;
        description: string;
      };
      const business = await ServiceContainer.business.edit.run(
        id,
        name,
        description,
      );

      return res.status(201).json(business.mapToPrimitives());
    } catch (error) {
      if (error instanceof BusinessNotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const business = await ServiceContainer.business.delete.run(
        req.params.id,
      );

      return res.status(200).send(business.mapToPrimitives());
    } catch (error) {
      if (error instanceof BusinessNotFoundError) {
        return res.status(404).json({ message: error.message });
      }

      next(error);
    }
  }
}
