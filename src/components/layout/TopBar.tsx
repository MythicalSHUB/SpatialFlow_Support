import { Link } from 'react-router-dom';
import { Headphones, Play, ArrowUpRight } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';
import { useGitHubRelease } from '../../lib/useGitHubRelease';

export function TopBar() {
  const release = useGitHubRelease();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4F2ED]/95 backdrop-blur-sm border-b border-[#DCD9D0]">
      <div className="max-w-6xl mx-auto flex items-stretch justify-between min-h-[60px]">
        
        {/* Zone 1: Volt-Lime Monogram + Author/Project Header with Volt Bottom Bar */}
        <div className="flex items-stretch">
          <Link
            to="/"
            data-no-ad="true"
            className="w-14 sm:w-16 bg-[#D4FF00] border-r border-[#121212] flex items-center justify-center shrink-0 hover:bg-[#c5ed00] transition-colors"
            title="SpatialFlow Support Portal"
          >
            <span className="font-display text-2xl sm:text-3xl font-black text-[#121212] tracking-tighter italic">
              SK
            </span>
          </Link>

          <Link
            to="/"
            data-no-ad="true"
            className="flex flex-col justify-center px-4 sm:px-6 py-2 border-b-[3px] border-[#D4FF00]"
          >
            <span className="font-display text-xl sm:text-2xl font-extrabold text-[#121212] leading-none tracking-tight">
              SHUBHAM KARANDE
            </span>
            <span className="font-mono text-[10px] text-[#5A5852] uppercase tracking-[0.14em] mt-0.5">
              SPATIALFLOW · ANDROID AUDIO ENGINEER
            </span>
          </Link>
        </div>

        {/* Zone 2 & 3: Right Neo-Brutalist App Box (Matches Screenshot Top-Right Widget) */}
        <div className="flex items-center pr-3 sm:pr-6">
          <div className="flex items-stretch border border-[#121212] bg-[#F4F2ED] brutal-shadow-sm">
            <a
              data-no-ad="true"
              href="https://spatialflow.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('download_app_click', { source: 'topbar_play' })}
              className="w-9 sm:w-10 bg-[#D4FF00] border-r border-[#121212] flex items-center justify-center text-[#121212] hover:bg-[#c5ed00] transition-colors"
              title="Download SpatialFlow Android App"
            >
              <Play size={14} className="fill-[#121212]" />
            </a>

            <a
              data-no-ad="true"
              href="https://spatialflow.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('download_app_click', { source: 'topbar_badge' })}
              className="flex items-center gap-2.5 px-3 py-1.5 hover:bg-[#EAE7DF] transition-colors"
            >
              <span className="w-6 h-6 bg-[#121212] text-[#F4F2ED] flex items-center justify-center shrink-0">
                <Headphones size={13} />
              </span>
              <div className="hidden sm:flex flex-col text-left leading-tight">
                <span className="font-mono text-[11px] font-bold text-[#121212] tracking-wider uppercase flex items-center gap-1">
                  <span>SPATIALFLOW</span>
                  <span className="text-[10px] text-[#C65D63]">{release.version}</span>
                </span>
                <span className="font-mono text-[9px] text-[#C65D63] uppercase tracking-widest">
                  FLAGSHIP AUDIO APP
                </span>
              </div>
              <ArrowUpRight size={13} className="text-[#121212] sm:ml-1" />
            </a>
          </div>
        </div>

      </div>
    </header>
  );
}
