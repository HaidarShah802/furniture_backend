import { AppDataSource } from "../database/data-source";
import { CustomFurnitureRequest } from "../entities/CustomFurnitureRequest";

export async function generateRequestNumber(): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `CFR-${year}-`;

  const result = await AppDataSource.getRepository(CustomFurnitureRequest)
    .createQueryBuilder("request")
    .select("request.requestNumber")
    .where("request.requestNumber LIKE :prefix", { prefix: `${prefix}%` })
    .orderBy("request.requestNumber", "DESC")
    .limit(1)
    .getOne();

  let counter = 1;
  if (result) {
    const lastNumber = parseInt(result.requestNumber.replace(prefix, ""), 10);
    counter = lastNumber + 1;
  }

  return `${prefix}${counter.toString().padStart(6, "0")}`;
}
