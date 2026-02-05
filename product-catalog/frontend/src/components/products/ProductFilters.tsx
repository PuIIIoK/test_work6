'use client';

import { useState } from 'react';
import { ProductSearchParams } from '@/types/product';
import { Category } from '@/types/category';
import styles from './ProductFilters.module.css';

interface ProductFiltersProps {
    categories: Category[];
    onFilterChange: (filters: ProductSearchParams) => void;
}

export default function ProductFilters({ categories, onFilterChange }: ProductFiltersProps) {
    const [name, setName] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [priceFrom, setPriceFrom] = useState('');
    const [priceTo, setPriceTo] = useState('');

    const handleApply = () => {
        const filters: ProductSearchParams = {};

        if (name) filters.name = name;
        if (categoryId) filters.categoryId = parseInt(categoryId);
        if (priceFrom) filters.priceFrom = parseFloat(priceFrom);
        if (priceTo) filters.priceTo = parseFloat(priceTo);

        onFilterChange(filters);
    };

    const handleReset = () => {
        setName('');
        setCategoryId('');
        setPriceFrom('');
        setPriceTo('');
        onFilterChange({});
    };

    return (
        <div className={`card ${styles.filters}`}>
            <div className={styles.grid}>
                <div className="form-group">
                    <label className="form-label">Название</label>
                    <input
                        type="text"
                        className="form-input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Поиск по названию..."
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Категория</label>
                    <select
                        className="form-select"
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                    >
                        <option value="">Все категории</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Цена от</label>
                    <input
                        type="number"
                        className="form-input"
                        value={priceFrom}
                        onChange={(e) => setPriceFrom(e.target.value)}
                        placeholder="0"
                        min="0"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Цена до</label>
                    <input
                        type="number"
                        className="form-input"
                        value={priceTo}
                        onChange={(e) => setPriceTo(e.target.value)}
                        placeholder="999999"
                        min="0"
                    />
                </div>
            </div>

            <div className={styles.actions}>
                <button onClick={handleApply} className="btn btn-primary">
                    Применить фильтры
                </button>
                <button onClick={handleReset} className="btn btn-outline">
                    Сбросить
                </button>
            </div>
        </div>
    );
}
