import { SaleRepository } from "../domain/SaleRepository";
import { Sale } from "../domain/Sale";
import { SaleItem } from "../domain/SaleItem";
import { SaleModel } from "./SaleModel";

export class MongoSaleRepository implements SaleRepository {
  async save(sale: Sale): Promise<Sale> {
    const doc = new SaleModel({
      businessId: sale.businessId,
      sellerId: sale.sellerId,
      client: sale.client,
      items: sale.items.map((i) => i.mapToPrimitives()),
      subtotal: sale.subtotal,
      tax: sale.tax,
      discount: sale.discount,
      total: sale.total,
      currency: sale.currency,
      status: sale.status,
      paymentMethod: sale.paymentMethod,
      notes: sale.notes,
      created_at: sale.createdAt ?? Date.now().toString(),
    });

    const saved = await doc.save();
    // Map saved document to domain entity (keeps ID handling consistent)
    return this.mapToDomain(saved);
  }

  async getById(id: string): Promise<Sale | null> {
    const sale = await SaleModel.findById(id);
    if (!sale) return null;
    return this.mapToDomain(sale);
  }

  async getAll(pagination?: { page: number; pageSize: number; order: "asc" | "desc"; filter?: any }): Promise<any> {
    const page = pagination?.page ?? 0;
    const pageSize = pagination?.pageSize ?? 10;
    const order = pagination?.order === "desc" ? -1 : 1;
    let query: any = {};
    if (pagination?.filter) {
      const filter = pagination.filter;
      if (typeof filter === "object") query = { ...query, ...filter };
      else if (typeof filter === "string") {
        if (filter.includes(",") && !filter.includes(" ")) {
          const ids = filter.split(",").map((s) => s.trim());
          query._id = { $in: ids };
        }
      }
    }

    const total = await SaleModel.countDocuments(query);
    const docs = await SaleModel.find(query).sort({ created_at: order }).skip(page * pageSize).limit(pageSize);
    const totalPages = Math.ceil(total / pageSize);
    return { data: docs.map((d) => this.mapToDomain(d)), pagination: { page, pageSize, total, totalPages } };
  }

  async delete(id: string): Promise<Sale | null> {
    const doc = await SaleModel.findOneAndDelete({ _id: id }, { returnDocument: "before" as any });
    if (!doc) return null;
    return this.mapToDomain(doc);
  }

  async update(sale: Sale): Promise<Sale> {
    await SaleModel.findByIdAndUpdate(sale.id, {
      businessId: sale.businessId,
      sellerId: sale.sellerId,
      client: sale.client,
      items: sale.items.map((i) => i.mapToPrimitives()),
      subtotal: sale.subtotal,
      tax: sale.tax,
      discount: sale.discount,
      total: sale.total,
      currency: sale.currency,
      status: sale.status,
      paymentMethod: sale.paymentMethod,
      notes: sale.notes,
      created_at: sale.createdAt ?? Date.now().toString(),
    });

    const updated = await SaleModel.findById(sale.id);
    return this.mapToDomain(updated);
  }

  private mapToDomain(doc: any): Sale {
    const items = (doc.items || []).map(
      (i: any) => new SaleItem(i.productId, i.productNameSnapshot, i.productPriceSnapshot, i.quantity),
    );

    const sale = new Sale(
      doc.businessId,
      items,
      doc.currency,
      doc.sellerId,
      doc.client,
      doc.tax ?? 0,
      doc.discount ?? 0,
      doc.paymentMethod,
      doc.notes,
      doc.created_at,
      doc._id ? doc._id.toString() : undefined,
    );

    sale.status = doc.status ?? sale.status;
    return sale;
  }
}
