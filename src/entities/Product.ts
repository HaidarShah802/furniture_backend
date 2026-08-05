import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  ManyToOne, OneToMany, JoinColumn, DeleteDateColumn,
} from "typeorm";
import { Category } from "./Category";
import { ProductImage } from "./ProductImage";
import { ProductVariant } from "./ProductVariant";
import { EntityStatus } from "../types/common";

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ length: 255 })
  name!: string;

  @Column({ unique: true, length: 300 })
  slug!: string;

  @Column({ type: "text", nullable: true })
  description!: string | null;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  price!: number;

  @Column({ name: "sale_price", type: "decimal", precision: 10, scale: 2, nullable: true })
  salePrice!: number | null;

  @Column({ type: "int", default: 0 })
  stock!: number;

  @Column({ type: "varchar", length: 20, default: "draft" })
  status!: EntityStatus;

  @Column({ default: false })
  featured!: boolean;

  @Column({ name: "category_id", type: "uuid" })
  categoryId!: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;

  @DeleteDateColumn({ name: "deleted_at" })
  deletedAt!: Date | null;

  @ManyToOne(() => Category, (category) => category.products)
  @JoinColumn({ name: "category_id" })
  category!: Category;

  @OneToMany(() => ProductImage, (image) => image.product, { cascade: true })
  images!: ProductImage[];

  @OneToMany(() => ProductVariant, (variant) => variant.product, { cascade: true })
  variants!: ProductVariant[];
}
