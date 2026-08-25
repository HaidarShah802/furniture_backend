import { CartRepository } from "../repositories/cart.repository";
import { AppDataSource } from "../database/data-source";
import { Product } from "../entities/Product";
import { ProductVariant } from "../entities/ProductVariant";
import { Cart } from "../entities/Cart";
import { AppError } from "../middlewares/error.middleware";

function computeCartTotals(items: { unitPrice: number; quantity: number }[]) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shipping = subtotal >= 2000 ? 0 : 150;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + shipping + tax) * 100) / 100;
  return { subtotal, shipping, tax, total };
}

function resolveUnitPrice(item: Cart["items"][number]): number {
  if (item.variant) {
    return Number(item.variant.price);
  }
  if (item.product) {
    const salePrice = item.product.salePrice ? Number(item.product.salePrice) : null;
    const basePrice = Number(item.product.price);
    return salePrice && salePrice < basePrice ? salePrice : basePrice;
  }
  return Number(item.unitPrice);
}

function formatCartResponse(cart: Cart) {
  const items = (cart.items || []).map((item) => {
    const currentPrice = resolveUnitPrice(item);
    return {
      id: item.id,
      productId: item.productId,
      variantId: item.variantId,
      quantity: item.quantity,
      unitPrice: currentPrice,
      product: item.product
        ? {
            id: item.product.id,
            name: item.product.name,
            slug: item.product.slug,
            price: Number(item.product.price),
            salePrice: item.product.salePrice ? Number(item.product.salePrice) : null,
            images: (item.product.images || []).map((img) => ({
              id: img.id,
              image: img.image,
              isPrimary: img.isPrimary,
            })),
          }
        : null,
      variant: item.variant
        ? {
            id: item.variant.id,
            color: item.variant.color,
            material: item.variant.material,
            size: item.variant.size,
            price: Number(item.variant.price),
          }
        : null,
    };
  });

  return {
    id: cart.id,
    sessionId: cart.sessionId,
    items,
    ...computeCartTotals(items),
    createdAt: cart.createdAt,
    updatedAt: cart.updatedAt,
  };
}

export const CartService = {
  async getCart(sessionId: string) {
    const cart = await CartRepository.findOrCreate(sessionId);
    return formatCartResponse(cart);
  },

  async addItem(sessionId: string, productId: string, variantId: string | undefined, quantity: number) {
    const product = await AppDataSource.getRepository(Product).findOne({
      where: { id: productId },
    });
    if (!product) throw new AppError("Product not found", 404);
    if (product.status !== "active") throw new AppError("Product is not available", 400);

    let variant: ProductVariant | null = null;
    let availableStock = product.stock;
    let unitPrice = product.salePrice ? Number(product.salePrice) : Number(product.price);

    if (variantId) {
      variant = await AppDataSource.getRepository(ProductVariant).findOne({
        where: { id: variantId, productId },
      });
      if (!variant) throw new AppError("Variant not found", 404);
      availableStock = variant.stock;
      unitPrice = Number(variant.price);
    }

    const cart = await CartRepository.findOrCreate(sessionId);

    const existingItem = await CartRepository.findExistingItem(cart.id, productId, variantId || null);
    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > availableStock) throw new AppError("Insufficient stock", 400);
      await CartRepository.updateItemQuantity(existingItem.id, newQuantity);
    } else {
      if (quantity > availableStock) throw new AppError("Insufficient stock", 400);
      await CartRepository.addItem(cart.id, productId, variantId || null, quantity, unitPrice);
    }

    const updatedCart = await CartRepository.findBySessionId(sessionId);
    return formatCartResponse(updatedCart!);
  },

  async updateItem(sessionId: string, itemId: string, quantity: number) {
    const item = await CartRepository.findItemById(itemId);
    if (!item) throw new AppError("Cart item not found", 404);

    const cart = await CartRepository.findBySessionId(sessionId);
    if (!cart || item.cartId !== cart.id) throw new AppError("Cart item not found", 404);

    let availableStock = item.product.stock;
    if (item.variant) {
      availableStock = item.variant.stock;
    }
    if (quantity > availableStock) throw new AppError("Insufficient stock", 400);

    await CartRepository.updateItemQuantity(itemId, quantity);

    const updatedCart = await CartRepository.findBySessionId(sessionId);
    return formatCartResponse(updatedCart!);
  },

  async removeItem(sessionId: string, itemId: string) {
    const item = await CartRepository.findItemById(itemId);
    if (!item) throw new AppError("Cart item not found", 404);

    const cart = await CartRepository.findBySessionId(sessionId);
    if (!cart || item.cartId !== cart.id) throw new AppError("Cart item not found", 404);

    await CartRepository.removeItem(itemId);

    const updatedCart = await CartRepository.findBySessionId(sessionId);
    return formatCartResponse(updatedCart!);
  },

  async clearCart(sessionId: string) {
    const cart = await CartRepository.findBySessionId(sessionId);
    if (cart) {
      await CartRepository.clearCart(cart.id);
    }

    const updatedCart = await CartRepository.findOrCreate(sessionId);
    return formatCartResponse(updatedCart);
  },
};
