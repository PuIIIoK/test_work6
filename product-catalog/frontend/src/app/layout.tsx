import type { Metadata } from 'next';
import { AuthProvider } from '@/context/AuthContext';
import { InitializationProvider } from '@/context/InitializationContext';
import '@/styles/globals.css';

export const metadata: Metadata = {
    title: 'Product Catalog',
    description: 'Каталог продуктов с управлением для администраторов',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru">
            <body>
                <InitializationProvider>
                    <AuthProvider>
                        {children}
                    </AuthProvider>
                </InitializationProvider>
            </body>
        </html>
    );
}
