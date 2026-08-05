import { EntityStatus } from "./common";

export interface CreateProductPayload {
  name: string;
  slug?: string;
  description: string;
  price: number;
  salePrice?: number;
  stock: number;
  status: EntityStatus;
  featured: boolean;
  categoryId: string;
  images?: CreateProductImagePayload[];
  variants?: CreateProductVariantPayload[];
}

export interface UpdateProductPayload extends Partial<CreateProductPayload> {}

export interface CreateProductImagePayload {
  image: string;
  isPrimary: boolean;
}

export interface CreateProductVariantPayload {
  color?: string;
  material?: string;
  size?: string;
  price: number;
  stock: number;
}
