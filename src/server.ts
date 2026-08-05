import "reflect-metadata";
import app from "./app";
import { env } from "./config/env.config";
import { AppDataSource } from "./database/data-source";

async function bootstrap() {
  try {
    await AppDataSource.initialize();
    console.log("Database connected successfully");

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port} [${env.nodeEnv}]`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

bootstrap();
