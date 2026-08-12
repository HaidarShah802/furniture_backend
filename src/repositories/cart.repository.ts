import { IsNull } from "typeorm";
import { AppDataSource } from "../database/data-source";
import { Cart } from "../entities/Cart";
import { CartItem } from "../entities/CartItem";

const cartRepo = () => AppDataSource.getRepository(Cart);
const itemRepo = () => AppDataSource.getRepository(CartItem);

export const CartRepository = {
  findBySessionId(sessionId: string) {
    return cartRepo().findOne({
      where: { sessionId },
      relations: ["items", "items.product", "items.product.images", "items.variant"],
    });
  },

  create(sessionId: string) {
    const cart = cartRepo().create({ sessionId, items: [] });
    return cartRepo().save(cart);
  },

  async findOrCreate(sessionId: string) {
    const existing = await this.findBySessionId(sessionId);
    if (existing) return existing;
    await this.create(sessionId);
    return this.findBySessionId(sessionId) as Promise<Cart>;
  },

  addItem(cartId: string, productId: string, variantId: string | null, quantity: number, unitPrice: number) {
    const item = itemRepo().create({ cartId, productId, variantId, quantity, unitPrice });
    return itemRepo().save(item);
  },

  async updateItemQuantity(itemId: string, quantity: number) {
    await itemRepo().update(itemId, { quantity });
    return this.findItemById(itemId);
  },

  removeItem(itemId: string) {
    return itemRepo().delete(itemId);
  },

  clearCart(cartId: string) {
    return itemRepo().delete({ cartId });
  },

  findItemById(itemId: string) {
    return itemRepo().findOne({
      where: { id: itemId },
      relations: ["cart", "product", "product.images", "variant"],
    });
  },

  findExistingItem(cartId: string, productId: string, variantId: string | null) {
    return itemRepo().findOne({
      where: { cartId, productId, variantId: variantId || IsNull() },
    });
  },
};
