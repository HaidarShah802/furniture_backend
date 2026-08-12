import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

export type ContactStatus = "new" | "read" | "resolved";

@Entity("contact_messages")
export class ContactMessage {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ length: 150 })
  name!: string;

  @Column({ length: 255 })
  email!: string;

  @Column({ type: "varchar", nullable: true, length: 30 })
  phone!: string | null;

  @Column({ length: 200 })
  subject!: string;

  @Column({ type: "text" })
  message!: string;

  @Column({ type: "varchar", length: 20, default: "new" })
  status!: ContactStatus;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}
