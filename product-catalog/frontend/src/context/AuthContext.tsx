'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import Cookies from 'js-cookie';
import { User, AuthResponse } from '@/types/auth';

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (authResponse: AuthResponse) => void;
    logout: () => void;
    isAuthenticated: boolean;
    isAdmin: boolean;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Загрузка из cookies при монтировании
        const savedToken = Cookies.get('product_user_token');
        const savedUser = Cookies.get('product_user_data');

        if (savedToken && savedUser) {
            setToken(savedToken);
            setUser(JSON.parse(savedUser));
        }

        setLoading(false);
    }, []);

    const login = (authResponse: AuthResponse) => {
        const userData: User = {
            username: authResponse.username,
            role: authResponse.role,
        };

        setToken(authResponse.token);
        setUser(userData);

        // Сохранение в cookies с истечением через 7 дней
        Cookies.set('product_user_token', authResponse.token, { expires: 7 });
        Cookies.set('product_user_data', JSON.stringify(userData), { expires: 7 });
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        Cookies.remove('product_user_token');
        Cookies.remove('product_user_data');
    };

    const value: AuthContextType = {
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token && !!user,
        isAdmin: user?.role === 'ADMIN',
        loading,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth должен использоваться внутри AuthProvider');
    }
    return context;
};
