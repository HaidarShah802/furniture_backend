import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { OrderItem } from "./OrderItem";
import { OrderStatus, PaymentStatus, PaymentMethod } from "../types/common";

@Entity("orders")
export class Order {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "order_number", unique: true, length: 50 })
  orderNumber!: string;

  @Column({ name: "customer_name", length: 150 })
  customerName!: string;

  @Column({ length: 30 })
  phone!: string;

  @Column({ length: 255 })
  email!: string;

  @Column({ length: 100 })
  city!: string;

  @Column({ type: "text" })
  address!: string;

  @Column({ name: "postal_code", type: "varchar", length: 20, nullable: true })
  postalCode!: string | null;

  @Column({ type: "text", nullable: true })
  notes!: string | null;

  @Column({ name: "payment_method", type: "varchar", length: 30 })
  paymentMethod!: PaymentMethod;

  @Column({ name: "payment_status", type: "varchar", length: 20, default: "pending" })
  paymentStatus!: PaymentStatus;

  @Column({ name: "order_status", type: "varchar", length: 20, default: "pending" })
  orderStatus!: OrderStatus;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  subtotal!: number;

  @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
  shipping!: number;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  total!: number;

  @Column({ name: "receipt_image", type: "text", nullable: true })
  receiptImage!: string | null;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items!: OrderItem[];
}
