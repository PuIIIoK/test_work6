'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
    const { user, logout, isAuthenticated, isAdmin } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    if (!isAuthenticated) {
        return null;
    }

    return (
        <header className={styles.header}>
            <div className="container">
                <div className={styles.content}>
                    <Link href="/" className={styles.logo}>
                        Product Catalog
                    </Link>

                    <nav className={styles.nav}>
                        <Link href="/" className={styles.navLink}>
                            Продукты
                        </Link>
                        <Link href="/categories" className={styles.navLink}>
                            Категории
                        </Link>
                    </nav>

                    <div className={styles.user}>
                        <span className={styles.username}>
                            {user?.username} {isAdmin && <span className={styles.badge}>ADMIN</span>}
                        </span>
                        <button onClick={handleLogout} className="btn btn-outline btn-sm">
                            Выйти
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
