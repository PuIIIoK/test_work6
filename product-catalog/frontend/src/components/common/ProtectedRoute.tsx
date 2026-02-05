'use client';

import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

interface ProtectedRouteProps {
    children: ReactNode;
    requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
    const { isAuthenticated, isAdmin, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Дождаться окончания загрузки перед редиректом
        if (loading) return;

        if (!isAuthenticated) {
            router.push('/login');
        } else if (requireAdmin && !isAdmin) {
            router.push('/');
        }
    }, [isAuthenticated, isAdmin, requireAdmin, loading, router]);

    // Показать loading пока проверяется авторизация
    if (loading || (!isAuthenticated || (requireAdmin && !isAdmin))) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return <>{children}</>;
}
