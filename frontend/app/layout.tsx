import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import QueryProvider from '@/lib/QueryProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fullstack Blog — NextJS + Express',
  description:
    'Ứng dụng blog fullstack kết nối frontend NextJS với backend Express, hỗ trợ CRUD bài viết và bình luận.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <QueryProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#1e293b',
                color: '#f8fafc',
                border: '1px solid #334155',
                borderRadius: '12px',
                fontSize: '14px',
              },
              success: {
                iconTheme: { primary: '#22d3ee', secondary: '#0f172a' },
              },
              error: {
                iconTheme: { primary: '#f87171', secondary: '#0f172a' },
              },
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
