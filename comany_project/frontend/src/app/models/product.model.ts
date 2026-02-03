export interface Product {
  id?: number;
  name: string;
  description?: string;
  price: number;
  categoryId: number;
  category?: {
    id: number;
    name: string;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProductResponse {
  products: Product[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
}
