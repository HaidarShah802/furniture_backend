import { AppDataSource } from "../database/data-source";
import { Cart } from "../entities/Cart";
import { CartItem } from "../entities/CartItem";
import { Order } from "../entities/Order";
import { OrderItem } from "../entities/OrderItem";
import { Product } from "../entities/Product";
import { ProductVariant } from "../entities/ProductVariant";
import { AppError } from "../middlewares/error.middleware";
import { generateOrderNumber } from "../utils/order-number.util";

const FREE_SHIPPING_THRESHOLD = 2000;
const SHIPPING_FEE = 150;

export const PublicOrderService = {
  async createOrder(sessionId: string, orderData: {
    customerName: string;
    phone: string;
    email: string;
    city: string;
    address: string;
    postalCode?: string;
    notes?: string;
    paymentMethod: "cod" | "bank_transfer";
    receiptImage?: string;
  }) {
    const cart = await AppDataSource.getRepository(Cart).findOne({
      where: { sessionId },
      relations: ["items", "items.product", "items.variant"],
    });

    if (!cart || !cart.items || cart.items.length === 0) {
      throw new AppError("Cart is empty", 400);
    }

    return AppDataSource.manager.transaction(async (manager) => {
      let subtotal = 0;
      const orderItems: Partial<OrderItem>[] = [];

      for (const item of cart.items) {
        const product = await manager.findOne(Product, {
          where: { id: item.productId },
          relations: ["variants"],
        });

        if (!product || product.status !== "active") {
          throw new AppError(`Product "${item.product?.name || item.productId}" is not available`, 400);
        }

        let unitPrice: number;

        if (item.variantId) {
          const variant = await manager.findOne(ProductVariant, {
            where: { id: item.variantId },
          });

          if (!variant || variant.stock < item.quantity) {
            throw new AppError(`Insufficient stock for variant of "${product.name}"`, 400);
          }

          unitPrice = Number(variant.price);
        } else {
          if (product.stock < item.quantity) {
            throw new AppError(`Insufficient stock for "${product.name}"`, 400);
          }

          unitPrice = product.salePrice ? Number(product.salePrice) : Number(product.price);
        }

        const lineTotal = unitPrice * item.quantity;
        subtotal += lineTotal;

        orderItems.push({
          productId: product.id,
          productName: product.name,
          quantity: item.quantity,
          price: unitPrice,
        });
      }

      const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
      const total = subtotal + shipping;
      const orderNumber = await generateOrderNumber();

      const order = manager.create(Order, {
        orderNumber,
        customerName: orderData.customerName,
        phone: orderData.phone,
        email: orderData.email,
        city: orderData.city,
        address: orderData.address,
        postalCode: orderData.postalCode || null,
        notes: orderData.notes || null,
        paymentMethod: orderData.paymentMethod,
        paymentStatus: "pending",
        orderStatus: "pending",
        subtotal,
        shipping,
        total,
        receiptImage: orderData.receiptImage || null,
      });

      const savedOrder = await manager.save(Order, order);

      const items = orderItems.map((item) =>
        manager.create(OrderItem, { ...item, orderId: savedOrder.id })
      );
      await manager.save(OrderItem, items);

      for (const item of cart.items) {
        if (item.variantId) {
          await manager.decrement(ProductVariant, { id: item.variantId }, "stock", item.quantity);
        }
        await manager.decrement(Product, { id: item.productId }, "stock", item.quantity);
      }

      await manager.delete(CartItem, { cartId: cart.id });
      await manager.delete(Cart, { id: cart.id });

      return manager.findOne(Order, {
        where: { id: savedOrder.id },
        relations: ["items"],
      });
    });
  },

  async trackOrder(orderNumber: string, identifier: string) {
    const order = await AppDataSource.getRepository(Order)
      .createQueryBuilder("order")
      .leftJoinAndSelect("order.items", "items")
      .where("order.orderNumber = :orderNumber", { orderNumber })
      .andWhere("(order.phone = :identifier OR order.email = :identifier)", { identifier })
      .getOne();

    if (!order) {
      throw new AppError("Order not found", 404);
    }

    const maskEmail = (email: string) => {
      const [user, domain] = email.split("@");
      const masked = user.length <= 2
        ? "*".repeat(user.length)
        : user[0] + "*".repeat(user.length - 2) + user[user.length - 1];
      return `${masked}@${domain}`;
    };

    const maskPhone = (phone: string) => {
      if (phone.length <= 4) return "*".repeat(phone.length);
      return "*".repeat(phone.length - 4) + phone.slice(-4);
    };

    return {
      orderNumber: order.orderNumber,
      orderStatus: order.orderStatus,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      customerName: order.customerName,
      email: maskEmail(order.email),
      phone: maskPhone(order.phone),
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      items: order.items.map((item) => ({
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
      })),
      createdAt: order.createdAt,
    };
  },
};
