'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import Header from '@/components/common/Header';
import { useAuth } from '@/context/AuthContext';
import { Product, ProductSearchParams } from '@/types/product';
import { Category } from '@/types/category';
import { productsApi } from '@/lib/api/products';
import { categoriesApi } from '@/lib/api/categories';
import ProductCard from '@/components/products/ProductCard';
import ProductFilters from '@/components/products/ProductFilters';
import styles from './page.module.css';

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState<ProductSearchParams>({});
    const router = useRouter();
    const { isAdmin } = useAuth();

    useEffect(() => {
        loadCategories();
        loadProducts();
    }, [filters]);

    const loadCategories = async () => {
        try {
            const data = await categoriesApi.getAll();
            setCategories(data);
        } catch (err) {
            console.error('Ошибка загрузки категорий:', err);
        }
    };

    const loadProducts = async () => {
        setLoading(true);
        try {
            const data = await productsApi.search(filters);
            setProducts(data);
        } catch (err) {
            console.error('Ошибка загрузки продуктов:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Удалить этот продукт?')) return;

        try {
            await productsApi.delete(id);
            loadProducts();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Ошибка удаления продукта');
        }
    };

    return (
        <ProtectedRoute>
            <Header />
            <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
                <div className={styles.header}>
                    <h1>Продукты</h1>
                    {isAdmin && (
                        <button onClick={() => router.push('/products/create')} className="btn btn-primary">
                            + Добавить продукт
                        </button>
                    )}
                </div>

                <ProductFilters
                    categories={categories}
                    onFilterChange={setFilters}
                />

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : products.length === 0 ? (
                    <p className={styles.empty}>Продукты не найдены</p>
                ) : (
                    <div className={styles.grid}>
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onDelete={isAdmin ? handleDelete : undefined}
                            />
                        ))}
                    </div>
                )}
            </div>
        </ProtectedRoute>
    );
}
