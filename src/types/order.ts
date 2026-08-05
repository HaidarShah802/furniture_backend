import { OrderStatus, PaymentMethod, PaymentStatus } from "./common";

export interface CreateOrderPayload {
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  items: CreateOrderItemPayload[];
}

export interface CreateOrderItemPayload {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface UpdateOrderStatusPayload {
  orderStatus: OrderStatus;
  paymentStatus?: PaymentStatus;
}
