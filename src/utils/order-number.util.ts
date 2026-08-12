import { AppDataSource } from "../database/data-source";
import { Order } from "../entities/Order";

export async function generateOrderNumber(): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `LUXE-${year}-`;

  const result = await AppDataSource.getRepository(Order)
    .createQueryBuilder("order")
    .select("order.orderNumber")
    .where("order.orderNumber LIKE :prefix", { prefix: `${prefix}%` })
    .orderBy("order.orderNumber", "DESC")
    .limit(1)
    .getOne();

  let counter = 1;
  if (result) {
    const lastNumber = parseInt(result.orderNumber.replace(prefix, ""), 10);
    counter = lastNumber + 1;
  }

  return `${prefix}${counter.toString().padStart(6, "0")}`;
}
