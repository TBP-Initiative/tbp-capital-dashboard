import type { Metadata } from 'next';
import './globals.css';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import { ToastProvider } from '@/components/ui/Toast';

export const metadata: Metadata = {
  title: 'TBP Capital Advisory | Family Office Intelligence Engine',
  description: 'TBP Global Family Office Discovery & Stewardship Intelligence Engine — Capital Advisory & Family Office Circle Intelligence Platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#080C18] text-[#F8F9FB] antialiased">
        <ErrorBoundary>
          <ToastProvider>
            {children}
          </ToastProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
