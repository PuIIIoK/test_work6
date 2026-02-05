'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

interface InitializationContextType {
    isInitialized: boolean;
    isInitializing: boolean;
}

const InitializationContext = createContext<InitializationContextType | undefined>(undefined);

export const InitializationProvider = ({ children }: { children: ReactNode }) => {
    const [isInitialized, setIsInitialized] = useState(false);
    const [isInitializing, setIsInitializing] = useState(false);

    useEffect(() => {
        const initializeApp = async () => {
            // Проверяем только на клиенте
            if (typeof window === 'undefined') return;

            // Проверяем через localStorage
            const initialized = localStorage.getItem('app_initialized');

            if (initialized === 'true') {
                // Уже инициализировано - пропускаем
                setIsInitialized(true);
                return;
            }

            // Показываем экран загрузки
            setIsInitializing(true);

            // Первый запуск - создаем пользователей
            try {
                await axios.post('http://localhost:8080/api/test/reset-passwords');

                // Сохраняем флаг в localStorage
                localStorage.setItem('app_initialized', 'true');

                setIsInitialized(true);
            } catch (error) {
                console.error('Ошибка инициализации:', error);
                // Даже при ошибке сохраняем флаг чтобы не спамить API
                localStorage.setItem('app_initialized', 'true');
                setIsInitialized(true);
            } finally {
                setIsInitializing(false);
            }
        };

        initializeApp();
    }, []);

    if (isInitializing) {
        return (
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                zIndex: 9999
            }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    border: '8px solid rgba(255, 255, 255, 0.2)',
                    borderTop: '8px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }}></div>
                <h2 style={{ marginTop: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>
                    Инициализация системы...
                </h2>
                <p style={{ marginTop: '0.5rem', opacity: 0.8 }}>
                    Создание тестовых пользователей
                </p>
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    const value: InitializationContextType = {
        isInitialized,
        isInitializing,
    };

    return (
        <InitializationContext.Provider value={value}>
            {children}
        </InitializationContext.Provider>
    );
};

export const useInitialization = () => {
    const context = useContext(InitializationContext);
    if (context === undefined) {
        throw new Error('useInitialization должен использоваться внутри InitializationProvider');
    }
    return context;
};
