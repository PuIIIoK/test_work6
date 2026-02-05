import { Category } from './category';

export type ProductStatus = 'ACTIVE' | 'INACTIVE';

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
    category: Category;
    addedDate: string;
    status: ProductStatus;
}

export interface ProductRequest {
    name: string;
    description?: string;
    price: number;
    categoryId: number;
    status?: ProductStatus;
}

export interface ProductSearchParams {
    categoryId?: number;
    name?: string;
    priceFrom?: number;
    priceTo?: number;
}
