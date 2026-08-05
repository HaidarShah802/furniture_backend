export interface CreateCategoryPayload {
  name: string;
  slug?: string;
  image?: string;
}

export interface UpdateCategoryPayload extends Partial<CreateCategoryPayload> {}
