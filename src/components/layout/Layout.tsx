import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { TopBar } from './TopBar';
import { Footer } from './Footer';
import { StickyBottomAd } from '../ads/StickyBottomAd';
import { initAdsterraClickTrigger } from '../../lib/adsterraClickTrigger';

interface LayoutProps {
  children: ReactNode;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function Layout({ children }: LayoutProps) {
  useEffect(() => {
    const cleanup = initAdsterraClickTrigger();
    return cleanup;
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F2ED] text-[#121212] font-sans selection:bg-[#D4FF00] selection:text-[#121212] overflow-x-hidden antialiased">
      <ScrollToTop />

      {/* Editorial Top Bar */}
      <TopBar />

      {/* Main Content Area */}
      <main className="w-full flex-grow flex flex-col pb-28">
        {children}
      </main>

      {/* Clean Editorial Footer */}
      <Footer />

      {/* Persistent Sticky Bottom Sponsor Bar */}
      <StickyBottomAd />
    </div>
  );
}
