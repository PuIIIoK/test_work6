'use client';

import { useRouter } from 'next/navigation';
import { Product } from '@/types/product';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    product: Product;
    onDelete?: (id: number) => void;
}

export default function ProductCard({ product, onDelete }: ProductCardProps) {
    const router = useRouter();

    return (
        <div className={`card ${styles.card}`}>
            {product.imageUrl ? (
                <img src={`http://localhost:8080${product.imageUrl}`} alt={product.name} className={styles.image} />
            ) : (
                <div className={styles.noImage}>Нет изображения</div>
            )}

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{product.name}</h3>
                    <span className={`${styles.status} ${styles[product.status.toLowerCase()]}`}>
                        {product.status === 'ACTIVE' ? 'Активен' : 'Неактивен'}
                    </span>
                </div>

                <p className={styles.category}>{product.category.name}</p>

                {product.description && (
                    <p className={styles.description}>{product.description}</p>
                )}

                <div className={styles.footer}>
                    <span className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</span>

                    {onDelete && (
                        <div className={styles.actions}>
                            <button
                                onClick={() => router.push(`/products/${product.id}`)}
                                className="btn btn-outline"
                                style={{ fontSize: '0.75rem', padding: '0.375rem 0.75rem' }}
                            >
                                Изменить
                            </button>
                            <button
                                onClick={() => onDelete(product.id)}
                                className="btn btn-danger"
                                style={{ fontSize: '0.75rem', padding: '0.375rem 0.75rem' }}
                            >
                                Удалить
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
