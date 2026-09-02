import { NextFunction, Request, Response } from "express";
import { MongoSaleRepository } from "./MongoSaleRepository";
import { MongoPaymentRepository } from "./MongoPaymentRepository";
import { SaleItem } from "../domain/SaleItem";
import { Sale } from "../domain/Sale";
import { SaleCreate } from "../application/SaleCreate/SaleCreate";
import { SaleGetAll } from "../application/SaleGetAll/SaleGetAll";
import { SaleGetOneById } from "../application/SaleGetOneById/SaleGetOneById";

const saleRepo = new MongoSaleRepository();
const paymentRepo = new MongoPaymentRepository();
const saleCreate = new SaleCreate(saleRepo);
const saleGetAll = new SaleGetAll(saleRepo);
const saleGetOne = new SaleGetOneById(saleRepo);

export class ExpressSaleController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { page = 0, pageSize = 10, order = "asc", filter } = req.pagination ?? {};
      const result = await saleGetAll.run(page, pageSize, order, filter);
      return res.status(200).json({ data: result.data.map((s: any) => s.mapToPrimitives()), pagination: result.pagination });
    } catch (error) {
      next(error);
    }
  }

  async getOneById(req: Request, res: Response, next: NextFunction) {
    try {
      const sale = await saleGetOne.run(req.params.id);
      return res.status(200).json(sale.mapToPrimitives());
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { businessId, sellerId, client, items, currency, tax, discount, paymentMethod, notes } = req.body as any;
      const saleItems = (items || []).map((i: any) => new SaleItem(i.productId, i.productNameSnapshot ?? i.name, i.productPriceSnapshot ?? i.price, i.quantity));
      const sale = new Sale(businessId, saleItems, currency ?? "USD", sellerId, client, tax ?? 0, discount ?? 0, paymentMethod, notes);
      const saved = await saleCreate.run(sale);
      return res.status(201).json(saved.mapToPrimitives());
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await saleRepo.delete(req.params.id);
      return res.status(200).json({ success: true });
    } catch (error) {
      next(error);
    }
  }

  async getPayments(req: Request, res: Response, next: NextFunction) {
    try {
      const payment = await paymentRepo.findBySaleId(req.params.id);
      if (!payment) return res.status(200).json({ data: null });
      return res.status(200).json({ data: payment.mapToPrimitives() });
    } catch (error) {
      next(error);
    }
  }
}
