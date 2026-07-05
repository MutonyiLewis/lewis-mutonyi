import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { useTheme } from '../../hooks/useTheme';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-surface-dark text-white">
        <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
