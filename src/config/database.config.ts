import path from "path";
import { DataSourceOptions } from "typeorm";
import { env } from "./env.config";

const isCompiled = path.extname(__filename) === ".js";

export const databaseConfig: DataSourceOptions = {
  type: "postgres",
  url: env.databaseUrl,
  synchronize: false,
  logging: !env.isProduction,
  ssl: { rejectUnauthorized: false },
  entities: [path.join(__dirname, "..", "entities", `*.${isCompiled ? "js" : "ts"}`)],
  migrations: [path.join(__dirname, "..", "migrations", `*.${isCompiled ? "js" : "ts"}`)],
};
