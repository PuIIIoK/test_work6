'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import Header from '@/components/common/Header';
import { productsApi } from '@/lib/api/products';
import { categoriesApi } from '@/lib/api/categories';
import { Category } from '@/types/category';
import { ProductRequest } from '@/types/product';
import styles from './page.module.css';

export default function CreateProductPage() {
    const [formData, setFormData] = useState<ProductRequest>({
        name: '',
        description: '',
        price: 0,
        categoryId: 0,
    });
    const [categories, setCategories] = useState<Category[]>([]);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const data = await categoriesApi.getAll();
            setCategories(data);
            if (data.length > 0) {
                setFormData(prev => ({ ...prev, categoryId: data[0].id }));
            }
        } catch (err) {
            console.error('Ошибка загрузки категорий:', err);
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const product = await productsApi.create(formData);

            // Если есть изображение, загружаем его
            if (imageFile) {
                await productsApi.uploadImage(product.id, imageFile);
            }

            router.push('/');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Ошибка создания продукта');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ProtectedRoute requireAdmin>
            <Header />
            <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
                <div className={styles.header}>
                    <h1>Создать продукт</h1>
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
                            <label className="form-label">Изображение</label>
                            <input
                                type="file"
                                className="form-input"
                                accept="image/*"
                                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                            />
                        </div>

                        {error && <div className="form-error" style={{ marginBottom: '1rem' }}>{error}</div>}

                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Создание...' : 'Создать продукт'}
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
