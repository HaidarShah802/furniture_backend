import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from "typeorm";

@Entity("settings")
export class Settings {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "store_name", length: 200, default: "LUXE Furniture" })
  storeName!: string;

  @Column({ type: "varchar", nullable: true, length: 30 })
  phone!: string | null;

  @Column({ type: "varchar", nullable: true, length: 30 })
  whatsapp!: string | null;

  @Column({ type: "varchar", nullable: true, length: 255 })
  email!: string | null;

  @Column({ nullable: true, type: "text" })
  address!: string | null;

  @Column({ nullable: true, type: "text" })
  facebook!: string | null;

  @Column({ nullable: true, type: "text" })
  instagram!: string | null;

  @Column({ nullable: true, type: "text" })
  logo!: string | null;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}
