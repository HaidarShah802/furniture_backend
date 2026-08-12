import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCustomFurnitureRequests1722900200000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "custom_furniture_requests" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "request_number" varchar(50) NOT NULL,
        "customer_name" varchar(150) NOT NULL,
        "email" varchar(255) NOT NULL,
        "phone" varchar(30) NOT NULL,
        "whatsapp" varchar(30),
        "city" varchar(100) NOT NULL,
        "furniture_type" varchar(100) NOT NULL,
        "style" varchar(100),
        "material" varchar(100),
        "color" varchar(100),
        "finish" varchar(100),
        "width" decimal(10,2),
        "height" decimal(10,2),
        "depth" decimal(10,2),
        "budget_range" varchar(100),
        "project_description" text,
        "reference_images" text,
        "preferred_contact_method" varchar(50),
        "status" varchar(20) NOT NULL DEFAULT 'new',
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_custom_furniture_requests" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_custom_furniture_requests_number" UNIQUE ("request_number")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "custom_furniture_requests"`);
  }
}
