export type UUID = string;

export type EntityStatus = "active" | "draft" | "archived";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export type PaymentMethod = "cod" | "card" | "bank_transfer" | "paypal";

export type SortOrder = "ASC" | "DESC";
