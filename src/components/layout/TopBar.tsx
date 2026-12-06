import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4F2ED]/95 backdrop-blur-sm border-b-2 border-[#121212]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Left: Minimalist SpatialFlow Brand */}
        <Link
          to="/"
          data-no-ad="true"
          className="flex items-center gap-3 group"
        >
          <span className="w-10 h-10 bg-[#D4FF00] border-2 border-[#121212] brutal-shadow-sm flex items-center justify-center font-display text-lg font-extrabold text-[#121212]">
            SF
          </span>
          <span className="font-display text-xl sm:text-2xl font-extrabold text-[#121212] tracking-tight">
            SpatialFlow
          </span>
        </Link>

        {/* Right: Single Direct Button to Official Site */}
        <a
          data-no-ad="true"
          href="https://spatialflow.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('download_app_click', { source: 'topbar_official_site' })}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4FF00] hover:bg-[#c5ed00] text-[#121212] border-2 border-[#121212] brutal-shadow-sm font-sans text-sm font-bold transition-colors"
        >
          <span>Official Site</span>
          <ArrowUpRight size={16} />
        </a>

      </div>
    </header>
  );
}
