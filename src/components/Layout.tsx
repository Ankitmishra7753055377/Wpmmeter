import { ReactNode } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Footer } from './Footer';
import { Header } from './Header';
import { NetworkSection } from './NetworkSection';

interface LayoutProps {
  title: string;
  description: string;
  route: string;
  children: ReactNode;
}

export function Layout({ title, description, route, children }: LayoutProps) {
  usePageMeta({ title, description, route });

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] dark:bg-[#050507] text-slate-900 dark:text-slate-100">
      <Header />
      <main className="flex-1">{children}</main>
      <NetworkSection />
      <Footer />
    </div>
  );
}
