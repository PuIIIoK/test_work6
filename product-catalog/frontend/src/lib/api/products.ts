import api from './axios';
import { Product, ProductRequest, ProductSearchParams } from '@/types/product';

export const productsApi = {
    search: async (params: ProductSearchParams): Promise<Product[]> => {
        const response = await api.get<Product[]>('/api/products', { params });
        return response.data;
    },

    getById: async (id: number): Promise<Product> => {
        const response = await api.get<Product>(`/api/products/${id}`);
        return response.data;
    },

    create: async (data: ProductRequest): Promise<Product> => {
        const response = await api.post<Product>('/api/products', data);
        return response.data;
    },

    update: async (id: number, data: ProductRequest): Promise<Product> => {
        const response = await api.put<Product>(`/api/products/${id}`, data);
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await api.delete(`/api/products/${id}`);
    },

    uploadImage: async (id: number, file: File): Promise<Product> => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post<Product>(`/api/products/${id}/image`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
};
