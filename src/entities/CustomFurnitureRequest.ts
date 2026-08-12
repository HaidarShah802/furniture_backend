import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

export type CustomFurnitureStatus = "new" | "reviewing" | "contacted" | "quoted" | "approved" | "rejected" | "completed";

@Entity("custom_furniture_requests")
export class CustomFurnitureRequest {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "request_number", unique: true, length: 50 })
  requestNumber!: string;

  @Column({ name: "customer_name", length: 150 })
  customerName!: string;

  @Column({ length: 255 })
  email!: string;

  @Column({ length: 30 })
  phone!: string;

  @Column({ type: "varchar", nullable: true, length: 30 })
  whatsapp!: string | null;

  @Column({ length: 100 })
  city!: string;

  @Column({ name: "furniture_type", length: 100 })
  furnitureType!: string;

  @Column({ type: "varchar", nullable: true, length: 100 })
  style!: string | null;

  @Column({ type: "varchar", nullable: true, length: 100 })
  material!: string | null;

  @Column({ type: "varchar", nullable: true, length: 100 })
  color!: string | null;

  @Column({ type: "varchar", nullable: true, length: 100 })
  finish!: string | null;

  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
  width!: number | null;

  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
  height!: number | null;

  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
  depth!: number | null;

  @Column({ name: "budget_range", type: "varchar", nullable: true, length: 100 })
  budgetRange!: string | null;

  @Column({ name: "project_description", type: "text", nullable: true })
  projectDescription!: string | null;

  @Column({ name: "reference_images", type: "text", nullable: true })
  referenceImages!: string | null;

  @Column({ name: "preferred_contact_method", type: "varchar", nullable: true, length: 50 })
  preferredContactMethod!: string | null;

  @Column({ type: "varchar", length: 20, default: "new" })
  status!: CustomFurnitureStatus;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}
