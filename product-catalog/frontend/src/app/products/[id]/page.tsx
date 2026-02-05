'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter, useParams } from 'next/navigation';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import Header from '@/components/common/Header';
import { productsApi } from '@/lib/api/products';
import { categoriesApi } from '@/lib/api/categories';
import { Category } from '@/types/category';
import { Product, ProductRequest } from '@/types/product';
import styles from '../create/page.module.css';

export default function EditProductPage() {
    const params = useParams();
    const id = parseInt(params.id as string);

    const [product, setProduct] = useState<Product | null>(null);
    const [formData, setFormData] = useState<ProductRequest>({
        name: '',
        description: '',
        price: 0,
        categoryId: 0,
        status: 'ACTIVE',
    });
    const [categories, setCategories] = useState<Category[]>([]);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            const [productData, categoriesData] = await Promise.all([
                productsApi.getById(id),
                categoriesApi.getAll(),
            ]);

            setProduct(productData);
            setFormData({
                name: productData.name,
                description: productData.description || '',
                price: productData.price,
                categoryId: productData.category.id,
                status: productData.status,
            });
            setCategories(categoriesData);
        } catch (err) {
            console.error('Ошибка загрузки данных:', err);
            setError('Не удалось загрузить продукт');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setSaving(true);

        try {
            await productsApi.update(id, formData);

            // Если есть новое изображение, загружаем его
            if (imageFile) {
                await productsApi.uploadImage(id, imageFile);
            }

            router.push('/');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Ошибка обновления продукта');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <ProtectedRoute requireAdmin>
                <Header />
                <div className="loading-container">
                    <div className="spinner"></div>
                </div>
            </ProtectedRoute>
        );
    }

    if (!product) {
        return (
            <ProtectedRoute requireAdmin>
                <Header />
                <div className="container" style={{ paddingTop: '2rem' }}>
                    <p>Продукт не найден</p>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute requireAdmin>
            <Header />
            <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
                <div className={styles.header}>
                    <h1>Редактировать продукт</h1>
                </div>

                <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Название *</label>
                            <input
                                type="text"
                                className="form-input"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Описание</label>
                            <textarea
                                className="form-textarea"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Цена *</label>
                            <input
                                type="number"
                                className="form-input"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                                required
                                min="0"
                                step="0.01"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Категория *</label>
                            <select
                                className="form-select"
                                value={formData.categoryId}
                                onChange={(e) => setFormData({ ...formData, categoryId: parseInt(e.target.value) })}
                                required
                            >
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Статус *</label>
                            <select
                                className="form-select"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                                required
                            >
                                <option value="ACTIVE">Активен</option>
                                <option value="INACTIVE">Неактивен</option>
                            </select>
                        </div>

                        {product.imageUrl && (
                            <div className="form-group">
                                <label className="form-label">Текущее изображение</label>
                                <img
                                    src={`http://localhost:8080${product.imageUrl}`}
                                    alt={product.name}
                                    style={{ maxWidth: '200px', borderRadius: '0.5rem' }}
                                />
                            </div>
                        )}

                        <div className="form-group">
                            <label className="form-label">Новое изображение</label>
                            <input
                                type="file"
                                className="form-input"
                                accept="image/*"
                                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                            />
                        </div>

                        {error && <div className="form-error" style={{ marginBottom: '1rem' }}>{error}</div>}

                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? 'Сохранение...' : 'Сохранить изменения'}
                            </button>
                            <button type="button" onClick={() => router.back()} className="btn btn-outline">
                                Отмена
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
