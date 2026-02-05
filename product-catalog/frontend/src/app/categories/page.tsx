'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import Header from '@/components/common/Header';
import { useAuth } from '@/context/AuthContext';
import { Category, CategoryRequest } from '@/types/category';
import { categoriesApi } from '@/lib/api/categories';
import styles from './page.module.css';

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [formData, setFormData] = useState<CategoryRequest>({ name: '', description: '' });
    const { isAdmin } = useAuth();
    const router = useRouter();

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        setLoading(true);
        try {
            const data = await categoriesApi.getAll();
            setCategories(data);
        } catch (err) {
            console.error('Ошибка загрузки категорий:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            if (editingId) {
                await categoriesApi.update(editingId, formData);
            } else {
                await categoriesApi.create(formData);
            }
            setFormData({ name: '', description: '' });
            setShowForm(false);
            setEditingId(null);
            loadCategories();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Ошибка сохранения категории');
        }
    };

    const handleEdit = (category: Category) => {
        setFormData({ name: category.name, description: category.description || '' });
        setEditingId(category.id);
        setShowForm(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Удалить категорию? Все продукты этой категории станут неактивными.')) return;

        try {
            await categoriesApi.delete(id);
            loadCategories();
        } catch (err: any) {
            alert(err.response?.data?.message || 'Ошибка удаления категории');
        }
    };

    const handleCancel = () => {
        setFormData({ name: '', description: '' });
        setShowForm(false);
        setEditingId(null);
    };

    return (
        <ProtectedRoute>
            <Header />
            <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
                <div className={styles.header}>
                    <h1>Категории</h1>
                    {isAdmin && !showForm && (
                        <button onClick={() => setShowForm(true)} className="btn btn-primary">
                            + Добавить категорию
                        </button>
                    )}
                </div>

                {showForm && isAdmin && (
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>
                            {editingId ? 'Редактировать категорию' : 'Новая категория'}
                        </h2>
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

                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                <button type="submit" className="btn btn-primary">
                                    {editingId ? 'Сохранить' : 'Создать'}
                                </button>
                                <button type="button" onClick={handleCancel} className="btn btn-outline">
                                    Отмена
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <div className={styles.grid}>
                        {categories.map((category) => (
                            <div key={category.id} className="card">
                                <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem' }}>{category.name}</h3>
                                {category.description && (
                                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                                        {category.description}
                                    </p>
                                )}

                                {isAdmin && (
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                                        <button
                                            onClick={() => handleEdit(category)}
                                            className="btn btn-outline"
                                            style={{ fontSize: '0.75rem', padding: '0.375rem 0.75rem' }}
                                        >
                                            Изменить
                                        </button>
                                        <button
                                            onClick={() => handleDelete(category.id)}
                                            className="btn btn-danger"
                                            style={{ fontSize: '0.75rem', padding: '0.375rem 0.75rem' }}
                                        >
                                            Удалить
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </ProtectedRoute>
    );
}
