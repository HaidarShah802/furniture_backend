import "reflect-metadata";
import { AppDataSource } from "../database/data-source";
import { Admin } from "../entities/Admin";
import { Settings } from "../entities/Settings";
import { hashPassword } from "../utils/password.util";

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log("Database connected");

    const adminRepo = AppDataSource.getRepository(Admin);
    const settingsRepo = AppDataSource.getRepository(Settings);

    const existing = await adminRepo.findOneBy({ email: "admin@example.com" });
    if (!existing) {
      const hashed = await hashPassword("Admin@123");
      await adminRepo.save(
        adminRepo.create({
          name: "Admin",
          email: "admin@example.com",
          password: hashed,
          role: "admin",
        })
      );
      console.log("Default admin created: admin@example.com / Admin@123");
    } else {
      console.log("Admin already exists, skipping");
    }

    const settingsExist = await settingsRepo.find();
    if (settingsExist.length === 0) {
      await settingsRepo.save(
        settingsRepo.create({
          storeName: "LUXE Furniture",
          phone: "+92 310 7414391",
          email: "bhuttaalihaider@gmail.com",
          address: "Bara Madaan, Chiniot, Pakistan",
        })
      );
      console.log("Default settings created");
    } else {
      console.log("Settings already exist, skipping");
    }

    await AppDataSource.destroy();
    console.log("Seed completed");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
}

seed();
